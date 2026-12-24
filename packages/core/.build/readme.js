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

// Words in usage file names that need specific casing in a heading.
const properNames = {
  api: 'API',
  cdn: 'CDN',
  css: 'CSS',
  dom: 'DOM',
  graphql: 'GraphQL',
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

// Words that stay lowercase, unless they start or end the heading.
const smallWords = new Set(
  'a an and as at but by for from in nor of on or the to via vs with'.split( ' ' )
)

/** Turns a usage file name into a heading: "seo-and-transitions" => "SEO and Transitions" */
function toTitle( name ) {
  const words = name.split( /[-_\s]+/ ).filter( Boolean )
  return words
    .map( ( word, index ) => {
      const lower = word.toLowerCase()
      if ( Object.hasOwn( properNames, lower ) ) return properNames[ lower ]
      const isEdge = index === 0 || index === words.length - 1
      if ( smallWords.has( lower ) && !isEdge ) return lower
      return lower.charAt( 0 ).toUpperCase() + lower.slice( 1 )
    } )
    .join( ' ' )
}

/**
 * Stencil titles each usage example with its capitalized file name. Replace those
 * headings (and only those) in the generated part of a component's readme.
 */
function fixUsageHeadings( filePath, fileContents ) {
  const usageDir = path.join( path.dirname( filePath ), 'usage' )
  if ( path.basename( filePath ) !== 'readme.md' || !fs.existsSync( usageDir ) ) {
    return fileContents
  }

  const headings = new Map(
    fs.readdirSync( usageDir )
      .filter( file => file.endsWith( '.md' ) )
      .map( file => {
        const name = path.basename( file, '.md' )
        const generated = name.charAt( 0 ).toUpperCase() + name.slice( 1 )
        return [ `### ${ generated }`, `### ${ toTitle( name ) }` ]
      } )
  )

  let isGenerated = false
  let isCode = false
  return fileContents
    .split( '\n' )
    .map( line => {
      if ( line.includes( '<!-- Auto Generated Below -->' ) ) isGenerated = true
      if ( line.startsWith( '```' ) ) isCode = !isCode
      return ( isGenerated && !isCode && headings.get( line.trimEnd() ) ) || line
    } )
    .join( '\n' )
}

readmeDirs.forEach( dir => {
  if ( !fs.existsSync( dir ) ) return
  const readmeFiles = recFindByExt( dir, 'md' )
  readmeFiles.forEach( filePath => {
    const original = fs.readFileSync( filePath, 'utf8' )
    const fileContents = fixUsageHeadings(
      filePath,
      original.replace( badSeparatorRegEx, '`, `' )
    )
    if ( fileContents !== original ) {
      fs.writeFileSync( filePath, fileContents )
    }
  } )
} )
