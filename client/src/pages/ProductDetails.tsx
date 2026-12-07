import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { type Product } from "../types/product";
import API_URL from "../services/api";
import { useAppDispatch, useAppSelector } from "../features/hooks";
import { addToCart } from "../features/cart/cartSlice";
import { useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";

export default function ProductDetails() {
    const { id } = useParams();
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const dispatch = useAppDispatch();
    const cartItems = useAppSelector((state) => state.cart.items);
    const cartQuantity = cartItems.find(
        (item) => item.product.id === product?.id
    )?.quantity ?? 0;
    const remainingStock = product ? product.stock-cartQuantity : 0;
    const { isAuthenticated } = useAuth();
    const navigate = useNavigate();
    const handleAddToCart = () => {
        if(!isAuthenticated){
            navigate("/login");
            return;
        }
        if(product){
            dispatch(addToCart(product));
        }
    }

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                if (!id) {
                    throw new Error("Invalid Product ID!");
                }

                const response = await fetch(`${API_URL}/products/${id}`);

                if (!response.ok) {
                    throw new Error("Failed to fetch product!");
                }

                const data: Product = await response.json();
                setProduct(data);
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

        fetchProducts();
    }, [id]);

    if (loading) {
        return (
            <p className="py-20 text-center font-medium text-green-700">
                Loading product...
            </p>
        );
    }

    if (error) {
        return (
            <p className="rounded-lg bg-red-50 p-4 text-center text-red-600">
                {error}
            </p>
        );
    }

    return (
        <div className="py-6">

            <h1 className="mb-8 text-3xl font-extrabold tracking-tight text-gray-900 pl-10">
                Product Details
            </h1>

            {product && (
                <div className="grid grid-cols-1 gap-10 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm md:grid-cols-2 md:p-8">

                    {/* Product Image */}
                    <div className="overflow-hidden rounded-xl bg-gray-50">
                        <img
                            src={product.image}
                            alt={product.name}
                            className="h-full max-h-[450px] min-h-[280px] w-full object-cover"
                        />
                    </div>

                    {/* Product Information */}
                    <div className="flex flex-col items-start justify-center">

                        <p className="mb-3 rounded-full bg-green-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-green-800">
                            {product.category}
                        </p>

                        <h2 className="mb-4 text-3xl font-bold text-gray-900">
                            {product.name}
                        </h2>

                        <p className="mb-6 leading-relaxed text-gray-600">
                            {product.description}
                        </p>

                        <p className="mb-4 text-3xl font-extrabold text-green-800">
                            ₹{product.price.toLocaleString("en-IN")}
                        </p>

                        <div className="mb-3 flex items-center gap-2">
                            <span className="text-yellow-500">★</span>
                            <span className="font-semibold text-gray-700">
                                {product.rating}/5 Rating
                            </span>
                        </div>

                        <p className={`mb-7 text-sm font-semibold ${
                            remainingStock > 0
                                ? "text-green-700"
                                : "text-red-600"
                        }`}>
                            {remainingStock > 0
                                ? `${remainingStock} units available`
                                : "Out of Stock"}
                        </p>

                        <button
                            onClick={handleAddToCart}
                            disabled={remainingStock <= 0}
                            className="w-full rounded-xl bg-green-700 px-6 py-3.5 font-semibold text-white shadow-sm transition-colors hover:bg-green-800 disabled:cursor-not-allowed disabled:bg-gray-400 sm:w-auto"
                        >
                            {remainingStock <= 0
                                ? "Out of Stock"
                                : "Add to Cart"}
                        </button>

                        {cartQuantity > 0 && (
                            <button
                                onClick={() => navigate("/cart")}
                                className="w-full rounded-xl bg-green-700 px-6 py-3.5 font-semibold text-white shadow-sm transition-colors hover:bg-green-800 disabled:cursor-not-allowed disabled:bg-gray-400 sm:w-auto mt-10"
                            > 
                                Proceed to Cart
                            </button>
                        )}

                    </div>
                </div>
            )}
        </div>
    );
}
