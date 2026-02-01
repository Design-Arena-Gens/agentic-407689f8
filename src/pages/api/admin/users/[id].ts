import type { NextApiRequest, NextApiResponse } from "next";
import nc from "next-connect";

import { dbConnect } from "@/lib/db-connect";
import User from "@/lib/models/User";
import withErrorHandler from "@/middleware/with-error-handler";
import withAdmin from "@/middleware/with-admin";

const handler = nc<NextApiRequest, NextApiResponse>({ attachParams: true });

handler.use(withAdmin);

handler.put(async (req, res) => {
  await dbConnect();
  const user = await User.findByIdAndUpdate(req.query.id, req.body, { new: true }).lean();
  res.status(200).json({ user });
});

export default withErrorHandler(handler);
