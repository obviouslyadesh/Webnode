const express = require('express');
const { MongoClient } = require('mongodb');
const path = require('path');

const app = express();
app.use(express.json());

// 1. DYNAMIC CONNECTION: for environment or fallback to localhost
const url = process.env.MONGO_URL || 'mongodb://admin:password@localhost:27017'; 
const client = new MongoClient(url);
const dbName = 'user-account';

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.post('/update-profile', async (req, res) => {
    try {
        await client.connect();
        const db = client.db(dbName);
        const collection = db.collection('users');
        
        await collection.updateOne(
            { userid: 1 },
            { $set: req.body },
            { upsert: true }
        );
        
        console.log("Success! Saved to Mongo:", req.body);
        res.send({ status: "success" });
    } catch (err) {
        console.error("Connection Error:", err);
        res.status(500).send("Database connection failed");
    }
});

app.get('/get-profile', async (req, res) => {
    try {
        await client.connect();
        const result = await client.db(dbName).collection('users').findOne({ userid: 1 });
        res.send(result || {});
    } catch (err) {
        res.status(500).send(err);
    }
});

// DYNAMIC PORT
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});