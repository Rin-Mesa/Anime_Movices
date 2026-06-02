const express = require('express');
const { getMovies, getMovie, searchMovies } = require('../controllers/movieController');

const router = express.Router();

router.route('/').get(getMovies);
router.route('/search').get(searchMovies);
router.route('/:id').get(getMovie);

module.exports = router;
