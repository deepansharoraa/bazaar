
import { Request, Response } from "express";
import path from "node:path";
import { readFile, writeFile } from "node:fs/promises";
import { Order, OrderItem } from "../types/order";
import { Product } from "../types/product";


type CartItem = Pick<OrderItem, "productId" | "quantity">;


export const createOrder = async (req: Request, res: Response) => {
    try {
        const ordersFilePath = path.join(__dirname, "../data/orders.json");
        const productsFilePath = path.join(__dirname, "../data/products.json");

        const ordersData = await readFile(ordersFilePath, "utf-8");
        const orders: Order[] = JSON.parse(ordersData);

        const productsData = await readFile(productsFilePath, "utf-8");
        const products: Product[] = JSON.parse(productsData);

        const { items, deliveryAddress } = req.body;

        const userId = req.userId;

        if (!Array.isArray(items) || items.length === 0) {
            return res.status(400).json({
                message: "Your cart is empty. Please add products before checkout."
            });
        }

        if (new Set(items.map((item: CartItem) => item.productId)).size !== items.length) {
            return res.status(400).json({
                message: "Your cart contains duplicate products. Please review your cart."
            });
        }

        let totalAmount = 0;

        for (const item of items as CartItem[]) {
            const product = products.find(
                p => p.id === item.productId
            );

            if (!product) {
                return res.status(404).json({
                    message: `A product in your cart (ID: ${item.productId}) is no longer available. Please remove it and try again.`
                });
            }

            if (item.quantity > product.stock) {
                return res.status(400).json({
                    message: `Only ${product.stock} units of "${product.name}" are currently available. Please update your cart quantity.`
                });
            }

            totalAmount += product.price * item.quantity;
        }

        const orderItems = (items as CartItem[]).map(item => {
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

        const orderObject: Order = {
            id: Date.now().toString(),
            userId: userId!,
            items: orderItems,
            totalAmount,
            deliveryAddress: deliveryAddress.trim(),
            status: "Placed",
            createdAt: new Date().toISOString()
        };

        // Update stock after all validations pass
        for (const item of items as CartItem[]) {
            const product = products.find(
                p => p.id === item.productId
            )!;

            product.stock -= item.quantity;
        }

        // Save the updated order and product data
        await writeFile(
            ordersFilePath,
            JSON.stringify([...orders, orderObject], null, 2),
            "utf-8"
        );

        await writeFile(
            productsFilePath,
            JSON.stringify(products, null, 2),
            "utf-8"
        );

        return res.status(201).json({
            message: "Your order has been placed successfully!",
            order: orderObject
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "We couldn't process your order right now. Please try again later."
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