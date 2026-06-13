
const http = require('http');
const fs = require('fs');
const path = require('path');
const port = process.env.PORT || 8300;
const pagesFolder = path.join(__dirname, 'pages');

const server = http.createServer((req, res) => {
    let fileName = '';

    switch (req.url) {
        case '/':
            fileName = path.join(pagesFolder, 'index.html');
            break;

        case '/about':
            fileName = path.join(pagesFolder, 'about.html');
            break;

        case '/blog':
            fileName = path.join(pagesFolder, 'blog.html');
            break;

        case '/api':
            res.setHeader('Content-Type', 'application/json');
            return res.end(JSON.stringify({
                name: 'Dhruv',
                project: 'Server Builder'
            }));

        default:
            if (req.url.startsWith('/user')) {
                res.setHeader('Content-Type', 'text/plain');
                let name = 'Guest';
                if (req.url.includes('name=')) {
                    name = req.url.split('name=')[1];
                }
                return res.end('Hello ' + name);
            }

            res.statusCode = 404;
            res.setHeader('Content-Type', 'text/plain');
            return res.end('404 Page Not Found');
    }

    fs.readFile(fileName, (err, data) => {
        if (err) {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'text/plain');
            return res.end('Server Error');
        }

        res.setHeader('Content-Type', 'text/html');
        res.end(data);
    });
});

server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
        console.error(`Port ${port} is already in use. Stop the existing server or set PORT to a free port.`);
    } else {
        console.error('Server error:', err);
    }
    process.exit(1);
});

server.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
