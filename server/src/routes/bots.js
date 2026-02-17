const express = require('express');
const botController = require('../controllers/botController');

const router = express.Router();

router.post('/', botController.create);
router.get('/', botController.list);
router.get('/:id', botController.getOne);
router.patch('/:id', botController.update);

module.exports = router;
