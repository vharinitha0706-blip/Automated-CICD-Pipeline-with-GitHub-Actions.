const http = require('node:http');

function createServer() {
  return http.createServer((request, response) => {
    if (request.url === '/health' && request.method === 'GET') {
      response.writeHead(200, { 'Content-Type': 'application/json' });
      response.end(JSON.stringify({ status: 'ok', message: 'CI/CD demo is running' }));
      return;
    }
    response.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Hello from the Task 4 CI/CD Demo!\\n');
  });
}

if (require.main === module) {
  const port = Number(process.env.PORT) || 3000;
  createServer().listen(port, () => console.log(`Application running on port ${port}`));
}

module.exports = { createServer };
