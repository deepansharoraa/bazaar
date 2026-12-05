import { z } from "zod";

export const checkoutSchema = z.object({
    items : z.array(
        z.object({
            productId : z.string().min(1, "Product ID is required"),
            quantity : z.number().int().positive("Quantity must be a positive integer")
        })
    ).min(1, "Cart cannot be empty"),

    deliveryAddress : z.string().trim().min(1, "Delivery address is required")
})