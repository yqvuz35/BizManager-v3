'use strict';

const sqlite3 = require('sqlite3').verbose();
const config = require('../config/config');

const db = new sqlite3.Database(config.DATABASE);

module.exports = db;