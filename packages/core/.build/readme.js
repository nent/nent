var path = require( 'path' )
var fs = require( 'fs' )

function recFindByExt( base, ext, files, result ) {
  files = files || fs.readdirSync( base )
  result = result || []

  files.forEach(
    function ( file ) {
      var newbase = path.join( base, file )
      if ( fs.statSync( newbase ).isDirectory() ) {
        result = recFindByExt( newbase, ext, fs.readdirSync( newbase ), result )
      }
      else {
        if ( file.substr( -1 * ( ext.length + 1 ) ) == '.' + ext ) {
          result.push( newbase )
        }
      }
    }
  )
  return result
}
const readmeDirs = [
  path.join( process.cwd(), './src/components' ),
  path.join( process.cwd(), './docs/components' ),
]

const badSeparatorRegEx = /\s*\\\|\s*/g

const ACRONYMS = {
  api: 'API',
  cdn: 'CDN',
  css: 'CSS',
  dom: 'DOM',
  gtm: 'GTM',
  html: 'HTML',
  id: 'ID',
  ids: 'IDs',
  js: 'JS',
  json: 'JSON',
  jsonata: 'JSONata',
  npm: 'NPM',
  pwa: 'PWA',
  seo: 'SEO',
  spa: 'SPA',
  ssg: 'SSG',
  ssr: 'SSR',
  svg: 'SVG',
  ui: 'UI',
  url: 'URL',
  urls: 'URLs',
  videojs: 'Video.js',
}

const LOWER_WORDS = new Set([
  'a',
  'an',
  'and',
  'as',
  'at',
  'by',
  'for',
  'from',
  'in',
  'into',
  'of',
  'on',
  'or',
  'the',
  'to',
  'via',
  'vs',
  'with',
])

function formatUsageHeading(rawTitle) {
  // Leave method signatures or already-formatted multi-word titles with punctuation alone
  if (rawTitle.includes('`') || rawTitle.includes('(')) return rawTitle

  const words = rawTitle
    .trim()
    .split(/[-_\s]+/)
    .filter(Boolean)
  if (!words.length) return rawTitle

  return words
    .map((word, index) => {
      const lower = word.toLowerCase()
      if (ACRONYMS[lower]) return ACRONYMS[lower]
      if (index > 0 && LOWER_WORDS.has(lower)) return lower
      return lower.charAt(0).toUpperCase() + lower.slice(1)
    })
    .join(' ')
}

function humanizeUsageHeadings(markdown) {
  const lines = markdown.split('\n')
  let inUsage = false

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    if (/^##\s+Usage\s*$/.test(line)) {
      inUsage = true
      continue
    }
    if (inUsage && /^##\s+/.test(line)) {
      inUsage = false
      continue
    }
    if (inUsage) {
      const match = line.match(/^###\s+(.+?)\s*$/)
      if (match) {
        lines[i] = `### ${formatUsageHeading(match[1])}`
      }
    }
  }

  return lines.join('\n')
}

readmeDirs.forEach( dir => {
  if ( !fs.existsSync( dir ) ) return
  const readmeFiles = recFindByExt( dir, 'md' )
  readmeFiles.forEach( filePath => {
    let fileContents = fs.readFileSync( filePath, 'utf8' )
    let updated = fileContents.replace( badSeparatorRegEx, '`, `' )
    if ( path.basename( filePath ).toLowerCase() === 'readme.md' ) {
      updated = humanizeUsageHeadings( updated )
    }
    if ( updated !== fileContents ) {
      fs.writeFileSync( filePath, updated )
    }
  } )
} )
