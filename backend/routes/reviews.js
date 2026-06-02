const express = require('express');
const { protect } = require('../middleware/auth');
const {
  createReview,
  getUserReviews,
  updateReview,
  deleteReview
} = require('../controllers/reviewController');

const router = express.Router();

// All routes are protected
router.use(protect);

router.route('/')
  .get(getUserReviews)
  .post(createReview);

router.route('/:movieId')
  .put(updateReview)
  .delete(deleteReview);

module.exports = router;
