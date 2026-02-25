const http = require('http');

const data = JSON.stringify({ name: 'Node Test', blood_group: 'O+', location: 'Local' });

const options = {
  hostname: 'localhost',
  port: 5000,
  path: '/api/donors/register',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(data),
  },
};

const req = http.request(options, (res) => {
  let body = '';
  res.on('data', (chunk) => (body += chunk));
  res.on('end', () => {
    console.log('Status:', res.statusCode);
    console.log('Body:', body);
  });
});

req.on('error', (e) => {
  console.error('Request error:', e.message);
});

req.write(data);
req.end();
