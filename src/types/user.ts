export interface Address {
  line1: string;
  line2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface User {
  _id: string;
  name: string;
  email: string;
  role: "customer" | "admin";
  addresses?: Address[];
  createdAt?: string;
  updatedAt?: string;
}
