import express from "express";
import { createOrder, getUserOrders, getOrderById } from "../controllers/orderController";
import { authenticateUser } from "../middleware/authMiddleware";
import { validate } from "../middleware/validate";
import { checkoutSchema } from "../validation/orderValidation";

const router = express.Router();

router.post("/", authenticateUser, validate(checkoutSchema), createOrder);

router.get("/", authenticateUser, getUserOrders);
router.get("/:id", authenticateUser, getOrderById);

export default router;