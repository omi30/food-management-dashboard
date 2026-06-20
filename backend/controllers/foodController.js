const db = require("../db");

// GET ALL + SEARCH
exports.getAllFoods = (req, res) => {
  const keyword = req.query.Name;

  let sql = "SELECT * FROM fooditems";
  let values = [];

  if (keyword) {
    sql = "SELECT * FROM fooditems WHERE name LIKE ?";
    values.push(`%${keyword}%`);
  }

  db.query(sql, values, (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json(result);
  });
};

// CREATE
exports.createFood = (req, res) => {
  const { name, category, price, quantity } = req.body;

  const sql = `
    INSERT INTO fooditems
    (name, category, price, quantity)
    VALUES (?, ?, ?, ?)
  `;

  db.query(
    sql,
    [name, category, price, quantity],
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.status(201).json({
        message: "Food Added Successfully",
        id: result.insertId,
      });
    }
  );
};

// GET BY ID
exports.getFoodById = (req, res) => {
  const id = req.params.id;

  db.query(
    "SELECT * FROM fooditems WHERE id = ?",
    [id],
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json(result[0]);
    }
  );
};

// UPDATE
exports.updateFood = (req, res) => {
  const id = req.params.id;

  const {
    name,
    category,
    price,
    quantity,
  } = req.body;

  const sql = `
    UPDATE fooditems
    SET
      name = ?,
      category = ?,
      price = ?,
      quantity = ?
    WHERE id = ?
  `;

  db.query(
    sql,
    [name, category, price, quantity, id],
    (err) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        message: "Food Updated Successfully",
      });
    }
  );
};

// DELETE ONE
exports.deleteFood = (req, res) => {
  const id = req.params.id;

  db.query(
    "DELETE FROM fooditems WHERE id = ?",
    [id],
    (err) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        message: "Food Deleted Successfully",
      });
    }
  );
};

// DELETE ALL
exports.deleteAllFoods = (req, res) => {
  db.query(
    "DELETE FROM fooditems",
    (err) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        message: "All Foods Deleted",
      });
    }
  );
};