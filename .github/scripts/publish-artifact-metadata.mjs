#!/usr/bin/env node

import { createHash } from 'node:crypto'
import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

const REGISTRY_URL = 'https://registry.npmjs.org'
const GITHUB_API_URL = process.env.GITHUB_API_URL || 'https://api.github.com'
const RUNNER_TEMP = process.env.RUNNER_TEMP || resolve('.artifacts-temp')
const SNAPSHOT_PATH = join(RUNNER_TEMP, 'pre-publish-packages.json')
const RECORDS_PATH = join(RUNNER_TEMP, 'artifact-storage-records.json')
const TARBALL_DIR = join(RUNNER_TEMP, 'published-tarballs')

function getWorkspacePackages() {
  const lerna = JSON.parse(readFileSync(resolve('lerna.json'), 'utf8'))
  const dirs = Array.isArray(lerna.packages) ? lerna.packages : []
  const packages = []

  for (const dir of dirs) {
    const pkgJsonPath = resolve(dir, 'package.json')
    if (!existsSync(pkgJsonPath)) continue
    const pkg = JSON.parse(readFileSync(pkgJsonPath, 'utf8'))
    if (pkg.private) continue
    packages.push({
      dir,
      name: pkg.name,
      version: pkg.version,
    })
  }

  return packages
}

function encodePackageName(name) {
  return name.startsWith('@')
    ? `@${encodeURIComponent(name.slice(1))}`
    : encodeURIComponent(name)
}

async function fetchRegistryVersion(name, version) {
  const url = `${REGISTRY_URL}/${encodePackageName(name)}/${encodeURIComponent(version)}`
  const res = await fetch(url, {
    headers: { Accept: 'application/json' },
  })
  if (res.status === 404) return null
  if (!res.ok) {
    throw new Error(`Registry lookup failed for ${name}@${version}: HTTP ${res.status}`)
  }
  return res.json()
}

async function fetchRegistryVersionWithRetry(name, version, attempts = 6, delayMs = 2000) {
  for (let i = 1; i <= attempts; i++) {
    const meta = await fetchRegistryVersion(name, version)
    if (meta?.dist?.tarball) return meta
    if (i < attempts) {
      await new Promise(r => setTimeout(r, delayMs))
    }
  }
  throw new Error(`Timed out waiting for ${name}@${version} metadata on ${REGISTRY_URL}`)
}

function setActionOutput(key, value) {
  const outputPath = process.env.GITHUB_OUTPUT
  if (outputPath) {
    appendFileSync(outputPath, `${key}=${value}\n`)
  }
  console.log(`output ${key}=${value}`)
}

async function runSnapshot() {
  mkdirSync(RUNNER_TEMP, { recursive: true })
  const packages = getWorkspacePackages()
  const snapshot = []

  for (const pkg of packages) {
    let alreadyPublished = false
    try {
      const existing = await fetchRegistryVersion(pkg.name, pkg.version)
      alreadyPublished = existing !== null
    } catch (err) {
      console.warn(`Warning checking ${pkg.name}@${pkg.version}: ${err.message}`)
    }
    snapshot.push({
      ...pkg,
      alreadyPublished,
    })
  }

  writeFileSync(SNAPSHOT_PATH, JSON.stringify(snapshot, null, 2))
  console.log(`Recorded pre-publish snapshot for ${snapshot.length} package(s) -> ${SNAPSHOT_PATH}`)
}

async function runPrepare(explicitSpecs = []) {
  mkdirSync(TARBALL_DIR, { recursive: true })
  const fullRepo = process.env.GITHUB_REPOSITORY || 'nent/nent'
  const repoName = fullRepo.includes('/') ? fullRepo.split('/')[1] : fullRepo

  let targets = []
  if (explicitSpecs.length > 0) {
    targets = explicitSpecs.map(spec => {
      const atIdx = spec.lastIndexOf('@')
      if (atIdx <= 0) {
        throw new Error(`Expected <name>@<version>, got: ${spec}`)
      }
      return {
        name: spec.slice(0, atIdx),
        version: spec.slice(atIdx + 1),
      }
    })
  } else {
    const preList = existsSync(SNAPSHOT_PATH)
      ? JSON.parse(readFileSync(SNAPSHOT_PATH, 'utf8'))
      : []
    const preByDir = new Map(preList.map(item => [item.dir, item]))

    for (const current of getWorkspacePackages()) {
      const prev = preByDir.get(current.dir)
      if (!prev || current.version !== prev.version || !prev.alreadyPublished) {
        const meta = await fetchRegistryVersion(current.name, current.version)
        if (current.version !== prev?.version || meta !== null) {
          targets.push({ name: current.name, version: current.version })
        }
      }
    }
  }

  if (targets.length === 0) {
    console.log('No newly published packages detected in this run.')
    writeFileSync(RECORDS_PATH, '[]')
    setActionOutput('has_tarballs', 'false')
    return
  }

  const records = []
  for (const target of targets) {
    const meta = await fetchRegistryVersionWithRetry(target.name, target.version)
    const tarballUrl = meta.dist.tarball
    const parsedUrl = new URL(tarballUrl)
    if (parsedUrl.origin !== REGISTRY_URL) {
      throw new Error(`Unexpected tarball origin for ${target.name}@${target.version}: ${parsedUrl.origin}`)
    }
    const res = await fetch(parsedUrl.href)
    if (!res.ok) {
      throw new Error(`Failed to download tarball ${parsedUrl.href}: HTTP ${res.status}`)
    }
    const buf = Buffer.from(await res.arrayBuffer())

    if (typeof meta.dist.integrity === 'string' && meta.dist.integrity.startsWith('sha512-')) {
      const actualSha512 = `sha512-${createHash('sha512').update(buf).digest('base64')}`
      if (actualSha512 !== meta.dist.integrity) {
        throw new Error(
          `Integrity mismatch for ${target.name}@${target.version}: expected ${meta.dist.integrity}, got ${actualSha512}`,
        )
      }
    }

    const sha256Hex = createHash('sha256').update(buf).digest('hex')
    const safeFile = `${target.name.replace(/^@/, '').replace(/[^a-zA-Z0-9._-]/g, '-')}-${target.version.replace(/[^a-zA-Z0-9._-]/g, '-')}.tgz`
    const tarballFile = join(TARBALL_DIR, safeFile)
    writeFileSync(tarballFile, buf)

    const artifactPath = parsedUrl.pathname.replace(/^\/+/, '')

    records.push({
      name: target.name,
      version: target.version,
      digest: `sha256:${sha256Hex}`,
      artifact_url: tarballUrl,
      path: artifactPath,
      registry_url: REGISTRY_URL,
      github_repository: repoName,
      status: 'active',
    })
    console.log(`Prepared ${target.name}@${target.version} (${records[records.length - 1].digest})`)
  }

  writeFileSync(RECORDS_PATH, JSON.stringify(records, null, 2))
  setActionOutput('has_tarballs', 'true')
  setActionOutput('tarball_glob', `${TARBALL_DIR}/*.tgz`)
}

async function runUpload(dryRun = false) {
  if (!existsSync(RECORDS_PATH)) {
    console.log('No artifact storage records file found; skipping upload.')
    return
  }

  const records = JSON.parse(readFileSync(RECORDS_PATH, 'utf8'))
  if (!Array.isArray(records) || records.length === 0) {
    console.log('No artifact storage records to upload.')
    return
  }

  const fullRepo = process.env.GITHUB_REPOSITORY || 'nent/nent'
  const org = process.env.GITHUB_REPOSITORY_OWNER || fullRepo.split('/')[0]
  const endpoint = `${GITHUB_API_URL}/orgs/${encodeURIComponent(org)}/artifacts/metadata/storage-record`

  if (dryRun) {
    console.log(`[dry-run] POST ${endpoint}`)
    console.log(JSON.stringify(records, null, 2))
    return
  }

  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN
  if (!token) {
    throw new Error('GITHUB_TOKEN is required to upload artifact metadata storage records.')
  }

  for (const record of records) {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        Accept: 'application/vnd.github+json',
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
        'X-GitHub-Api-Version': '2022-11-28',
      },
      body: JSON.stringify(record),
    })

    const bodyText = await res.text()
    if (!res.ok) {
      throw new Error(
        `Failed to upload artifact storage record for ${record.name}@${record.version} (HTTP ${res.status}): ${bodyText}`,
      )
    }

    console.log(`Uploaded artifact metadata storage record for ${record.name}@${record.version}: ${bodyText}`)
  }
}

const [, , command, ...rest] = process.argv
const isDryRun = rest.includes('--dry-run')
const positional = rest.filter(arg => !arg.startsWith('--'))

if (command === 'snapshot') {
  await runSnapshot()
} else if (command === 'prepare') {
  await runPrepare(positional)
} else if (command === 'upload') {
  await runUpload(isDryRun)
} else {
  console.error('Usage: publish-artifact-metadata.mjs <snapshot|prepare|upload> [--dry-run] [pkg@version...]')
  process.exit(1)
}
