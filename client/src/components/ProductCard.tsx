import { type Product } from "../types/product";
import { Link } from "react-router";
interface Props {
    product: Product;
}
export default function ProductCard({ product }: Props) {
    return (
        <div className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg mx-5">
            {/* Product Image */}
            <div className="h-56 overflow-hidden bg-gray-50">
                <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
            </div>
            {/* Product Information */}
            <div className="p-5">
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-green-700">
                    {product.category}
                </p>
                <h3 className="mb-3 text-lg font-bold text-gray-900 transition-colors group-hover:text-green-800">
                    {product.name}
                </h3>
                <div className="mb-5 flex items-center justify-between">
                    <p className="text-xl font-extrabold text-gray-900">
                        ₹{product.price.toLocaleString("en-IN")}
                    </p>
                    <p className="rounded-md bg-green-50 px-2.5 py-1 text-sm font-semibold text-green-800">
                        ★ {product.rating}/5
                    </p>
                </div>
                <Link
                    to={`/products/${product.id}`}
                    className="block w-full rounded-lg bg-green-700 px-4 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-green-800"
                >
                    View Details
                </Link>
            </div>
        </div>
    );
}
