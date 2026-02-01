import express from "express";
import * as path from "path";

const turkishFoodRouter = express.Router();
const __dirname = path.resolve();

turkishFoodRouter.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "/views/turkishfood.html"));
});
turkishFoodRouter.get("/lahmacun", (req, res) => {
  res.send(`<h1>Lahmacun</h1>
    <p>Lahmacun is a delicious Turkish flatbread topped with minced meat, herbs, and spices.</p>
    <ul>
      <li>Origin: Turkey</li>
      <li>Main Ingredients: Flour, minced meat, onions, parsley, spices</li>
      <li>Best served with: Lemon and salad</li>
    </ul>
  `);
});
turkishFoodRouter.get("/kofte", (req, res) => {
  res.send(`<h1>Köfte</h1>
    <p>Kofte is one of the most beloved dishes in Turkish cuisine. It is usually made by mixing ground meat with onions, spices, and breadcrumbs, then shaping it into round or flat patties. Kofte can be grilled, fried, or baked, and is often served with rice, salad, or yogurt. Although each region has its own variation, kofte remains a staple on Turkish tables due to its delicious taste and simplicity.</>
    <ul>
    <li>Origin: Turkey</li>
    <li>Main Ingredients: Minced meat, onions, breadcrumbs, spices, parsley</li>
    <li>Cooking Methods: Grilled, fried, or baked</li>
    <li>Best Served With: Rice, salad, or yogurt</li>
    <li>Popular Variations: İnegöl köfte, İzmir köfte, Akçaabat köfte</li>
</ul>
    </ul>`);
});
export default turkishFoodRouter;
