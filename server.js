const https = require('https');
const fs = require('fs');
const url = require('url');

const options = {
  key: fs.readFileSync('./certs/localhost-key.pem'),
  cert: fs.readFileSync('./certs/localhost.pem'),

  minVersion: 'TLSv1.2',
  maxVersion: 'TLSv1.2',

  ciphers: [
    'AES128-GCM-SHA256',
    'AES256-GCM-SHA384',
    'AES128-SHA',
    'AES256-SHA'
  ].join(':'),

  honorCipherOrder: true
};

const server = https.createServer(options, (req, res) => {
  const parsedUrl = url.parse(req.url, true);

  if (req.method === 'GET' && parsedUrl.pathname === '/hello') {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Hello from Reznychenko Sofia KP-31');
    return;
  }

  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end('Not Found');
});

server.listen(8443, () => {
  console.log('HTTPS server started at https://localhost:8443');
});