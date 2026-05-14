const express = require('express');
const router = express.Router();
const { checkPassword } = require('../utils/passwordChecker');

router.get('/', (req, res) => {
  res.render('index', {
    title: '弱口令检测工具',
    username: '',
    password: '',
    result: null
  });
});

router.post('/check', (req, res) => {
  const username = (req.body.username || '').trim();
  const password = req.body.password || '';
  const result = checkPassword(username, password);

  res.render('index', {
    title: '弱口令检测工具',
    username,
    password: '',
    result
  });
});

router.get('/about', (req, res) => {
  res.render('about', {
    title: '关于项目'
  });
});

module.exports = router;
