const express = require("express")
const router = require("./router/user.routes")
const postRouter = require("./router/post.routes")
const cookieParser = require("cookie-parser")

const app = express()
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())



app.use('/api/auth', router)
app.use("/api/post" , postRouter)

module.exports = app
