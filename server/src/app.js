const express = require("express")
const multer = require("multer")
const uploadFiles = require("./services/storage.services")
const postModel = require("./models/post")
const cors = require("cors")

const app = express()
app.use(cors());
app.use(express.json());


app.get("/posts", async (req, res) => {

    const posts = await postModel.find()

    return res.status(200).json({
        message: "Post fetched Successful",
        posts
    })
})


module.exports = app