const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.post("/recommend", (req, res) => {
  const { skill } = req.body;

  let response = {
    roles: [],
    roadmap: []
  };

  if (!skill) {
    response = {
      roles: ["Explore Skills"],
      roadmap: ["Start with basics"]
    };
    return res.json(response);
  }

  if (skill.toLowerCase().includes("java")) {
    response = {
      roles: ["Java Developer", "Backend Developer", "Full Stack Developer"],
      roadmap: [
        "Learn Basic Java",
        "Learn OOP Concepts",
        "Practice Data Structures",
        "Learn Spring Boot",
        "Build Projects"
      ]
    };
  }

  else if (skill.toLowerCase().includes("python")) {
    response = {
      roles: ["Python Developer", "Data Analyst", "AI Engineer"],
      roadmap: [
        "Learn Python Basics",
        "Learn Libraries",
        "Practice Projects",
        "Learn Machine Learning"
      ]
    };
  }

  else {
    response = {
      roles: ["Explore Skills"],
      roadmap: ["Start with basics"]
    };
  }

  res.json(response);
});

app.listen(PORT, () => {
  console.log(`Backend server is running on http://localhost:${PORT}`);
});
