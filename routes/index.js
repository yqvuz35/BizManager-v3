'use strict';

const express = require('express');

const router = express.Router();

router.get('/health', (req, res) => {

    res.json({
        success: true,
        project: 'BizManager v3',
        version: '1.0.0'
    });

});

module.exports = router;