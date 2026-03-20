app.get("/", (req, res) => {
  res.send("Servidor funcionando");
});
app.get("/api/tweets", (req, res) => {
  res.json(tweets);
});
