import type { NextApiRequest, NextApiResponse } from "next";
import nc from "next-connect";

import { dbConnect } from "@/lib/db-connect";
import Coupon from "@/lib/models/Coupon";
import withErrorHandler from "@/middleware/with-error-handler";

const handler = nc<NextApiRequest, NextApiResponse>({ attachParams: true });

handler.post(async (req, res) => {
  const { code, subtotal } = req.body;
  if (!code || !subtotal) {
    res.status(400).json({ message: "Invalid request" });
    return;
  }

  await dbConnect();
  const coupon = await Coupon.findOne({ code, active: true });

  if (!coupon) {
    res.status(404).json({ message: "Coupon not found" });
    return;
  }

  if (coupon.expiresAt && coupon.expiresAt < new Date()) {
    res.status(410).json({ message: "Coupon expired" });
    return;
  }

  if (subtotal < coupon.minimumSubtotal) {
    res.status(400).json({ message: "Subtotal below minimum requirement" });
    return;
  }

  const discountAmount =
    coupon.discountType === "percentage"
      ? (subtotal * coupon.discountValue) / 100
      : coupon.discountValue;

  res.status(200).json({ discountAmount });
});

export default withErrorHandler(handler);
