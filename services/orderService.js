const orders = require("../data/orders");
const assignCourier = require("./assignmentService");

function createOrder(data) {
  const order = {
    id: "ORD" + (orders.length + 1),
    pickup: data.pickup,
    drop: data.drop,
    type: data.type,
    status: "CREATED",
    courierId: null
  };

  orders.push(order);
  return order;
}

async function processOrder(order) {
  const result = await assignCourier(order);
  return result;
}

module.exports = { createOrder, processOrder };
