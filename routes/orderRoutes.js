const express = require("express");
const router = express.Router();
const { createOrder, processOrder } = require("../services/orderService");

router.post("/", async (req, res) => {
  const order = createOrder(req.body);
  const result = await processOrder(order);

  if (!result.assigned) {
    return res.json({
      orderId: order.id,
      status: order.status,
      reason: result.reason
    });
  }

  res.json({
    orderId: order.id,
    status: order.status,
    courierId: result.courierId
  });
});

module.exports = router;
