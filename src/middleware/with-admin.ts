import type { NextApiRequest, NextApiResponse } from "next";
import type { NextHandler } from "next-connect";

import { requireAuth } from "@/lib/auth";

const withAdmin = async (req: NextApiRequest, res: NextApiResponse, next: NextHandler) => {
  const auth = await requireAuth(req, res, ["admin"]);
  if (!auth) return;
  (req as any).authUser = auth;
  next();
};

export default withAdmin;
