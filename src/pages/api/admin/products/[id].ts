import type { NextApiRequest, NextApiResponse } from "next";
import nc from "next-connect";

import { dbConnect } from "@/lib/db-connect";
import Product from "@/lib/models/Product";
import withErrorHandler from "@/middleware/with-error-handler";
import withAdmin from "@/middleware/with-admin";

const handler = nc<NextApiRequest, NextApiResponse>({ attachParams: true });

handler.use(withAdmin);

handler.put(async (req, res) => {
  await dbConnect();
  const product = await Product.findByIdAndUpdate(req.query.id, req.body, { new: true }).lean();
  res.status(200).json({ product });
});

handler.delete(async (req, res) => {
  await dbConnect();
  await Product.findByIdAndDelete(req.query.id);
  res.status(204).end();
});

export default withErrorHandler(handler);
