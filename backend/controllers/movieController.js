const jikanAPI = require('../config/jikanAPI');
const Movie = require('../models/Movie');

// @desc    Get movies from Jikan API
// @route   GET /api/movies
// @access  Public
exports.getMovies = async (req, res, next) => {
  try {
    const response = await jikanAPI.get('/anime?type=movie');
    res.status(200).json({ success: true, data: response.data.data });
  } catch (err) {
    next(err);
  }
};

// @desc    Search movies from Jikan API
// @route   GET /api/movies/search
// @access  Public
exports.searchMovies = async (req, res, next) => {
  try {
    const { q } = req.query;
    if (!q) {
      return res.status(400).json({ success: false, message: 'Search query is required' });
    }

    const response = await jikanAPI.get('/anime', {
      params: {
        q: q,
        type: 'movie',
        limit: 20
      }
    });
    res.status(200).json({ success: true, data: response.data.data });
  } catch (err) {
    next(err);
  }
};

// @desc    Get single movie from Jikan API
// @route   GET /api/movies/:id
// @access  Public
exports.getMovie = async (req, res, next) => {
  try {
    const response = await jikanAPI.get(`/anime/${req.params.id}`);
    res.status(200).json({ success: true, data: response.data.data });
  } catch (err) {
    next(err);
  }
};
