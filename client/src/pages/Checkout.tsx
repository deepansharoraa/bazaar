import { useState } from "react";
import { useAppDispatch, useAppSelector } from "../features/hooks";
import { useAuth } from "../context/AuthContext";
import API_URL from "../services/api";
import { clearCart } from "../features/cart/cartSlice";
import { type Order } from "../types/order";
import { Link } from "react-router";
import { useNavigate } from "react-router";
export default function Checkout() {
    const navigate = useNavigate();
    const items = useAppSelector((state) => state.cart.items);
    const dispatch = useAppDispatch();
    const { user, token } = useAuth();
    const [houseStreet, setHouseStreet] = useState(user?.address || "");
    const [cityState, setCityState] = useState("");
    const [pincode, setPincode] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [order, setOrder] = useState<Order | null>(null);
    const totalAmount = items.reduce(
        (total, item) => total + item.product.price * item.quantity,
        0
    );
    
    if (order) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center px-4 py-10">
                <div className="w-full max-w-xl rounded-2xl border border-green-200 bg-white p-8 text-center shadow-sm">

                    <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl text-green-700">
                        ✓
                    </div>

                    <h2 className="mb-3 text-2xl font-extrabold text-green-800">
                        Order Placed Successfully!
                    </h2>

                    <p className="mb-6 text-gray-500">
                        Thank you for shopping with Bazaar.
                    </p>

                    <div className="space-y-3 rounded-xl bg-green-50 p-5 text-left">
                        <p className="text-sm text-gray-600">
                            Order ID: <span className="font-semibold text-gray-900">{order.id}</span>
                        </p>

                        <p className="text-sm text-gray-600">
                            Total: <span className="font-bold text-green-800">
                                ₹{order.totalAmount.toLocaleString("en-IN")}
                            </span>
                        </p>

                        <p className="text-sm text-gray-600">
                            Delivery Address: <span className="font-semibold text-gray-900">
                                {order.deliveryAddress}
                            </span>
                        </p>

                        <p className="text-sm text-gray-600">
                            Status: <span className="font-semibold text-green-700">
                                {order.status}
                            </span>
                        </p>
                    </div>

                    <button
                        onClick={() => navigate("/products")}
                        className="mt-7 w-full rounded-xl bg-green-700 px-6 py-3 font-semibold text-white transition hover:bg-green-800 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
                    >
                        Continue Shopping →
                    </button>

                    <button
                        onClick={() => navigate("/profile")}
                        className="mt-3 w-full rounded-xl border border-green-200 px-6 py-3 font-semibold text-green-800 transition hover:bg-green-50"
                    >
                        View My Orders
                    </button>

                </div>
            </div>
        );
    }

    if (items.length === 0) {
        return (
            <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
                <h2 className="mb-3 text-2xl font-bold text-gray-900">
                    Your cart is empty!
                </h2>
                <p className="mb-6 text-gray-500">
                    Add some products before proceeding to checkout.
                </p>
                <Link
                    to="/products"
                    className="rounded-lg bg-green-700 px-6 py-3 font-semibold text-white transition-colors hover:bg-green-800"
                >
                    Explore Products
                </Link>
            </div>
        );
    }
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        try {
            const response = await fetch(`${API_URL}/orders`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    items: items.map((item) => ({
                        productId: item.product.id,
                        quantity: item.quantity
                    })),
                    deliveryAddress : `${houseStreet.trim()}, ${cityState.trim()} - ${pincode}`
                })
            });
            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.message || "Order placement failed!");
            }
            setOrder(data.order);
            dispatch(clearCart());
        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : "Something went wrong!"
            );
        } finally {
            setLoading(false);
        }
    };
    return (
        <div className="py-6">
            <h1 className="mb-8 text-3xl font-extrabold tracking-tight text-gray-900 pl-10">
                Checkout
            </h1>
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">
                <form
                    onSubmit={handleSubmit}
                    className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm lg:col-span-2"
                >
                    <h2 className="mb-6 text-xl font-bold text-gray-900">
                        Delivery Information
                    </h2>
                    <div className="space-y-5">
                        <div>
                            <label
                                htmlFor="houseStreet"
                                className="mb-2 block text-sm font-semibold text-gray-700"
                            >
                                House / Flat No. & Street Address
                            </label>
                            <input
                                id="houseStreet"
                                type="text"
                                value={houseStreet}
                                onChange={(e) => setHouseStreet(e.target.value)}
                                required
                                maxLength={150}
                                placeholder="e.g. Flat 204, 12 Park Street"
                                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="cityState"
                                className="mb-2 block text-sm font-semibold text-gray-700"
                            >
                                City & State
                            </label>
                            <input
                                id="cityState"
                                type="text"
                                value={cityState}
                                onChange={(e) => setCityState(e.target.value)}
                                required
                                maxLength={80}
                                placeholder="e.g. New Delhi, Delhi"
                                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="pincode"
                                className="mb-2 block text-sm font-semibold text-gray-700"
                            >
                                PIN Code
                            </label>
                            <input
                                id="pincode"
                                type="text"
                                inputMode="numeric"
                                value={pincode}
                                onChange={(e) =>
                                    setPincode(e.target.value.replace(/\D/g, "").slice(0, 6))
                                }
                                required
                                pattern="[0-9]{6}"
                                title="Please enter a valid 6-digit PIN code"
                                placeholder="e.g. 110001"
                                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
                            />
                        </div>
                    </div>
                    {error && (
                        <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm font-medium text-red-600">
                            {error}
                        </p>
                    )}
                    <button
                        type="submit"
                        disabled={loading}
                        className="mt-6 w-full rounded-xl bg-green-700 px-6 py-3.5 font-semibold text-white shadow-sm transition-colors hover:bg-green-800 disabled:cursor-not-allowed disabled:bg-gray-400 sm:w-auto"
                    >
                        {loading ? "Placing Order..." : "Place Order"}
                    </button>
                </form>
                <div className="rounded-2xl border border-gray-200 bg-green-50 p-6 lg:sticky lg:top-24 mr-10">
                    <h2 className="mb-5 text-xl font-bold text-gray-900">
                        Order Summary
                    </h2>
                    <div className="mb-5 space-y-3">
                        {items.map((item) => (
                            <div
                                key={item.product.id}
                                className="flex justify-between gap-4 text-sm"
                            >
                                <span className="text-gray-600">
                                    {item.product.name} × {item.quantity}
                                </span>
                                <span className="shrink-0 font-semibold text-gray-800">
                                    ₹{(item.product.price * item.quantity).toLocaleString("en-IN")}
                                </span>
                            </div>
                        ))}
                    </div>
                    <div className="flex items-center justify-between border-t border-green-200 pt-5">
                        <span className="font-semibold text-gray-700">
                            Total Amount
                        </span>
                        <span className="text-2xl font-extrabold text-green-800">
                            ₹{totalAmount.toLocaleString("en-IN")}
                        </span>
                    </div>
                    
                </div>
            </div>
        </div>
    );
}
