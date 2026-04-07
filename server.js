const express = require("express");

const app = express();

app.use((req, res) => {
  res.send("FUNCIONANDO 🔥");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Servidor rodando na porta " + PORT);
});
