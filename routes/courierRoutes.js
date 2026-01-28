const express = require("express");
const router = express.Router();
const moveCourier = require("../services/courierService");

router.post("/move", (req, res) => {
  const { courierId, location } = req.body;
  const result = moveCourier(courierId, location);
  res.json({ message: result });
});

module.exports = router;
