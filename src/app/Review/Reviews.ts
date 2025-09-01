export interface Review {
  id?: number; // optional because DB will auto-generate
  comment: string;
  rating: number;
  productId: number;
  userId: number;
  createdAt?: Date;
}