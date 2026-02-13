
const { readFile, writeFile } = require('fs')
console.log('start')
// we provide one more argument to readfile function i.e callback function
// in async we are accesing two text files one by one with callback function i.e asynchronously

readFile('./folder/first.txt', 'utf-8', (err, result) => {
  if (err) {
    console.log(err)
    return;
  }
  // console.log("result : ", result)
  const first = result
  readFile('./folder/second.txt', 'utf-8', (err, result1) => {
    if (err) {
      return;
    }
    const second = result1
    writeFile('./folder/result-async.txt', `Here is the result async : ${first} , ${second} `, "utf-8", (err, result2) => {
      if (err) {
        return;
      }
      console.log('done with this task')
    })
  })

})
console.log('starting the new task')