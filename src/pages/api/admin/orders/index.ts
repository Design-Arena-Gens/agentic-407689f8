import type { NextApiRequest, NextApiResponse } from "next";
import nc from "next-connect";

import { dbConnect } from "@/lib/db-connect";
import Order from "@/lib/models/Order";
import withErrorHandler from "@/middleware/with-error-handler";
import withAdmin from "@/middleware/with-admin";

const handler = nc<NextApiRequest, NextApiResponse>({ attachParams: true });

handler.use(withAdmin);

handler.get(async (_req, res) => {
  await dbConnect();
  const orders = await Order.find({})
    .populate({ path: "user" })
    .populate({ path: "items.product", populate: { path: "category" } })
    .sort({ createdAt: -1 })
    .lean();
  res.status(200).json({ orders });
});

export default withErrorHandler(handler);
