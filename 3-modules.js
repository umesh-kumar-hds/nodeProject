// Modules
// Common JS - every file is module
// Modules - encapsulated code 

const names = require('./4-names')
const sayHello = require('./5-utils')
const data = require('./6-alternative-flavor')
require('./7-mindGrenade') // the function will automatically get executed when we imort bcz it is called in that file


sayHello('susan')
sayHello(names.umesh)
sayHello(names.kumar)
sayHello(data)