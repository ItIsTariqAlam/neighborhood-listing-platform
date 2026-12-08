import { z } from "zod";

export const PropertySchema = z.object({
  property_id: z.string().min(1),
  address: z.string().min(5),
  price: z.number().nonnegative(),
  bedrooms: z.number().int().nonnegative(),
  bathrooms: z.number().nonnegative(),
  square_feet: z.number().int().positive(),
  zip_code: z.string().regex(/^\d{5}$/)
});