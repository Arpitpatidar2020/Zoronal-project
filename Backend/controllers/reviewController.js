const Review = require('../models/Review');
const Company = require('../models/Company');

const addReview = async (req, res) => {
  try {
    const { companyId, fullName, subject, reviewText, rating } = req.body;
    const profileImage = req.file ? req.file.path : '';

    const review = new Review({
      company: companyId,
      fullName,
      subject,
      reviewText,
      rating,
      profileImage
    });

    await review.save();

    // Recalculate average rating and total reviews
    const reviews = await Review.find({ company: companyId });
    const totalReviews = reviews.length;
    const averageRating = reviews.reduce((acc, curr) => acc + curr.rating, 0) / totalReviews;

    await Company.findByIdAndUpdate(companyId, {
      averageRating: averageRating.toFixed(1),
      totalReviews: totalReviews
    });

    res.status(201).json(review);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const getReviewsByCompany = async (req, res) => {
  try {
    const { companyId, sort } = req.query;
    let sortOptions = {};
    if (sort === 'rating') {
      sortOptions.rating = -1;
      sortOptions.createdAt = -1;
    } else {
      sortOptions.createdAt = -1;
    }

    const reviews = await Review.find({ company: companyId }).sort(sortOptions);
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { addReview, getReviewsByCompany };
