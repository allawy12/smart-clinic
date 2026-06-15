'use strict';
const router = require('express').Router();
const ctrl   = require('../controllers/authController');
const auth   = require('../middleware/auth');
const roles  = require('../middleware/roles');

router.post('/login',  ctrl.login);
router.get('/me',  auth, ctrl.me);
router.post('/logout', auth, ctrl.logout);
router.post('/register', auth, roles('admin'), ctrl.register);

module.exports = router;
