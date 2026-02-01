import express from "express";
import turkishFoodRouter from "./routes/turkishfood.js";
import swedishFoodRouter from "./routes/swedishfood.js";
import * as path from "path";

const app = express();
const port = 4004;
const __dirname = path.resolve();
app.use(express.static("public"));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views/index.html"));
});
app.use("/turkishfood", turkishFoodRouter); //localhost:4004/
app.use("/swedishfood", swedishFoodRouter); // localhost:4004/

app.listen(port, () => console.log(`Server running at http://localhost:${port}`));
