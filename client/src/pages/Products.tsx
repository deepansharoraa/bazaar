
import { useState, useEffect } from "react";
import { type Product } from "../types/product";
import API_URL from "../services/api";
import ProductCard from "../components/ProductCard";

export default function Products() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [debouncedSearch, setDebouncedSearch] = useState("");

    const [category, setCategory] = useState("");
    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");
    const [sortBy, setSortBy] = useState("default");

    // Debouncing search by 300ms
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(search);
        }, 300);

        return () => clearTimeout(timer);
    }, [search]);

    // Fetching products whenever filters change
    useEffect(() => {
        const fetchProducts = async () => {
            if (minPrice && maxPrice && Number(minPrice) > Number(maxPrice)) {
                setError("Minimum price cannot exceed maximum price!");
                setLoading(false);
                return;
            }

            try {
                setError("");
                setLoading(true);

                const params = new URLSearchParams();

                if (debouncedSearch) params.append("search", debouncedSearch);
                if (category) params.append("category", category);
                if (minPrice) params.append("minPrice", minPrice);
                if (maxPrice) params.append("maxPrice", maxPrice);

                const response = await fetch(
                    `${API_URL}/products?${params.toString()}`
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch products!");
                }

                const data: Product[] = await response.json();
                setProducts(data);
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
    }, [debouncedSearch, category, minPrice, maxPrice]);


    const sortedProducts = [...products].sort((a,b) => {
        switch(sortBy){
            case "price-asc":
                return a.price - b.price;
            case "price-desc":
                return b.price - a.price;
            case "rating-desc":
                return b.rating-a.rating;
            default:
                return 0;
        }
    })

    const inputClass =
        "w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100";

    return (
        <div className="py-6">

            {/* Page Heading */}
            <div className="mb-8">
                <p className="mb-2 text-sm font-bold uppercase tracking-widest text-green-700 pl-5">
                    Our Collection
                </p>

                <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl pl-5">
                    Explore Our Products
                </h1>

                <p className="mt-2 text-gray-500 pl-5">
                    Find the perfect products for your everyday needs.
                </p>
            </div>

            {/* Filters */}
            <div className="mb-10 grid grid-cols-1 gap-4 rounded-2xl border border-green-100 bg-green-50 p-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">

                <input
                    type="text"
                    placeholder="Search products..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className={inputClass}
                />

                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className={inputClass}
                >
                    <option value="">All Categories</option>
                    <option value="Clothing">Clothing</option>
                    <option value="Footwear">Footwear</option>
                    <option value="Accessories">Accessories</option>
                    <option value="Bags">Bags</option>
                    <option value="Home & Kitchen">Home & Kitchen</option>
                    <option value="Electronics">Electronics</option>
                </select>

                <input
                    type="number"
                    min="0"
                    placeholder="Minimum Price"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                    className={inputClass}
                />

                <input
                    type="number"
                    min="0"
                    placeholder="Maximum Price"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    className={inputClass}
                />

                <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className={inputClass}
                >
                    <option value="default">Sort By : Default</option>
                    <option value="price-asc">Price : Low to High</option>
                    <option value="price-desc">Price : High to Low</option>
                    <option value="rating-desc">Rating : High to Low</option>
                </select>


            </div>

            {/* Products Heading */}
            <div className="mb-5 flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900 pl-10">
                    All Products
                </h2>

                {!loading && !error && (
                    <span className="text-sm text-gray-500 mr-8">
                        {products.length} products
                    </span>
                )}
            </div>

            {/* Products */}
            {loading ? (
                <p className="py-16 text-center font-medium text-green-700">
                    Loading products...
                </p>
            ) : error ? (
                <p className="rounded-lg bg-red-50 p-4 text-center text-red-600">
                    {error}
                </p>
            ) : products.length === 0 ? (
                <p className="rounded-xl bg-gray-50 py-16 text-center text-gray-500">
                    No products found. Try changing your filters.
                </p>
            ) : (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 pl-5">
                    {sortedProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            )}
        </div>
    );
}
