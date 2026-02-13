// Globals - No Window

// __dir name - path to current directory
// __file_name - file name
// require - function to use modules (Common JS)
// module - info about current module
// process - info about env where the program is being executed

// const interval = setInterval(() => {
//   console.log('hello world')
// }, 1000)

// setTimeout(() => {
//   console.log('timer stopped')
//   clearInterval(interval)
// }, 5000)

const _lodash = require('lodash')
const items = [1, [2, 3, [4]]]
const newItems = _lodash.flattenDeep(items)
console.log(newItems)