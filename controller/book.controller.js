const {books} =  require('../db/booksDB.js');
exports.getAllBooks = function (req, res) {
    res.json(books);
}
exports.getBookById = function (req, res) {
   
    const id =  req.params.id;
    if(isNaN(id)){
        return res.status(400).json({error: 'Id must be of type number'});
    }
    const book = books.find(b => b.id == id);
    if(!book){
        return res.status(404).json({error: 'Book not found'});
    }
return res.json(book);

}

exports.createBook = function (req, res) {
   
    const {title,author }= req.body;
    if(!title || title == ''){
        return res.status(400).json({error: 'Title is required'});  
    }
    if(!author || author == ""){
        return res.status(400).json({error: 'Author is required'});  
    }
    const id = books.length +1;
    const book = {id, title, author};
    books.push(book);
    return res.status(201).json({message: 'Book created successfully', id});
    
}

exports.deleteBookById = function (req, res) {
    const id =  req.params.id;
    if(isNaN(id)){
        return res.status(400).json({error: 'Id must be of type number'});
    }
      const bookIndex = books.findIndex(b => b.id == id);
      if(bookIndex === -1){
        return res.status(404).json({error: 'Book not found'});
      }

      books.splice(bookIndex, 1);
        return res.json({message: 'Book deleted successfully'});

}