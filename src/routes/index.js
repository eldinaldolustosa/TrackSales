const express = require('express');
const authRouter = require('./auth.routes');
const authMiddleware = require('../middlewares/auth.middleware');

const router = express.Router();

router.get('/health', (req, res) => {
  return res.status(200).json({ status: 'ok' });
});

router.get('/protected', authMiddleware, (req, res) => {
  return res.status(200).json({ message: 'Protected route', user: req.user });
});

router.use('/auth', authRouter);

module.exports = router;
