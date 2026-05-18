const mongoose = require('mongoose');

const MovieSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a title']
  },
  synopsis: String,
  imageUrl: String,
  score: Number,
  releaseDate: Date
}, { timestamps: true });

module.exports = mongoose.model('Movie', MovieSchema);
