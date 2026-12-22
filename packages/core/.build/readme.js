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

readmeDirs.forEach( dir => {
  if ( !fs.existsSync( dir ) ) return
  const readmeFiles = recFindByExt( dir, 'md' )
  readmeFiles.forEach( filePath => {
    let fileContents = fs.readFileSync( filePath, 'utf8' )
    if ( fileContents.match( badSeparatorRegEx ) ) {
      fileContents = fileContents
        .replace( badSeparatorRegEx, '`, `' )

      fs.writeFileSync( filePath, fileContents )
    }
  } )
} )
