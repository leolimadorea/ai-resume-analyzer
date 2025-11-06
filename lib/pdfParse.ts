// Wrapper to import pdf-parse - webpack alias in next.config.mjs redirects to lib file
// This avoids the debug code in index.js that tries to read test files
// The webpack alias makes 'pdf-parse' resolve to 'pdf-parse/lib/pdf-parse.js'
import pdfParse from 'pdf-parse'
export default pdfParse

