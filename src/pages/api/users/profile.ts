import type { NextApiRequest, NextApiResponse } from "next";
import nc from "next-connect";

import { dbConnect } from "@/lib/db-connect";
import { requireAuth } from "@/lib/auth";
import User from "@/lib/models/User";
import withErrorHandler from "@/middleware/with-error-handler";

const handler = nc<NextApiRequest, NextApiResponse>({ attachParams: true });

handler.use(async (req, res, next) => {
  const auth = await requireAuth(req, res);
  if (!auth) return;
  (req as any).authUser = auth;
  next();
});

handler.put(async (req, res) => {
  const authUser = (req as any).authUser;
  await dbConnect();
  const updates = { name: req.body.name };
  const user = await User.findByIdAndUpdate(authUser._id, updates, { new: true }).lean();
  res.status(200).json({ user });
});

export default withErrorHandler(handler);
