const express = require('express');
const schoolRoutes = require('./routes/schoolRoutes');
const db = require('./config/db');
require('dotenv').config();

const app = express();
app.use(express.json());

// Auto-Initialize Database Table
const initDB = async () => {
    try {
        await db.query(`
            CREATE TABLE IF NOT EXISTS schools (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                address VARCHAR(255) NOT NULL,
                latitude FLOAT NOT NULL,
                longitude FLOAT NOT NULL
            )
        `);
        console.log("✅ Database Ready");
    } catch (err) {
        console.error("❌ DB Init Error:", err.message);
    }
};
initDB();

app.use('/', schoolRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server on port ${PORT}`));