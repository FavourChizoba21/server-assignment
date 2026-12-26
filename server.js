const http = require('http');

const server = http.createServer((req, res) => {
    console.log(req.url);

    if (req.url === '/home') {
        res.end('Welcome to the home page');
    }
    else if (req.url ==='/contact-us') {
        res.end('Contact us');
    }
    else if (req.url === '/about') {
        res.end('about us');
    }
    else {
        res.statusCode = 404;
        res.end('Page not found');
    }
})

server.listen(4000, () => {
    console.log('Server is running on port 4000');
});
