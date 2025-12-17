const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.render('index', { title: 'Shop Home' }); // this renders /shop
});

module.exports = router;
