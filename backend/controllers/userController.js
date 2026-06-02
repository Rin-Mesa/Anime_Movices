const User = require('../models/User');

// @desc    Add movie to watchlist
// @route   POST /api/users/watchlist
// @access  Private
exports.addToWatchlist = async (req, res, next) => {
  try {
    const { movieId } = req.body;
    const userId = req.user.id;

    const user = await User.findById(userId);
    
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Check if movie already in watchlist
    if (user.watchlist.includes(movieId)) {
      return res.status(400).json({ success: false, message: 'Movie already in watchlist' });
    }

    user.watchlist.push(movieId);
    await user.save();

    res.status(200).json({ success: true, watchlist: user.watchlist });
  } catch (err) {
    next(err);
  }
};

// @desc    Remove movie from watchlist
// @route   DELETE /api/users/watchlist/:movieId
// @access  Private
exports.removeFromWatchlist = async (req, res, next) => {
  try {
    const { movieId } = req.params;
    const userId = req.user.id;

    const user = await User.findById(userId);
    
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    user.watchlist = user.watchlist.filter(id => id.toString() !== movieId);
    await user.save();

    res.status(200).json({ success: true, watchlist: user.watchlist });
  } catch (err) {
    next(err);
  }
};

// @desc    Get user watchlist
// @route   GET /api/users/watchlist
// @access  Private
exports.getWatchlist = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const user = await User.findById(userId).populate('watchlist');
    
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.status(200).json({ success: true, watchlist: user.watchlist });
  } catch (err) {
    next(err);
  }
};

// @desc    Add movie to favorites
// @route   POST /api/users/favorites
// @access  Private
exports.addToFavorites = async (req, res, next) => {
  try {
    const { movieId } = req.body;
    const userId = req.user.id;

    const user = await User.findById(userId);
    
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Check if movie already in favorites
    if (user.favorites.includes(movieId)) {
      return res.status(400).json({ success: false, message: 'Movie already in favorites' });
    }

    user.favorites.push(movieId);
    await user.save();

    res.status(200).json({ success: true, favorites: user.favorites });
  } catch (err) {
    next(err);
  }
};

// @desc    Remove movie from favorites
// @route   DELETE /api/users/favorites/:movieId
// @access  Private
exports.removeFromFavorites = async (req, res, next) => {
  try {
    const { movieId } = req.params;
    const userId = req.user.id;

    const user = await User.findById(userId);
    
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    user.favorites = user.favorites.filter(id => id.toString() !== movieId);
    await user.save();

    res.status(200).json({ success: true, favorites: user.favorites });
  } catch (err) {
    next(err);
  }
};

// @desc    Get user favorites
// @route   GET /api/users/favorites
// @access  Private
exports.getFavorites = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const user = await User.findById(userId).populate('favorites');
    
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.status(200).json({ success: true, favorites: user.favorites });
  } catch (err) {
    next(err);
  }
};
