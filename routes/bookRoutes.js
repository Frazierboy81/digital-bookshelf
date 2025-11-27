const express = require('express')
const {createBook, getAllBooks, getBookById, deleteBook, updatedBook, filterBook, sortBooks} = require('../controllers/bookController')
const router = express.Router()

router.post("/", createBook)

router.get("/", getAllBooks)

router.get("/filter", filterBook)

router.get("/sort", sortBooks)

router.get("/:id", getBookById)

router.delete("/:id", deleteBook)

router.put("/:id", updatedBook)



module.exports = router