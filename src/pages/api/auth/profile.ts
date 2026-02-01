import type { NextApiRequest, NextApiResponse } from "next";
import nc from "next-connect";

import { authenticate } from "@/lib/auth";
import withErrorHandler from "@/middleware/with-error-handler";

const handler = nc<NextApiRequest, NextApiResponse>({ attachParams: true });

handler.get(async (req, res) => {
  const auth = await authenticate(req);
  if (!auth) {
    res.status(200).json({ user: null, token: null });
    return;
  }
  res.status(200).json({ user: auth, token: auth.token });
});

export default withErrorHandler(handler);
