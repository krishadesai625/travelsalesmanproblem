const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://palpatel:Krisha25@tspai.0xeuvd1.mongodb.net/tspDB?retryWrites=true&w=majority",
      {
        family: 4   // 🔥 THIS LINE FIXES DNS ISSUE
      }
    );
    console.log("MongoDB connected");
  } catch (error) {
    console.log("DB Error:", error.message);
  }
};

module.exports = connectDB;