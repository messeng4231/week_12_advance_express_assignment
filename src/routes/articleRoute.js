const express = require('express');
const { 
    postArticle, 
    getAllArticle, 
    getArticleById, 
    updateArticleById, 
    deleteArticleById 
} = require('../controllers/articleController');

const {
    validateArticle,
    validateUpdateArticle
} = require('../validation/articleValidation')

const requireAuth = require('../middleware/requireAuth');


const router = express.Router()

router.use(requireAuth)

router.post('/articles', validateArticle, postArticle)

router.get('/articles', getAllArticle)

router.get('/articles/:id', getArticleById)

router.put('/articles/:id', validateUpdateArticle, updateArticleById)

router.delete('/articles/:id', deleteArticleById)


module.exports = router;