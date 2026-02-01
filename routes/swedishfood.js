import express from "express";
import * as path from "path";

const swedishFoodRouter = express.Router();
const __dirname = path.resolve();

swedishFoodRouter.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views/swedishfood.html"));
});
swedishFoodRouter.get("/kottbullar", (req, res) => {
  res.send("Swedish meatballs, usually served with creamy gravy, mashed potatoes, lingonberry jam, and pickled cucumbers.");
});
swedishFoodRouter.get("/gravlax", (req, res) => {
  res.send("Cured salmon, typically seasoned with dill, sugar, and salt, often served with mustard sauce and bread.");
});

export default swedishFoodRouter;
