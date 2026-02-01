import type { NextApiRequest, NextApiResponse } from "next";
import nc from "next-connect";

import { clearAuthCookie } from "@/lib/auth";
import withErrorHandler from "@/middleware/with-error-handler";

const handler = nc<NextApiRequest, NextApiResponse>({ attachParams: true });

handler.post(async (_req, res) => {
  clearAuthCookie(res);
  res.status(200).json({ message: "Signed out" });
});

export default withErrorHandler(handler);
