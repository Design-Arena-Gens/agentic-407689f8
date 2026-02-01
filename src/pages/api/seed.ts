import type { NextApiRequest, NextApiResponse } from "next";
import nc from "next-connect";

import { dbConnect } from "@/lib/db-connect";
import Category from "@/lib/models/Category";
import Product from "@/lib/models/Product";
import Coupon from "@/lib/models/Coupon";
import withErrorHandler from "@/middleware/with-error-handler";

const handler = nc<NextApiRequest, NextApiResponse>({ attachParams: true });

handler.post(async (_req, res) => {
  await dbConnect();

  await Promise.all([Category.deleteMany({}), Product.deleteMany({}), Coupon.deleteMany({})]);

  const categories = await Category.insertMany([
    { name: "Apparel", slug: "apparel" },
    { name: "Accessories", slug: "accessories" },
    { name: "Lifestyle", slug: "lifestyle" },
  ]);

  const productsPayload = [
    {
      name: "Merino Wool Crew",
      slug: "merino-wool-crew",
      description: "Ultra-fine merino crewneck with adaptive thermoregulation",
      price: 8990,
      discount: 15,
      stock: 120,
      featured: true,
      rating: 4.9,
      images: [
        "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80",
      ],
      category: categories[0]._id,
    },
    {
      name: "Sculpted Leather Tote",
      slug: "sculpted-leather-tote",
      description: "Handcrafted Italian leather tote with modular compartments",
      price: 12990,
      discount: 10,
      stock: 60,
      featured: true,
      rating: 4.8,
      images: [
        "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=1200&q=80",
      ],
      category: categories[1]._id,
    },
    {
      name: "Adaptive Ceramic Bottle",
      slug: "adaptive-ceramic-bottle",
      description: "Ceramic-infused hydration bottle with temperature memory",
      price: 5990,
      stock: 80,
      featured: false,
      rating: 4.7,
      images: [
        "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1200&q=80",
      ],
      category: categories[2]._id,
    },
    {
      name: "Minimalist Chronograph",
      slug: "minimalist-chronograph",
      description: "Swiss-movement chronograph with sapphire crystal and ceramic bezel",
      price: 15990,
      discount: 20,
      stock: 45,
      featured: true,
      rating: 4.9,
      images: [
        "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=1200&q=80",
      ],
      category: categories[1]._id,
    },
  ];

  await Product.insertMany(productsPayload);

  await Coupon.create({
    code: "ANGANTIC10",
    description: "Welcome promotion",
    discountType: "percentage",
    discountValue: 10,
    minimumSubtotal: 2000,
    active: true,
  });

  res.status(201).json({ message: "Seed completed" });
});

export default withErrorHandler(handler);
