import cron from "node-cron";
import Order from "../models/Order.js";

const STATUS_FLOW = [
  "Order Received",
  "Preparing",
  "Out for Delivery",
  "Delivered",
];

function getNextStatus(currentStatus) {
  const index = STATUS_FLOW.indexOf(currentStatus);
  if (index === -1 || index === STATUS_FLOW.length - 1) return null;
  return STATUS_FLOW[index + 1];
}

export function startOrderStatusCron() {
  const intervalSeconds = parseInt(
    process.env.ORDER_STATUS_INTERVAL_SECONDS || "30",
    10,
  );

  if (intervalSeconds < 1) {
    console.warn(
      "ORDER_STATUS_INTERVAL_SECONDS must be >= 1. Using 30 seconds.",
    );
  }

  const schedule = `*/${intervalSeconds} * * * * *`; // every X seconds
  let isRunning = false; // Prevent overlapping runs

  cron.schedule(schedule, async () => {
    if (isRunning) {
      console.log("Previous job still running, skipping this cycle...");
      return;
    }

    isRunning = true;

    try {
      const thresholdTime = new Date(Date.now() - intervalSeconds * 1000);

      // Only fetch orders ready to transition
      const orders = await Order.find({
        status: { $ne: "Delivered" },
        $or: [
          { statusUpdatedAt: { $lte: thresholdTime } },
          { statusUpdatedAt: null, createdAt: { $lte: thresholdTime } },
        ],
      });

      for (const order of orders) {
        const oldStatus = order.status;
        const nextStatus = getNextStatus(oldStatus);

        if (!nextStatus) continue;

        order.status = nextStatus;
        order.statusUpdatedAt = new Date();
        await order.save();

        console.log(
          `Order ${order._id} status updated: ${oldStatus} -> ${nextStatus}`,
        );
      }
    } catch (error) {
      console.error("Order status cron error:", error);
    } finally {
      isRunning = false;
    }
  });
}
