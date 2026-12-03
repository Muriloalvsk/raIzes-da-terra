const express = require('express');
const c = require('../controllers/authController');
const validators = require('../middlewares/validators');

const router = express.Router();

router.get('/register', c.registerForm);
router.post('/register', validators.register, c.register);
router.get('/login', c.loginForm);
router.post('/login', validators.login, c.login);
router.post('/logout', c.logout);

module.exports = router;
