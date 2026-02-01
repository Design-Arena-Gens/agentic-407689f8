import type { NextApiRequest, NextApiResponse } from "next";
import crypto from "crypto";
import nc from "next-connect";

import { dbConnect } from "@/lib/db-connect";
import Order from "@/lib/models/Order";
import withErrorHandler from "@/middleware/with-error-handler";

const handler = nc<NextApiRequest, NextApiResponse>({ attachParams: true });

handler.post(async (req, res) => {
  const { razorpayOrderId, razorpayPaymentId, razorpaySignature } = req.body;

  if (!razorpayOrderId || !razorpayPaymentId || !razorpaySignature) {
    res.status(400).json({ message: "Invalid signature payload" });
    return;
  }

  if (!process.env.RAZORPAY_KEY_SECRET) {
    res.status(500).json({ message: "Payment gateway not configured" });
    return;
  }

  const shasum = crypto.createHmac("sha256", process.env.RAZORPAY_KEY_SECRET);
  shasum.update(`${razorpayOrderId}|${razorpayPaymentId}`);
  const digest = shasum.digest("hex");

  if (digest !== razorpaySignature) {
    res.status(400).json({ message: "Invalid payment signature" });
    return;
  }

  await dbConnect();
  const order = await Order.findOneAndUpdate(
    { razorpayOrderId },
    {
      paymentStatus: "captured",
      status: "paid",
      razorpayPaymentId,
      razorpaySignature,
    },
    { new: true }
  ).lean();

  res.status(200).json({ order });
});

export default withErrorHandler(handler);
