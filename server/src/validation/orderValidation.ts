import { z } from "zod";
export const checkoutSchema = z.object({
    items: z.array(
        z.object({
            productId: z.string()
                .trim()
                .min(1, "Product ID is required"),

            quantity: z.number({
                error: "Quantity must be a number"
            })
                .int("Quantity must be a whole number")
                .positive("Quantity must be greater than zero")
        })
    )
        .min(1, "Your cart cannot be empty"),

    deliveryAddress: z.string()
        .trim()
        .min(10, "Delivery address is required")
        .max(250, "Delivery address cannot exceed 250 characters")
});
