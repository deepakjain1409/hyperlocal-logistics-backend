const couriers = require("../data/couriers");
const distance = require("../utils/distance");
const { acquireLock, releaseLock } = require("../utils/lock");

const EXPRESS_LIMIT = 5;

async function assignCourier(order) {
  await acquireLock();

  try {
    let eligibleCouriers = couriers.filter(c => c.available);

    if (order.type === "Express") {
      eligibleCouriers = eligibleCouriers.filter(c =>
        distance(c.location, order.pickup) <= EXPRESS_LIMIT
      );
    }

    if (eligibleCouriers.length === 0) {
      return { assigned: false, reason: "No suitable courier available" };
    }

    eligibleCouriers.sort(
      (a, b) =>
        distance(a.location, order.pickup) -
        distance(b.location, order.pickup)
    );

    const courier = eligibleCouriers[0];
    courier.available = false;
    courier.activeOrder = order.id;

    order.courierId = courier.id;
    order.status = "ASSIGNED";

    return { assigned: true, courierId: courier.id };
  } finally {
    releaseLock();
  }
}

module.exports = assignCourier;
