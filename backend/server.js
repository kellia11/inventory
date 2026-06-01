require("dotenv").config();

const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

/* LOGIN */

app.post("/login", (req, res) => {
  const { username, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE username=? AND password=?",
    [username, password],
    (err, result) => {
      if (err) return res.send(err);

      if (result.length > 0) {
        res.json({ success: true });
      } else {
        res.json({ success: false });
      }
    }
  );
});

/* GET PRODUCTS */

app.get("/products", (req, res) => {
  db.query("SELECT * FROM products", (err, result) => {
    if (err) return res.send(err);
    res.json(result);
  });
});

/* ADD PRODUCT */

app.post("/products", (req, res) => {
  const { productcode, productname } = req.body;

  db.query(
    "INSERT INTO products(productcode,productname) VALUES(?,?)",
    [productcode, productname],
    (err, result) => {
      if (err) return res.send(err);
      res.send("Product Added");
    }
  );
});

/* UPDATE PRODUCT */

app.put("/products/:id", (req, res) => {
  db.query(
    "UPDATE products SET productname=? WHERE productcode=?",
    [req.body.productname, req.params.id],
    (err, result) => {
      if (err) return res.send(err);
      res.send("Updated");
    }
  );
});

/* DELETE PRODUCT */

app.delete("/products/:id", (req, res) => {
  db.query(
    "DELETE FROM products WHERE productcode=?",
    [req.params.id],
    (err, result) => {
      if (err) return res.send(err);
      res.send("Deleted");
    }
  );
});

/* REPORT */

app.get("/report", (req, res) => {
  const sql = `
  SELECT
  (SELECT SUM(totalprice) FROM incomingproducts) totalIn,
  (SELECT SUM(totalprice) FROM outingproducts) totalOut
  `;

  db.query(sql, (err, result) => {
    if (err) return res.send(err);

    res.json(result[0]);
  });
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server Running on Port ${PORT}`);
});