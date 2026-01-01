const express = require('express');
const cors = require('cors');
const path = require('path');

require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());



// Path to Vite build output
const DIST_PATH = path.join(__dirname, "../dist");







// Serve static files

app.use(express.static(DIST_PATH));

app.get("/", async (req, res)=>{
    res.sendFile(path.join(DIST_PATH, "index.html"));
})


app.listen(4990, () => console.log('Server running on http://localhost:5000'));