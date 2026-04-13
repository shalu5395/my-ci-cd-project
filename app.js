const http = require('http');
const server = http.createServer((req, res) => {
  res.end('Hello CI/CD World!');
});
server.listen(3000);