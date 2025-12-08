// seed.js
// Acknowledgment: The assistance of generative AI tools were utilized when needed to assist in writing and refining portions of the following code.

require("dotenv").config();
const mongoose = require("mongoose");
const ChartData = require("./models/ChartData");

mongoose.connect(process.env.MONGO_URI).then(async () => {
  console.log("Mongo connected. Seeding...");

  await ChartData.deleteMany({});

  await ChartData.insertMany([

    {
    key: "summary",
    title: "Popularity score of top 10 health care innovations",
    data: [ // <-- This must be an array of objects
      { name: "Next Gen Sequencing", value: 12 },
      { name: "3-D Printing", value: 19 },
      { name: "Immunotherapy", value: 46 },
      { name: "AI", value: 70 },
      { name: "POC Diagnostics", value: 12 },
      { name: "VR", value: 20 },
      { name: "Social Media", value: 67 },
      { name: "Biosensors", value: 32 },
      { name: "Convenient Care", value: 55 },
      { name: "Telehealth", value: 56 },
      // ...
    ],
    source: "https://www.deloitte.com/us/en/Industries/life-sciences-health-care/articles/top-10-health-care-innovations.html"
    },
// ...
    {
      key: "reports",
      title: "Medical and healthcare - annual private investment in AI (in Billions)",
      data: [ // <--- FIXED: Now an array of objects
        { name: "2018", value: 1 },
        { name: "2020", value: 5 },
        { name: "2022", value: 8 },
        { name: "2024", value: 9 }
      ],
      source: "https://www.weforum.org/stories/2025/08/ai-transforming-global-health/"
    }
  ]);

  console.log("Seeding complete.");
  process.exit(0);
});
