const mongoose = require('mongoose');
const Book = mongoose.model('Book');

exports.createBook = (req, res) => {
    const newBook = new Book({
        title: req.body.title,
        author: req.body.author
    });
    newBook.save()
        .then(data =>
            res.status(200).json(data))
        .catch(err =>
            res.status(500).json({
                message: "Fail!",
                error: err.message
            }));
};

exports.getBook = (req, res) => {
    Book.findById(req.params.id).select('-__v')
        .then(book => res.status(200).json(book))
        .catch(err => {
            if (err.kind === 'ObjectId') {
                return res.status(404).send({
                    message: "Book not found with id " + req.params.id,
                    error: err
                });
            }
            return res.status(500).send({
                message: "Error retrieving book with id " + req.params.id,
                error: err
            });
        });
};

exports.books = (req, res) => {
    Book.find().select('-__v')
        .then(books => res.status(200).json(books))
        .catch(err => {
            console.log(err);
            res.status(500).json({
                message: "Error retrieving books",
                error: err
            });
        });
};

exports.updateBook = (req, res) => {
    Book.findByIdAndUpdate(req.body._id, {
        title: req.body.title,
        author: req.body.author
    }, { new: true })
        .select('-__v')
        .then(book => {
            if (!book) {
                return res.status(404).send({
                    message: "Error! Book not found with id " + req.body._id,
                    error: "Not found!"
                });
            }
            res.status(200).json(book);
        })
        .catch(err => {
            return res.status(500).json({
                message: "Error! Cannot update book with id " + req.body._id,
                error: err.message
            });
        });
};

exports.deleteBook = (req, res) => {
    Book.findByIdAndDelete(req.params.id).select('-__v-_id')
        .then(book => {
            if (!book) {
                return res.status(404).send({
                    message: "Error! Book not found with id " + req.params.id,
                    error: "404"
                });
            }
            res.status(200).json({ message: "Book deleted successfully!" });
        })
        .catch(err => {
            return res.status(500).send({
                message: "Error! Cannot delete book with id " + req.params.id,
                error: err.message
            });
        });
};