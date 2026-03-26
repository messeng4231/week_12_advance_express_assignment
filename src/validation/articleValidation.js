const Joi = require('joi')


// Validation for create Article
const CreateArticleSchema = Joi.object({
        task : Joi.string().min(5).max(200).required().trim(),
        completed : Joi.string().min(20).required()
    })

    const validateArticle = (req, res, next) => {
        console.log(req.body)
        const { error } = CreateArticleSchema.validate(req.body);

    if (error) {
        return res.status(400).json({
            error: error.details[0].message
        })
    }

    next()
}

// valdation for update article

const UpdateArticleSchema = Joi.object({
    task : Joi.string().min(5).max(200).required().trim(),
    completed : Joi.string().min(20).required()
})

const validateUpdateArticle = (req, res, next) => {
    const { error } = UpdateArticleSchema.validate(req.body);

    if (error) {
        return res.status(400).json({
            error: error.details[0].message
        })
    }

    next()
};


module.exports = {
    validateArticle,
    validateUpdateArticle,
}