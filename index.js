import express from "express";

const app = express();
const port = 4004;
const __dirname = path.resolve();

app.use("/turkishfood", turkishFoodRouter); //localhost:4004/
app.use("/swedishfood", swedishFoodRouter); // localhost:4004/

app.listen(port, () => console.log(`Sharing delicious food from port${port}`));
