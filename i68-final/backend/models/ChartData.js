// Acknowledgment: The assistance of generative AI tools were utilized when needed to assist in writing and refining portions of the following code.

// // models/ChartData.js
// const mongoose = require("mongoose");

// const ChartDataSchema = new mongoose.Schema({
//   key: { type: String, required: true, unique: true },
//   title: { type: String, required: true },
//   data: {
//     labels: [String],
//     values: [Number]
//   },
//   source: { type: String, required: true }
// });

// module.exports = mongoose.model("ChartData", ChartDataSchema);

// models/ChartData.js (Revised)
const mongoose = require("mongoose");

// Define the nested schema for a single data point
const DataPointSchema = new mongoose.Schema({
  name: { type: String, required: true }, // Corresponds to XAxis dataKey="name"
  value: { type: Number, required: true } // Corresponds to Bar dataKey="value"
}, { _id: false }); // Optional: prevents Mongoose from adding an ID to sub-documents

const ChartDataSchema = new mongoose.Schema({
  key: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  data: [DataPointSchema], // <-- FIX: Data is now an array of DataPointSchema
  source: { type: String, required: true }
});

module.exports = mongoose.model("ChartData", ChartDataSchema);
