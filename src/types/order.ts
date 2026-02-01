import type { User } from "@/types/user";
import type { Product } from "@/types/product";

export interface OrderItem {
  product: Product;
  quantity: number;
  priceAtPurchase: number;
}

export interface Order {
  _id: string;
  status: "pending" | "paid" | "shipped" | "completed" | "cancelled";
  paymentStatus: "created" | "failed" | "captured";
  total: number;
  currency: string;
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  razorpaySignature?: string;
  user: User;
  items: OrderItem[];
  createdAt: string;
  updatedAt: string;
}
