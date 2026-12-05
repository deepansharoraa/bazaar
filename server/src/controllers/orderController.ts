
import { Request, Response } from "express";
import path from "node:path";
import { readFile, writeFile } from "node:fs/promises";
import { Order, OrderItem } from "../types/order";
import { Product } from "../types/product";


type CartItem = Pick<OrderItem, "productId" | "quantity">;

export const createOrder = async (req: Request, res: Response) => {
    try {
        const ordersFilePath = path.join(__dirname, "../data/orders.json");
        const data = await readFile(ordersFilePath, "utf-8");
        const orders: Order[] = JSON.parse(data);

        const productsFilePath = path.join(__dirname, "../data/products.json");
        const productsData = await readFile(productsFilePath, "utf-8");
        const products: Product[] = JSON.parse(productsData);

        const { items, deliveryAddress } = req.body;

        if (typeof deliveryAddress !== "string" || !deliveryAddress.trim()) {
            return res.status(400).json({
                message: "Delivery address is required!"
            });
        }

        const userId = req.userId;

        if (!Array.isArray(items) || items.length === 0) {
            return res.status(400).json({
                message: "Cart is empty or invalid"
            });
        }

        const cartItems = items as CartItem[];

        // prevent duplicate product IDs
        const productIds = cartItems.map(item => item.productId);

        if (new Set(productIds).size !== productIds.length) {
            return res.status(400).json({
                message: "Duplicate products are not allowed"
            });
        }

        let totalAmount = 0;

        // validating products, quantities and stock
        for (const item of cartItems) {
            const product = products.find(
                p => p.id === item.productId
            );

            if (!product) {
                return res.status(404).json({
                    message: "Product not found!"
                });
            }

            if (!Number.isInteger(item.quantity) || item.quantity <= 0) {
                return res.status(400).json({
                    message: "Invalid product quantity"
                });
            }

            if (item.quantity > product.stock) {
                return res.status(400).json({
                    message: "Product stock is less than desired quantity"
                });
            }

            totalAmount += product.price * item.quantity;
        }

        // preparing order items using backend product data
        const orderItems = cartItems.map(item => {
            const product = products.find(
                p => p.id === item.productId
            )!;

            return {
                productId: product.id,
                productName: product.name,
                price: product.price,
                quantity: item.quantity
            };
        });

        // creating the order
        const orderObject: Order = {
            id: Date.now().toString(),
            userId: userId!,
            items: orderItems,
            totalAmount,
            deliveryAddress: deliveryAddress.trim(),
            status: "Placed",
            createdAt: new Date().toISOString()
        };

        // deducting the stock after successful validation
        for (const item of cartItems) {
            const product = products.find(
                p => p.id === item.productId
            )!;

            product.stock -= item.quantity;
        }

        // adding the order to orders array
        orders.push(orderObject);

        // savind the updated product stock
        await writeFile(
            productsFilePath,
            JSON.stringify(products, null, 2),
            "utf-8"
        );

        // saving the new order
        await writeFile(
            ordersFilePath,
            JSON.stringify(orders, null, 2),
            "utf-8"
        );

        return res.status(201).json({
            message: "Order placed successfully!",
            order: orderObject
        });
    }
    catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Internal Server Error!"
        });
    }
};


export const getUserOrders = async (req : Request, res : Response) => {
    try{
        const orderFilePath = path.join(__dirname, "../data/orders.json");
        const data = await readFile(orderFilePath, "utf-8");
        const orders : Order[] = JSON.parse(data);

        const userId = req.userId;
        const userOrders = orders.filter(
            order => order.userId === userId
        )
        return res.status(200).json({
            orders : userOrders
        })
    }
    catch(error){
        console.log(error);
        return res.status(500).json({
            message : "Internal Server Error!"
        })
    }
}


export const getOrderById = async (req : Request, res : Response) => {
    try{
        const orderFilePath = path.join(__dirname, "../data/orders.json");
        const data = await readFile(orderFilePath, "utf-8");
        const orders : Order[] = JSON.parse(data);

        const orderId = req.params.id;
        const userId = req.userId;
        
        const matchedOrder = orders.find(
            order => order.id === orderId && order.userId === userId
        )
        if(!matchedOrder){
            return res.status(404).json({
                message : "Order not found!"
            })
        }
        return res.status(200).json({
            order : matchedOrder
        })

    }
    catch(error){
        console.log(error);
        return res.status(500).json({
            message : "Internal Server Error!"
        })
    }
}