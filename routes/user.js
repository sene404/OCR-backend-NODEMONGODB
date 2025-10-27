const express = require('express');
const router = express.Router();
const userCtrl = require('../controlleurs/user');

router.post('/signup', userCtrl.signiup);
router.post('/login', userCtrl.login);

module.exports = router;