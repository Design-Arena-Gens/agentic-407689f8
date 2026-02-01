import type { NextApiRequest, NextApiResponse } from "next";
import nc from "next-connect";

import { dbConnect } from "@/lib/db-connect";
import User from "@/lib/models/User";
import { setAuthCookie, signToken } from "@/lib/auth";
import withErrorHandler from "@/middleware/with-error-handler";

const handler = nc<NextApiRequest, NextApiResponse>({ attachParams: true });

handler.post(async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    res.status(400).json({ message: "Missing required fields" });
    return;
  }

  await dbConnect();
  const existing = await User.findOne({ email }).lean();
  if (existing) {
    res.status(409).json({ message: "Account already exists" });
    return;
  }

  const user = await User.create({ name, email, password });
  const token = signToken({ id: user._id });
  setAuthCookie(res, token);

  res.status(201).json({
    message: "Account created",
    token,
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
});

export default withErrorHandler(handler);
