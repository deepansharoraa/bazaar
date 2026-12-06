import express from "express";
import cors from "cors";
import productRoutes from "./routes/productRoutes";
import authRoutes from "./routes/authRoutes";
import orderRoutes from "./routes/orderRoutes";

const app = express();

const allowedOrigins = [
    "http://localhost:5173",
    process.env.CLIENT_URL
].filter((origin): origin is string => Boolean(origin));

app.use(cors({
    origin: allowedOrigins
}));

app.use(express.json());

app.get("/api/health", (req, res) => {
    res.status(200).json({
        message: "Bazaar API is running!"
    });
});

app.use("/api/products", productRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/orders", orderRoutes);

export default app;