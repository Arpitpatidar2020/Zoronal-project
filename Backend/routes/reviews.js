const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const { addReview, getReviewsByCompany } = require('../controllers/reviewController');

router.post('/', upload.single('profileImage'), addReview);
router.get('/', getReviewsByCompany);

module.exports = router;
