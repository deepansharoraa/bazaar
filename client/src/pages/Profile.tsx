import { useAuth } from "../context/AuthContext";
import {useState, useEffect} from "react";
import API_URL from "../services/api";

interface OrderItem {
    productId: string;
    productName: string;
    price: number;
    quantity: number;
}

interface Order {
    id: string;
    userId: string;
    items: OrderItem[];
    totalAmount: number;
    deliveryAddress: string;
    status: string;
    createdAt: string;
}






export default function Profile() {
    const { user } = useAuth();
    const [orders, setOrders] = useState<Order[]>([]);
    const [ordersLoading, setOrdersLoading] = useState(true);
    const [ordersError, setOrdersError] = useState("");

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await fetch(`${API_URL}/orders`, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                if (!response.ok) {
                    throw new Error("Failed to fetch order history!");
                }

                const data: { orders: Order[] } = await response.json();

                setOrders(data.orders);
                console.log("Order History: ", data.orders);
            } catch (error) {
                setOrdersError(
                    error instanceof Error
                        ? error.message
                        : "Something went wrong!"
                );
            } finally {
                setOrdersLoading(false);
            }
        };

        fetchOrders();
    }, []);
    if (!user) {
        return (
            <p className="py-20 text-center font-medium text-green-700">
                Loading profile...
            </p>
        );
    }
    return (
        <div className="py-8">
            <div className="mx-auto max-w-2xl">
                <div className="mb-8">
                    <p className="mb-2 text-sm font-bold uppercase tracking-wider text-green-700">
                        Account
                    </p>
                    <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">
                        My Profile
                    </h1>
                    <p className="mt-2 text-gray-500">
                        View your personal information.
                    </p>
                </div>
                <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
                    <div className="flex items-center gap-4 bg-green-50 p-6">
                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-700 text-2xl font-bold text-white">
                            {user.fullName.charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-gray-900">
                                {user.fullName}
                            </h2>
                            <p className="text-sm text-gray-500">
                                Bazaar Customer
                            </p>
                        </div>
                    </div>
                    <div className="divide-y divide-gray-100 px-6">
                        <div className="py-5">
                            <p className="mb-1 text-xs font-bold uppercase tracking-wider text-gray-400">
                                Full Name
                            </p>
                            <p className="font-semibold text-gray-800">
                                {user.fullName}
                            </p>
                        </div>
                        <div className="py-5">
                            <p className="mb-1 text-xs font-bold uppercase tracking-wider text-gray-400">
                                Email Address
                            </p>
                            <p className="font-semibold text-gray-800">
                                {user.email}
                            </p>
                        </div>
                        <div className="py-5">
                            <p className="mb-1 text-xs font-bold uppercase tracking-wider text-gray-400">
                                Phone Number
                            </p>
                            <p className="font-semibold text-gray-800">
                                {user.phoneNumber}
                            </p>
                        </div>
                        <div className="py-5">
                            <p className="mb-1 text-xs font-bold uppercase tracking-wider text-gray-400">
                                Delivery Address
                            </p>
                            <p className="font-semibold leading-relaxed text-gray-800">
                                {user.address}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            {/* {Order History} */}
            
            <div className="mt-12 px-10">
                <div className="mb-6">
                    <p className="mb-2 text-sm font-bold uppercase tracking-wider text-green-700">
                        Your Purchases
                    </p>

                    <h2 className="text-2xl font-extrabold text-gray-900">
                        Order History
                    </h2>

                    <p className="mt-2 text-gray-500">
                        View your previous orders and their details.
                    </p>
                </div>

                {ordersLoading ? (
                    <p className="py-10 text-center font-medium text-green-700">
                        Loading order history...
                    </p>
                ) : ordersError ? (
                    <p className="rounded-lg bg-red-50 p-4 text-center text-red-600">
                        {ordersError}
                    </p>
                ) : orders.length === 0 ? (
                    <div className="rounded-2xl border border-gray-200 bg-gray-50 px-6 py-12 text-center">
                        <h3 className="text-lg font-bold text-gray-800">
                            No orders yet
                        </h3>

                        <p className="mt-2 text-sm text-gray-500">
                            Your orders will appear here once you make a purchase.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {orders.map((order) => (
                            <div
                                key={order.id}
                                className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
                            >
                                {/* Order Header */}
                                <div className="flex flex-col gap-3 bg-green-50 p-5 sm:flex-row sm:items-center sm:justify-between">
                                    <div>
                                        <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                                            Order ID
                                        </p>

                                        <p className="mt-1 font-bold text-gray-900">
                                            #{order.id}
                                        </p>

                                        <p className="mt-1 text-sm text-gray-500">
                                            {new Date(order.createdAt).toLocaleDateString(
                                                "en-IN",
                                                {
                                                    day: "numeric",
                                                    month: "long",
                                                    year: "numeric"
                                                }
                                            )}
                                        </p>
                                    </div>

                                    <span className="w-fit rounded-full bg-green-100 px-4 py-1.5 text-sm font-semibold text-green-700">
                                        {order.status}
                                    </span>
                                </div>

                                {/* Ordered Products */}
                                <div className="divide-y divide-gray-100 px-5">
                                    {order.items.map((item) => (
                                        <div
                                            key={item.productId}
                                            className="flex items-center justify-between gap-4 py-4"
                                        >
                                            <div>
                                                <p className="font-semibold text-gray-800">
                                                    {item.productName}
                                                </p>

                                                <p className="mt-1 text-sm text-gray-500">
                                                    ₹{item.price.toLocaleString("en-IN")} × {item.quantity}
                                                </p>
                                            </div>

                                            <p className="shrink-0 font-semibold text-gray-900">
                                                ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                                            </p>
                                        </div>
                                    ))}
                                </div>

                                {/* Order Footer */}
                                <div className="space-y-3 border-t border-gray-100 bg-gray-50 p-5">
                                    <div>
                                        <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                                            Delivery Address
                                        </p>

                                        <p className="mt-1 text-sm text-gray-700">
                                            {order.deliveryAddress}
                                        </p>
                                    </div>

                                    <div className="flex items-center justify-between border-t border-gray-200 pt-3">
                                        <p className="font-bold text-gray-800">
                                            Total Amount
                                        </p>

                                        <p className="text-lg font-extrabold text-green-700">
                                            ₹{order.totalAmount.toLocaleString("en-IN")}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
