const db = require('../config/db');

// Haversine Formula Helper
const getDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon/2) * Math.sin(dLon/2);
    return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)));
};

exports.addSchool = async (req, res) => {
    const { name, address, latitude, longitude } = req.body;
    if (!name || !address || isNaN(latitude) || isNaN(longitude)) {
        return res.status(400).json({ error: "Missing or invalid fields" });
    }
    try {
        const [result] = await db.execute(
            'INSERT INTO schools (name, address, latitude, longitude) VALUES (?, ?, ?, ?)',
            [name, address, latitude, longitude]
        );
        res.status(201).json({ message: "Success", id: result.insertId });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.listSchools = async (req, res) => {
    const lat = parseFloat(req.query.latitude);
    const lon = parseFloat(req.query.longitude);
    if (isNaN(lat) || isNaN(lon)) {
        return res.status(400).json({ error: "Invalid coordinates" });
    }
    try {
        const [schools] = await db.query('SELECT * FROM schools');
        const sorted = schools.map(s => ({
            ...s,
            distance: parseFloat(getDistance(lat, lon, s.latitude, s.longitude).toFixed(2))
        })).sort((a, b) => a.distance - b.distance);
        res.json(sorted);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};