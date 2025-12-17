const pool = require('../db');
const bcrypt = require('bcrypt');

const saltRounds = 10; // Número de vueltas de encriptación

// Registro de usuario
const register = async (req, res) => {
    const { username, password } = req.body;

    try {
        // Verificar si usuario ya existe
        const userExist = await pool.query('SELECT * FROM usuarios WHERE username = $1', [username]);
        if (userExist.rows.length > 0) {
            return res.status(400).json({ error: 'Usuario ya existe' });
        }

        // Encriptar la contraseña
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        // Guardar en la DB
        await pool.query(
            'INSERT INTO usuarios (username, password) VALUES ($1, $2)',
            [username, hashedPassword]
        );

        res.status(201).json({ message: 'Usuario registrado correctamente' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error del servidor' });
    }
};

// Login de usuario
const login = async (req, res) => {
    const { username, password } = req.body;

    try {
        // Verificar si usuario existe
        const user = await pool.query('SELECT * FROM usuarios WHERE username = $1', [username]);
        if (user.rows.length === 0) {
            return res.status(400).json({ error: 'Usuario no encontrado' });
        }

        // Comparar contraseñas
        const validPassword = await bcrypt.compare(password, user.rows[0].password);
        if (!validPassword) {
            return res.status(400).json({ error: 'Contraseña incorrecta' });
        }

        res.status(200).json({ message: 'Autenticación satisfactoria' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error del servidor' });
    }
};

module.exports = { register, login };
