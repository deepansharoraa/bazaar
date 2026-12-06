
import { useAppSelector, useAppDispatch } from "../features/hooks";
import { updateQuantity, removeFromCart } from "../features/cart/cartSlice";
import { Link } from "react-router";

export default function Cart() {
    const items = useAppSelector((state) => state.cart.items);
    const dispatch = useAppDispatch();

    const totalAmount = items.reduce(
        (total, item) => total + item.product.price * item.quantity,
        0
    );

    if (items.length === 0) {
        return (
            <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
                <h2 className="mb-3 text-2xl font-bold text-gray-900">
                    Your cart is empty!
                </h2>
                <p className="mb-6 text-gray-500">
                    Looks like you haven't added anything yet.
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

    return (
        <div className="py-6">
            <h1 className="mb-8 text-3xl font-extrabold tracking-tight text-gray-900 pl-10">
                Shopping Cart
            </h1>

            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3 pl-10">
                <div className="space-y-5 lg:col-span-2">
                    {items.map((item) => (
                        <div
                            key={item.product.id}
                            className="flex flex-col gap-5 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:flex-row"
                        >
                            <img
                                src={item.product.image}
                                alt={item.product.name}
                                className="h-40 w-full rounded-xl bg-gray-50 object-cover sm:w-40"
                            />

                            <div className="flex flex-1 flex-col justify-between">
                                <div>
                                    <h2 className="mb-2 text-lg font-bold text-gray-900">
                                        {item.product.name}
                                    </h2>
                                    <p className="text-sm text-gray-500">
                                        Price: ₹{item.product.price.toLocaleString("en-IN")}
                                    </p>
                                </div>

                                <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                                    <div className="flex items-center gap-3">
                                        <button
                                            onClick={() => dispatch(updateQuantity({
                                                id: item.product.id,
                                                quantity: item.quantity - 1
                                            }))}
                                            className="h-9 w-9 rounded-lg border border-gray-300 font-bold text-gray-700 transition-colors hover:border-green-600 hover:text-green-700"
                                        >
                                            -
                                        </button>

                                        <span className="min-w-6 text-center font-semibold text-gray-900">
                                            {item.quantity}
                                        </span>

                                        <button
                                            onClick={() => dispatch(updateQuantity({
                                                id: item.product.id,
                                                quantity: item.quantity + 1
                                            }))}
                                            className="h-9 w-9 rounded-lg border border-gray-300 font-bold text-gray-700 transition-colors hover:border-green-600 hover:text-green-700"
                                        >
                                            +
                                        </button>
                                    </div>

                                    <p className="font-bold text-gray-900">
                                        Subtotal: ₹{(item.product.price * item.quantity).toLocaleString("en-IN")}
                                    </p>
                                </div>

                                <button
                                    onClick={() => dispatch(removeFromCart(item.product.id))}
                                    className="mt-4 self-start text-sm font-semibold text-red-600 transition-colors hover:text-red-800"
                                >
                                    Remove
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="rounded-2xl border border-gray-200 bg-green-50 p-6 lg:sticky lg:top-24 pr-10 mr-10">
                    <h2 className="mb-5 text-xl font-bold text-gray-900">
                        Order Summary
                    </h2>

                    <div className="mb-5 flex items-center justify-between border-b border-green-200 pb-5">
                        <span className="text-gray-600">Total Amount</span>
                        <span className="text-2xl font-extrabold text-green-800">
                            ₹{totalAmount.toLocaleString("en-IN")}
                        </span>
                    </div>

                    <Link
                        to="/checkout"
                        className="block w-full rounded-xl bg-green-700 px-5 py-3.5 text-center font-semibold text-white transition-colors hover:bg-green-800"
                    >
                        Proceed to Checkout
                    </Link>

                    <Link
                        to="/products"
                        className="mt-4 block text-center text-sm font-semibold text-green-800 transition-colors hover:text-green-600"
                    >
                        Continue Shopping
                    </Link>
                </div>
            </div>
        </div>
    );
}
