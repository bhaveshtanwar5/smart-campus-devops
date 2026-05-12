const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Smart Campus Backend Running 🚀");
});

app.get("/health", (req, res) => {
  res.json({
    status: "OK",
    message: "Backend Healthy"
  });
});

app.get("/incidents", (req, res) => {
  res.json([
    {
      id: 1,
      title: "Water Leakage",
      status: "Open"
    },
    {
      id: 2,
      title: "Broken Light",
      status: "Resolved"
    }
  ]);
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});