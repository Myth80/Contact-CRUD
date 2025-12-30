const express = require('express');
const router = express.Router();
const {getContacts, updateContacts, deleteContacts, getContact, createContacts} = require('../controllers/contactController');
const validateToken = require('../middlewares/validateTokenHandler');

router.use(validateToken);

router.route('/').get(getContacts).post(createContacts);

router.route('/:id').get(getContact).put(updateContacts).delete(deleteContacts);

module.exports = router;