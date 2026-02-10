const express = require("express");
const axios = require("axios");
require("dotenv").config();
const app = express();
app.use(express.json());
app.use(require("cors")());

const EMAIL = "arpit1707.be23@chitkara.edu.in";

// utility functions
const isPrime = n => {
  if (n < 2) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) if (n % i === 0) return false;
  return true;
};

const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
const lcm = (a, b) => (a * b) / gcd(a, b);

const fibonacciSeries = n => {
  let arr = [0, 1];
  for (let i = 2; i < n; i++) arr.push(arr[i-1] + arr[i-2]);
  return arr.slice(0, n);
};

app.post("/bfhl", async (req, res) => {
  try {
    const body = req.body;
    const keys = Object.keys(body);

    if (keys.length !== 1) {
      return res.status(400).json({ is_success: false });
    }

    let result;

    if (body.fibonacci !== undefined) {
      result = fibonacciSeries(body.fibonacci);
    }

    else if (body.prime) {
      result = body.prime.filter(isPrime);
    }

    else if (body.lcm) {
      result = body.lcm.reduce((a, b) => lcm(a, b));
    }

    else if (body.hcf) {
      result = body.hcf.reduce((a, b) => gcd(a, b));
    }

    else if (body.AI) {
      const response = await axios.post(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=" + process.env.GEMINI_API_KEY,
        { contents: [{ parts: [{ text: body.AI }] }] }
      );
      result = response.data.candidates[0].content.parts[0].text.split(" ")[0];
    }

    else return res.status(400).json({ is_success: false });

    res.json({ is_success: true, official_email: EMAIL, data: result });

  } catch (err) {
    res.status(500).json({ is_success: false });
  }
});

// health api
app.get("/health", (req, res) => {
  res.json({ is_success: true, official_email: EMAIL });
});

app.listen(3000, () => console.log("Server running"));