const express = require("express");
const app = express();

app.use(express.json());

const orderRoutes = require("./routes/orderRoutes");
const courierRoutes = require("./routes/courierRoutes");

app.use("/orders", orderRoutes);
app.use("/couriers", courierRoutes);

// Port define (0 = OS khud free port choose karega)
const PORT = process.env.PORT || 0;

// ✅ server object store karo
const server = app.listen(PORT, () => {
  const usedPort = server.address().port;
  console.log(`🚀 Server is running on port ${usedPort}`);
});
