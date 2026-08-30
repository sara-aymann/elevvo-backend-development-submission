// Task 1: Web Request Inspector & Raw HTTP Server
// Built using ONLY the built-in Node.js `http` module — no Express, no frameworks.

const http = require('http');
const os = require('os');

const PORT = process.env.PORT || 3000;

// Mock user data for GET /api/users
const users = [
  { id: 1, name: 'Fatma Ayman', role: 'Data Science Intern' },
  { id: 2, name: 'Ahmed Maher', role: 'Sales/Finance' },
];

// Small helper so we don't repeat header/status boilerplate on every route
function sendJSON(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(body),
  });
  res.end(body);
}

const server = http.createServer((req, res) => {
  const { method, url } = req;

  // Basic request inspection log — mirrors what you'd see in DevTools' Network tab
  console.log(`[${new Date().toISOString()}] ${method} ${url}`);

  if (method === 'GET' && url === '/') {
    return sendJSON(res, 200, {
      message: 'Welcome to the raw Node.js HTTP server',
      status: 'OK',
    });
  }

  if (method === 'GET' && url === '/api/users') {
    return sendJSON(res, 200, { count: users.length, users });
  }

  if (method === 'GET' && url === '/api/health') {
    return sendJSON(res, 200, {
      status: 'OK',
      uptimeSeconds: process.uptime(),
      platform: os.platform(),
      timestamp: new Date().toISOString(),
    });
  }

  // Anything else -> 404
  return sendJSON(res, 404, { error: 'Not Found', path: url });
});

server.listen(PORT, () => {
  console.log(`Task 1 raw HTTP server listening on http://localhost:${PORT}`);
});
