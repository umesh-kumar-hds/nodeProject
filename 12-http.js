const http = require('http')

const server = http.createServer((request, response) => {
  if (request.url === '/') {
    response.end('welcome to our home page')
  }
  if (request.url === '/about') {
    response.end('here is our short story')
  }
  // response.write('welcome to our home page')
  response.end(
    `<h1> oops </h1>
    <p>we cant seem to find the page you are looking for</p>
    <a href='/'> go back to home </a>`)
})

server.listen(5000)