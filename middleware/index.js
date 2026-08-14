const fs = require('fs');
const loggerMiddleware = (req, res, next) => {
const log = `\n[${Date.now()}] ${req.method} ${req.url}`;
console.log('log', log);
fs.appendFileSync("server.txt", log , 'utf-8');
next(); // will automatically call the next middleware in the stack or route
};
module.exports = loggerMiddleware;