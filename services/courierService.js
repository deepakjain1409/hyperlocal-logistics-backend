const orders = require("../data/orders");
const couriers = require("../data/couriers");

function moveCourier(courierId, location) {
  const courier = couriers.find(c => c.id === courierId);
  if (!courier) return "Courier not found";

  courier.location = location;

  const order = orders.find(o => o.id === courier.activeOrder);
  if (!order) return "No active order";

  if (order.status === "ASSIGNED" &&
      location.x === order.pickup.x &&
      location.y === order.pickup.y) {
    order.status = "PICKED_UP";
  }

  if (order.status === "PICKED_UP") {
    order.status = "IN_TRANSIT";
  }

  if (order.status === "IN_TRANSIT" &&
      location.x === order.drop.x &&
      location.y === order.drop.y) {
    order.status = "DELIVERED";
    courier.available = true;
    courier.activeOrder = null;
  }

  return "Movement processed";
}

module.exports = moveCourier;
