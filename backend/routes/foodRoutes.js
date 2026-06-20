const express = require("express");
const router = express.Router();

const foodController =
  require("../controllers/foodController");

//Create
router.post("/", foodController.createFood);

//Get All & Aslo Search
router.get("/", foodController.getAllFoods);

//Get By ID
router.get("/:id", foodController.getFoodById);

//Update
router.put("/:id", foodController.updateFood);

//Delete One
router.delete("/:id", foodController.deleteFood);

//Delete All
router.delete("/", foodController.deleteAllFoods);


module.exports = router;