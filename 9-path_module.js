
const path = require('path')
console.log(path.sep)
console.log(path.join)
const filePath = path.join('folder', 'subfolder', 'test.txt')
console.log(path.basename(filePath))
// to know absolute path
console.log(path.resolve(__dirname, filePath))