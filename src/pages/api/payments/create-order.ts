import type { NextApiRequest, NextApiResponse } from "next";
import nc from "next-connect";

import { dbConnect } from "@/lib/db-connect";
import Order from "@/lib/models/Order";
import Product from "@/lib/models/Product";
import { requireAuth } from "@/lib/auth";
import withErrorHandler from "@/middleware/with-error-handler";
import { getRazorpay } from "@/services/razorpay";

const handler = nc<NextApiRequest, NextApiResponse>({ attachParams: true });

handler.use(async (req, res, next) => {
  const auth = await requireAuth(req, res);
  if (!auth) return;
  (req as any).authUser = auth;
  next();
});

handler.post(async (req, res) => {
  const { items } = req.body;
  const authUser = (req as any).authUser;

  if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
    res.status(500).json({ message: "Payment gateway not configured" });
    return;
  }

  if (!items?.length) {
    res.status(400).json({ message: "Cart is empty" });
    return;
  }

  await dbConnect();

  let total = 0;
  const orderItems = await Promise.all(
    items.map(async (item: any) => {
      const product = await Product.findById(item.productId);
      if (!product) {
        throw new Error("Product not found");
      }
      total += product.price * item.quantity;
      return {
        product: product._id,
        quantity: item.quantity,
        priceAtPurchase: product.price,
      };
    })
  );

  const razorpay = getRazorpay();
  const order = await razorpay.orders.create({
    amount: total * 100,
    currency: "INR",
    receipt: `${Date.now()}`,
    payment_capture: 1,
  });

  await Order.create({
    user: authUser._id,
    items: orderItems,
    total,
    currency: "INR",
    razorpayOrderId: order.id,
    paymentStatus: "created",
  });

  res.status(201).json({ order, razorpayKeyId: process.env.RAZORPAY_KEY_ID });
});

export default withErrorHandler(handler);
