const express = require('express');

const {InfoController} = require('../../controllers');

const router = express.Router();

router.use('/info', InfoController);

module.exports = router;