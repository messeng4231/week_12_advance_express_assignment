const express = require('express');
const { registerUser, loginUser } = require('../controllers/userController');
const { validateRegister, validateLogin } = require('../validation/userValidations');

const router = express.Router()


router.post('/sign-up', validateRegister, registerUser);
router.post('/login', validateLogin, loginUser);

module.exports = router