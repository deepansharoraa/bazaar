export interface Order {
    id: string;
    items: {
        productId: string;
        productName: string;
        price: number;
        quantity: number;
    }[];
    totalAmount: number;
    deliveryAddress: string;
    status: string;
    createdAt: string;
}