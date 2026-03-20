const express = require("express");
const app = express();

app.use(express.json());

let tweets = [
  { id: 1, user: "Juan", text: "Hola mundo" }
];

// GET - obtener tweets
app.get("/api/tweets", (req, res) => {
  res.json(tweets);
});

// POST - agregar tweet
app.post("/api/tweets", (req, res) => {
  const newTweet = {
    id: tweets.length + 1,
    ...req.body
  };
  tweets.push(newTweet);
  res.json(newTweet);
});

app.listen(3000, () => {
  console.log("Servidor corriendo en puerto 3000");
});
