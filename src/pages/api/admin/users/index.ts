import type { NextApiRequest, NextApiResponse } from "next";
import nc from "next-connect";

import { dbConnect } from "@/lib/db-connect";
import User from "@/lib/models/User";
import withErrorHandler from "@/middleware/with-error-handler";
import withAdmin from "@/middleware/with-admin";

const handler = nc<NextApiRequest, NextApiResponse>({ attachParams: true });

handler.use(withAdmin);

handler.get(async (_req, res) => {
  await dbConnect();
  const users = await User.find({}).sort({ createdAt: -1 }).lean();
  res.status(200).json({ users });
});

export default withErrorHandler(handler);
