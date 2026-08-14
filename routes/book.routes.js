const express = require('express');

const router = express.Router();
const { books } = require('../db/booksDB.js');
const controller = require('../controller/book.controller.js');

router.get('/', controller.getAllBooks);

router.get('/:id',controller.getBookById);

router.post('/',controller.createBook
);
router.delete('/:id',controller.deleteBookById);
module.exports = router;