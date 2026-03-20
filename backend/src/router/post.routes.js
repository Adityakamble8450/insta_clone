const express = require('express')
const router = express.Router()
const {createPost} = require('../controllers/post.controllers')
const multer = require('multer')

const storage = multer.memoryStorage()

const upload = multer({ storage: storage })

router.post("/" , upload.single('image'), createPost)
module.exports = router