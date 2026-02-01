import type { NextApiRequest, NextApiResponse } from "next";
import nc from "next-connect";

import { dbConnect } from "@/lib/db-connect";
import Order from "@/lib/models/Order";
import Product from "@/lib/models/Product";
import { requireAuth } from "@/lib/auth";
import withErrorHandler from "@/middleware/with-error-handler";

const handler = nc<NextApiRequest, NextApiResponse>({ attachParams: true });

handler.use(async (req, res, next) => {
  const auth = await requireAuth(req, res);
  if (!auth) return;
  (req as any).authUser = auth;
  next();
});

handler.get(async (req, res) => {
  const authUser = (req as any).authUser;
  await dbConnect();
  const orders = await Order.find({ user: authUser._id })
    .populate({ path: "items.product", populate: { path: "category" } })
    .sort({ createdAt: -1 })
    .lean();
  res.status(200).json({ orders });
});

handler.post(async (req, res) => {
  const authUser = (req as any).authUser;
  const { items, total, currency, couponCode, discountAmount } = req.body;

  if (!items?.length || !total) {
    res.status(400).json({ message: "Invalid order payload" });
    return;
  }

  await dbConnect();

  const orderItems = await Promise.all(
    items.map(async (item: any) => {
      const product = await Product.findById(item.productId);
      if (!product) {
        throw new Error("Product not found");
      }
      return {
        product: product._id,
        quantity: item.quantity,
        priceAtPurchase: item.price,
      };
    })
  );

  const order = await Order.create({
    user: authUser._id,
    items: orderItems,
    total,
    currency: currency ?? "INR",
    couponCode,
    discountAmount,
  });

  res.status(201).json({ order });
});

export default withErrorHandler(handler);
