
export interface OrderItem {
    productId: string;
    productName: string;
    price: number;
    quantity: number;
}

export interface Order {
    id: string;
    userId: string;
    items: OrderItem[];
    totalAmount: number;
    deliveryAddress: string;
    status: "Placed" | "Shipped" | "Delivered" | "Cancelled";
    createdAt: string;
}
