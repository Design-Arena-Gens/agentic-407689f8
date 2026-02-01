import type { NextApiRequest, NextApiResponse } from "next";
import nc from "next-connect";

import { dbConnect } from "@/lib/db-connect";
import Product from "@/lib/models/Product";
import withErrorHandler from "@/middleware/with-error-handler";

const handler = nc<NextApiRequest, NextApiResponse>({ attachParams: true });

handler.get(async (req, res) => {
  await dbConnect();
  const product = await Product.findOne({ slug: req.query.slug }).populate("category").lean();
  if (!product) {
    res.status(404).json({ message: "Product not found" });
    return;
  }
  res.status(200).json({ product });
});

export default withErrorHandler(handler);
