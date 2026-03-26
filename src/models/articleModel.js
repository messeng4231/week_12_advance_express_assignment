const { types, required } = require("joi")

const mongoose = require('mongoose')

const articleSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true,
        minLength: 5,
    },
    content: {
        type: String,
        required: true,
        minLength: 20,
    },
    author: {
        type: mongoose.Schema.Types.ObjectId, // connecting the article model to the user model
        ref: 'User',
        required: true
    },
}, 
 { timestamps: true}
)

const Article = mongoose.model('Article', articleSchema)

module.exports = Article;