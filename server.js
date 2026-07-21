'use strict';

const express = require('express');
const path = require('path');

const config = require('./config/config');
require('./database/init');

const app = express();
const routes = require('./routes');

const PORT = config.PORT;

// ======================================================
// Middlewares
// ======================================================

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ======================================================
// Static Files
// ======================================================

app.use(express.static(path.join(__dirname, 'public')));

// ======================================================
// Routes
// ======================================================

app.use('/api', routes);

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ======================================================
// Start Server
// ======================================================

app.listen(PORT, () => {
    console.log('');
    console.log('====================================');
    console.log('   BizManager v3 çalışıyor');
    console.log(`   http://localhost:${PORT}`);
    console.log('====================================');
    console.log('');
});