const http = require('http');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(`
<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Coolify Test</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
      font-family: system-ui, -apple-system, sans-serif;
      color: #fff;
    }
    .card {
      background: rgba(255,255,255,0.1);
      backdrop-filter: blur(10px);
      border-radius: 16px;
      padding: 3rem;
      text-align: center;
      border: 1px solid rgba(255,255,255,0.2);
    }
    h1 { font-size: 2.5rem; margin-bottom: 1rem; }
    .check { color: #10b981; font-size: 4rem; margin-bottom: 1rem; }
    p { color: rgba(255,255,255,0.7); margin-top: 0.5rem; }
    .info { margin-top: 2rem; font-size: 0.875rem; color: rgba(255,255,255,0.5); }
  </style>
</head>
<body>
  <div class="card">
    <div class="check">✓</div>
    <h1>Coolify funktioniert!</h1>
    <p>Deployment erfolgreich auf NAS</p>
    <div class="info">
      <p>Node.js ${process.version}</p>
      <p>Port: ${PORT}</p>
      <p>Zeit: ${new Date().toLocaleString('de-DE')}</p>
    </div>
  </div>
</body>
</html>
  `);
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
