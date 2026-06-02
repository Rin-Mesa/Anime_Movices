const User = require('../models/User');

// @desc    Create a review for a movie
// @route   POST /api/reviews
// @access  Private
exports.createReview = async (req, res, next) => {
  try {
    const { movieId, rating, text } = req.body;
    const userId = req.user.id;

    const user = await User.findById(userId);
    
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Check if user already reviewed this movie
    const existingReview = user.reviews.find(r => r.movieId.toString() === movieId);
    if (existingReview) {
      return res.status(400).json({ success: false, message: 'You have already reviewed this movie' });
    }

    // Add review to user's reviews array
    user.reviews.push({
      movieId,
      rating,
      text
    });

    await user.save();

    res.status(201).json({ 
      success: true, 
      message: 'Review created successfully',
      review: user.reviews[user.reviews.length - 1]
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get user's reviews
// @route   GET /api/reviews
// @access  Private
exports.getUserReviews = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const user = await User.findById(userId).populate('reviews.movieId');
    
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.status(200).json({ success: true, reviews: user.reviews });
  } catch (err) {
    next(err);
  }
};

// @desc    Update a review
// @route   PUT /api/reviews/:movieId
// @access  Private
exports.updateReview = async (req, res, next) => {
  try {
    const { movieId } = req.params;
    const { rating, text } = req.body;
    const userId = req.user.id;

    const user = await User.findById(userId);
    
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const reviewIndex = user.reviews.findIndex(r => r.movieId.toString() === movieId);
    if (reviewIndex === -1) {
      return res.status(404).json({ success: false, message: 'Review not found' });
    }

    // Update review
    user.reviews[reviewIndex].rating = rating || user.reviews[reviewIndex].rating;
    user.reviews[reviewIndex].text = text || user.reviews[reviewIndex].text;
    user.reviews[reviewIndex].updatedAt = new Date();

    await user.save();

    res.status(200).json({ success: true, review: user.reviews[reviewIndex] });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete a review
// @route   DELETE /api/reviews/:movieId
// @access  Private
exports.deleteReview = async (req, res, next) => {
  try {
    const { movieId } = req.params;
    const userId = req.user.id;

    const user = await User.findById(userId);
    
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    user.reviews = user.reviews.filter(r => r.movieId.toString() !== movieId);
    await user.save();

    res.status(200).json({ success: true, message: 'Review deleted successfully' });
  } catch (err) {
    next(err);
  }
};
