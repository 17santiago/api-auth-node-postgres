const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/authController');

router.post('/register', register); // Ruta para registro
router.post('/login', login);       // Ruta para login

module.exports = router;
