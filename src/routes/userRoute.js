const express = require('express');

const multer = require('multer')  // multer is a middleware for uploading file

const { validateRegister, validateLogin } = require('../validation/userValidations');
const { registerUser, loginUser } = require('../controllers/userController');

const upload = require('../middleware/upload')

const router = express.Router()


router.post('/upload', upload.single('image'), (req, res) => {

    const fileUrl = req.file.path
    const fileName = req.file.fileName

    console.log(fileName)
    console.log(fileUrl)
    
    res.send('Hello from upload')

})



router.post('/sign-up', validateRegister, registerUser);
router.post('/login', validateLogin, loginUser);

module.exports = router