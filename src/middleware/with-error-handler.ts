import type { NextApiHandler, NextApiRequest, NextApiResponse } from "next";

const withErrorHandler = (handler: NextApiHandler) =>
  async (req: NextApiRequest, res: NextApiResponse) => {
    try {
      await handler(req, res);
    } catch (error) {
      console.error("API handler error", error);
      if (!res.headersSent) {
        res.status(500).json({ message: "Unexpected server error" });
      }
    }
  };

export default withErrorHandler;
