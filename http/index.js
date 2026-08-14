const http = require("http");
const fs =  require("fs");
const server = http.createServer(function (req, res) {
  const method = req.method;
  const path = req.url;

  const log = `\n[${Date.now()}]: ${method} ${path}`;
  fs.appendFileSync("log.txt", log , 'utf-8');
  switch (method) {
    case "GET": {
      switch (path) {
        case "/":
          return res.writeHead(200).end("Welcome to my server");
        case "/contact-us":
          return res.writeHead(200).end("Sure, Email: himaniBhambri@gmail.com");
        case "/tweet":
          return res.writeHead(200).end("Tweet1 \n Tweet2 \n Tweet3");
      }
    }
    break;
    case "POST": {
      switch (path) {
        case "/tweet":
          return res.writeHead(201).end("Thanks for your tweet");
      }
    }
  }
return res.writeHead(404).end("Page not found");
 
});

server.listen(8000, () => console.log("HTTP server is running on port 8000"));
