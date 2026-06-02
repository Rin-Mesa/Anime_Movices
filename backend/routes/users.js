const express = require('express');
const { protect } = require('../middleware/auth');
const {
  addToWatchlist,
  removeFromWatchlist,
  getWatchlist,
  addToFavorites,
  removeFromFavorites,
  getFavorites
} = require('../controllers/userController');

const router = express.Router();

// All routes are protected
router.use(protect);

// Watchlist routes
router.route('/watchlist')
  .get(getWatchlist)
  .post(addToWatchlist);

router.route('/watchlist/:movieId')
  .delete(removeFromWatchlist);

// Favorites routes
router.route('/favorites')
  .get(getFavorites)
  .post(addToFavorites);

router.route('/favorites/:movieId')
  .delete(removeFromFavorites);

module.exports = router;
