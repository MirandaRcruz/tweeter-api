const express = require("express");
const app = express();

app.use(express.json());

let tweets = [
  { id: 1, user: "Miranda", text: "Primer tweet de la API
" }
];

// Ruta raíz (para probar servidor)
app.get("/", (req, res) => {
  res.send("Servidor funcionando OK");
});

// Ruta principal
app.get("/api/tweets", (req, res) => {
  res.json(tweets);
});

// POST
app.post("/api/tweets", (req, res) => {
  const newTweet = {
    id: tweets.length + 1,
    ...req.body
  };
  tweets.push(newTweet);
  res.json(newTweet);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Servidor corriendo en puerto", PORT);
});
