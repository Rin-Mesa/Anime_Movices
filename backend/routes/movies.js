const express = require('express');
const { getMovies, getMovie } = require('../controllers/movieController');

const router = express.Router();

router.route('/').get(getMovies);
router.route('/:id').get(getMovie);

module.exports = router;
