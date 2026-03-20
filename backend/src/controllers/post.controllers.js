const postModel = require('../model/post.model')
const { toFile } = require('@imagekit/nodejs')
const Imagekit = require('@imagekit/nodejs')


const client = new Imagekit({
    privateKey : process.env.IMAGEKIT_PRIVATE_KEY,
})
const createPost = async (req , res) =>{
    console.log(req.file , req.body)

 const file = await client.files.upload({
  file: await toFile(Buffer.from(req.file.buffer), 'file'),
  fileName: 'fileName',
});
res.send(file)
}
module.exports = {
    createPost
}