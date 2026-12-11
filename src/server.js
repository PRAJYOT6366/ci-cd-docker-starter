const http = require('node:http');

function createServer() {
  return http.createServer((request, response) => {
    if (request.url === '/health') {
      response.writeHead(200, { 'content-type': 'application/json; charset=utf-8' });
      response.end(JSON.stringify({ status: 'ok' }));
      return;
    }

    if (request.url === '/') {
      response.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
      response.end(`<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>DevOps CI/CD Demo</title>
    <style>
      body { font: 16px/1.5 system-ui, sans-serif; max-width: 680px; margin: 12vh auto; padding: 0 1.25rem; color: #172033; }
      main { border: 1px solid #dce2eb; border-radius: 16px; padding: 2rem; }
      .badge { color: #087443; font-weight: 700; }
      code { background: #f1f4f8; padding: .15rem .35rem; border-radius: 4px; }
    </style>
  </head>
  <body>
    <main>
      <p class="badge">● Service is running</p>
      <h1>My first CI/CD pipeline</h1>
      <p>This Node.js app is packaged with Docker and checked automatically by GitHub Actions.</p>
      <p>Health endpoint: <code>/health</code></p>
    </main>
  </body>
</html>`);
      return;
    }

    response.writeHead(404, { 'content-type': 'application/json; charset=utf-8' });
    response.end(JSON.stringify({ error: 'not_found' }));
  });
}

if (require.main === module) {
  const port = Number(process.env.PORT || 3000);
  createServer().listen(port, '0.0.0.0', () => {
    console.log(`App listening on port ${port}`);
  });
}

module.exports = { createServer };
