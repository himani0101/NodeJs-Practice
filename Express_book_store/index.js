// const express =  require('express');

// const app = express();
// const port = 8000;
// const bookRoutes = require('../routes/book.routes.js');
// const loggerMiddleware = require('../middleware/index.js');



// const customMiddleware = (req, res, next)=>{  //route level middleware
//     console.log('I am custom middleware');
//     next();
// };
// // Middleware to check with type of request body is json or not (plugins)
// app.use(express.json());


// app.use(loggerMiddleware); 

// app.use('/books',bookRoutes);



// app.listen(port, () => console.log(`Express server is running on port ${port}`)); 