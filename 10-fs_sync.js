
const { readFileSync, writeFileSync } = require('fs')
console.log('start')
const first = readFileSync('./folder/first.txt', 'utf-8')
const second = readFileSync('./folder/second.txt', 'utf-8')

console.log(first, second)
// to append instead of overwritng use flag
writeFileSync('./folder/result-sync.txt', `here is the resulted sync text : ${first} , ${second}`, { flag: 'a' })

// in sync we are accesing two text files one by one and showing at a time 
console.log('done with the task')
console.log('starting the new one')