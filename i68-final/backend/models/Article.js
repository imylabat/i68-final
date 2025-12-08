// Acknowledgment: The assistance of generative AI tools were utilized when needed to assist in writing and refining portions of the following code.

const mongoose = require('mongoose');

const ArticleSchema = new mongoose.Schema({
  title: String,
  url: String,
  summary: String,
  technical: String
});

module.exports = mongoose.model('Article', ArticleSchema);
