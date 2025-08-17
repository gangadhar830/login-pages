const { signup, login } = require('../Contollers/AuthController');
const { signupValidation, LoginValidation } = require('../Middleware/AuthValidation');

const router=require('express').Router();

router.post('/login',LoginValidation,login)

router.post('/signup',signupValidation,signup);

module.exports=router