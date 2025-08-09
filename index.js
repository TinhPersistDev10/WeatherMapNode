const express = require("express");
const env = require("dotenv");
const morgan = require("morgan");
const axios = require("axios");
const path = require("path");

env.config();
const app = express();

app.use(express.static("public"));
app.use(express.json());
app.use(morgan("dev"));

const DEFAULT_CITY = "Ho Chi Minh";

// API trả dữ liệu JSON
app.get("/weather", async (req, res) => {
  try {
    const city = req.query.city || DEFAULT_CITY;
    const apiKey = process.env.API_KEY_WEATHER;

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=vi`;
    const response = await axios.get(url);

    res.json(response.data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Không lấy được dữ liệu thời tiết" });
  }
});

// Chạy server
app.listen(process.env.PORT || 3000, () => {
  console.log(`Server is running on http://localhost:${process.env.PORT || 3000}`);
});
