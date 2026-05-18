const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // In a real scenario, use process.env.MONGO_URI. 
    // Here we use a mock connection if it's just an architecture skeleton.
    const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/anime_movies', {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (err) {
    console.error(`Error: ${err.message}`);
    // process.exit(1); // Exit with failure
  }
};

module.exports = connectDB;
