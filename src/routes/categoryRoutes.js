const express = require('express');
const router = express.Router();
const categoryController = require('../controller/categoryController');

router.get('/', categoryController.index);
router.get('/create', categoryController.createForm);
router.post('/create', categoryController.create);
router.get('/edit/:id', categoryController.editForm);
router.post('/update/:id', categoryController.update);
router.get('/delete/:id', categoryController.delete);

module.exports = router;
