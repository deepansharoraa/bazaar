import { Link } from "react-router";
export default function Home() {
    return (
        <div className="flex min-h-[65vh] items-center">
            <section className="w-full rounded-3xl bg-green-50 px-8 py-16 sm:px-14 sm:py-24">
                <div className="max-w-2xl">
                    <p className="mb-5 text-sm font-bold uppercase tracking-[0.2em] text-green-700">
                        Welcome to Bazaar
                    </p>
                    <h1 className="mb-6 text-4xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
                        Shopping made
                        <span className="text-green-700"> simple.</span>
                    </h1>
                    <p className="mb-9 max-w-xl text-base leading-relaxed text-gray-600 sm:text-lg">
                        Discover products you'll love, explore different
                        categories, and enjoy a seamless shopping experience.
                    </p>
                    <Link
                        to="/products"
                        className="inline-block rounded-xl bg-green-700 px-8 py-3.5 font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:bg-green-800 hover:shadow-md"
                    >
                        Shop Now →
                    </Link>
                </div>
            </section>
        </div>
    );
}
