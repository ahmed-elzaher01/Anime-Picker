import express from "express";
import axios from "axios";

const app = express();
const port = process.env.PORT || 3000;

const A = [
  "waifu",
  "neko",
  "shinobu",
  "megumin",
  "bully",
  "cuddle",
  "cry",
  "hug",
  "awoo",
  "pat",
  "bonk",
  "yeet",
  "blush",
  "smile",
  "wave",
  "highfive",
  "handhold",
  "nom",
  "bite",
  "glomp",
  "slap",
  "kill",
  "kick",
  "happy",
  "wink",
  "poke",
  "dance",
  "cringe",
];

let result;
const api_url = "https://api.waifu.pics";
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.set("view engine", "ejs");

app.post("/get-photo", async (req, res) => {
  let category = req.body.category;
  if (category == "random") {
    category = A[Math.floor(Math.random() * A.length)];
  }
  try {
    const response = await axios.get(`${api_url}/sfw/${category}`);
    result = response.data;
    console.log(result.url);
    res.redirect("/");
  } catch (error) {
    console.log(error.message);
    return res.status(500).redirect("/");
  }
});

app.get("/", (req, res) => {
  res.render("index", {
    result: result,
  });
});

app.listen(port, "0.0.0.0", () => {
  console.log(`the server is running at port ${port}`);
});
