import express from "express"
import router from "./routers/router.js"
const app = express();
const port = 3000;

app.use(express.static("public", {index: false}));

// per gestire i dati in input
app.use(express.json())


app.get("/", (req, res) => {
  res.send("Benvenuti nelle API del Blog");
});

app.use("/posts", router);


app.listen(port, () => {
  console.log(`Server is listening on port ${port}`);
});