const express = require('express');
const app = express();
const authRoutes = require('./routes/auth');

app.use(express.json()); // Para parsear JSON
app.use('/api/auth', authRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
