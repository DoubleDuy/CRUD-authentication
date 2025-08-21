const express = require('express');
const router = express.Router();

const { list, update, remove, read } = require('../controllers/user');

const { auth } = require('../middleware/auth');

router.get('/user', auth, list);
router.get('/user/:userId', auth, read);
router.patch('/user/:userId', auth, update);
router.delete('/user/:userId', auth, remove);

module.exports = router;