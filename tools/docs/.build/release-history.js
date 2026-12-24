/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('fs')
const path = require('path')

const versionHeading =
  /^#{1,2} (?:\[(\d+\.\d+\.\d+)\]\(([^)]+)\)|(\d+\.\d+\.\d+)) \((\d{4}-\d{2}-\d{2})\)$/

/** Splits the changelog into its versions, newest first. */
function parseChangelog(changelog) {
  const versions = []
  for (const line of changelog.split('\n')) {
    const match = line.match(versionHeading)
    if (match) {
      const [, linked, url, plain, date] = match
      versions.push({ version: linked || plain, url, date, lines: [] })
    } else if (versions.length > 0) {
      versions[versions.length - 1].lines.push(line)
    }
  }
  return versions
}

function formatBody(lines) {
  return (
    lines
      .filter(line => !line.startsWith('**Note:** Version bump only'))
      .join('\n')
      // The site keeps line breaks, so join wrapped list items
      .replace(/\n {2,}(?=\S)/g, ' ')
      // Emoji scopes only repeat the section they're in
      .replace(/^([-*]) \*\*[^\w*]+:\*\* /gmu, '$1 ')
      .replace(/</g, '&lt;')
      .replace(/^### BREAKING CHANGES$/gm, '### Breaking Changes')
      .replace(/^### /gm, '##### ')
      .replace(/\n{3,}/g, '\n\n')
      .trim()
  )
}

/** Turns the changelog into one page: a section per minor version. */
function formatHistory(changelog) {
  const series = new Map()
  for (const entry of parseChangelog(changelog)) {
    const name = entry.version.split('.').slice(0, 2).join('.')
    if (!series.has(name)) series.set(name, [])
    series.get(name).push({ ...entry, body: formatBody(entry.lines) })
  }

  const sections = []
  for (const [name, entries] of series) {
    sections.push(`### ${name}`)
    for (const { version, url, date, body } of entries) {
      if (!body) continue
      const title = url ? `[${version}](${url})` : version
      sections.push(`#### ${title} (${date})`, body)
    }
    const unchanged = entries.filter(({ body }) => !body)
    if (unchanged.length > 0) {
      const list = unchanged.map(({ version }) => version).join(', ')
      sections.push(`No listed changes: ${list}`)
    }
  }
  return `${sections.join('\n\n')}\n`
}

/**
 * Writes the release history page from the repo's changelog. The file is only
 * written when it changed, so it doesn't restart a build that watches it.
 */
function writeReleaseHistory() {
  const source = path.join(__dirname, '../../../CHANGELOG.md')
  const target = path.join(__dirname, '../src/pages/releases/history.md')
  const history = formatHistory(fs.readFileSync(source, 'utf8'))
  const current = fs.existsSync(target)
    ? fs.readFileSync(target, 'utf8')
    : null
  if (history !== current) fs.writeFileSync(target, history)
}

module.exports = { parseChangelog, formatHistory, writeReleaseHistory }
