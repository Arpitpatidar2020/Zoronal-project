const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const { createCompany, getCompanies, getCompanyById } = require('../controllers/companyController');

router.post('/', upload.single('logo'), createCompany);
router.get('/', getCompanies);
router.get('/:id', getCompanyById);

module.exports = router;
