import type { NextApiRequest, NextApiResponse } from "next";
import nc from "next-connect";

import { dbConnect } from "@/lib/db-connect";
import Product from "@/lib/models/Product";
import withErrorHandler from "@/middleware/with-error-handler";
import withAdmin from "@/middleware/with-admin";

const handler = nc<NextApiRequest, NextApiResponse>({ attachParams: true });

handler.use(withAdmin);

handler.get(async (_req, res) => {
  await dbConnect();
  const products = await Product.find({}).populate("category").sort({ createdAt: -1 }).lean();
  res.status(200).json({ products });
});

handler.post(async (req, res) => {
  await dbConnect();
  const product = await Product.create(req.body);
  res.status(201).json({ product });
});

export default withErrorHandler(handler);
