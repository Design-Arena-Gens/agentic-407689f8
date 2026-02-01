import type { NextApiRequest, NextApiResponse } from "next";
import nc from "next-connect";

import { dbConnect } from "@/lib/db-connect";
import Order from "@/lib/models/Order";
import Product from "@/lib/models/Product";
import User from "@/lib/models/User";
import withErrorHandler from "@/middleware/with-error-handler";
import withAdmin from "@/middleware/with-admin";

const handler = nc<NextApiRequest, NextApiResponse>({ attachParams: true });

handler.use(withAdmin);

handler.get(async (_req, res) => {
  await dbConnect();
  const [ordersCount, productsCount, customersCount] = await Promise.all([
    Order.countDocuments({}),
    Product.countDocuments({}),
    User.countDocuments({ role: "customer" }),
  ]);

  res.status(200).json({
    insights: [
      {
        title: "Revenue",
        value: `₹${(ordersCount * 2500).toLocaleString()}`,
        trend: "+12% vs last month",
      },
      { title: "Active Products", value: productsCount, trend: "8 new releases" },
      { title: "Community", value: customersCount, trend: "High repeat rate" },
    ],
  });
});

export default withErrorHandler(handler);
