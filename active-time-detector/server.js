const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;
const serverStartTime = Date.now();

const server = http.createServer((req, res) => {
    // API Endpoint to get server uptime
    if (req.url === '/api/uptime') {
        const uptimeSeconds = Math.floor((Date.now() - serverStartTime) / 1000);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ uptime: uptimeSeconds }));
        return;
    }

    // Serve static files
    let filePath = path.join(__dirname, 'public', req.url === '/' ? 'index.html' : req.url);
    let extname = path.extname(filePath);
    let contentType = 'text/html';

    switch (extname) {
        case '.js': contentType = 'text/javascript'; break;
        case '.css': contentType = 'text/css'; break;
    }

    fs.readFile(filePath, (err, content) => {
        if (err) {
            if (err.code === 'ENOENT') {
                res.writeHead(404);
                res.end('File Not Found');
            } else {
                res.writeHead(500);
                res.end('Server Error');
            }
        } else {
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(content);
        }
    });
});

server.listen(PORT, () => {
    console.log('✅ Server running at http://localhost:' + PORT);
    console.log('📂 Serving files from: ' + __dirname);
    console.log('Press Ctrl+C to stop.');
});
