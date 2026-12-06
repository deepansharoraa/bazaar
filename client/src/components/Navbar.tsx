
import { NavLink, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import { useAppSelector } from "../features/hooks";

export default function Navbar() {
    const { isAuthenticated, logout } = useAuth();
    const navigate = useNavigate();

    const cartItems = useAppSelector((state) => state.cart.items);
    const cartCount = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    const linkClass = ({ isActive }: { isActive: boolean }) =>
        `text-sm font-medium transition-colors duration-200 ${
            isActive
                ? "text-green-700"
                : "text-gray-600 hover:text-green-700"
        }`;

    return (
        <header className="sticky top-0 z-50 w-full border-b border-green-100 bg-white shadow-sm ">
            <div className="flex w-full flex-wrap items-center justify-between gap-4 px-6 py-4">

                {/* Brand */}
                <NavLink
                    to="/"
                    className="text-2xl font-extrabold tracking-tight text-green-800"
                >
                    Bazaar<span className="text-green-500">.</span>
                </NavLink>

                {/* Navigation Links */}
                <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">

                    <NavLink to="/" end className={linkClass}>
                        Home
                    </NavLink>

                    <NavLink to="/products" className={linkClass}>
                        Products
                    </NavLink>

                    {isAuthenticated && <NavLink to="/cart" className={linkClass}>
                        Cart
                        <span className="ml-1 rounded-full bg-green-100 px-2 py-0.5 text-xs font-semibold text-green-800">
                            {cartCount}
                        </span>
                    </NavLink>}

                    {isAuthenticated ? (
                        <>
                            <NavLink to="/profile" className={linkClass}>
                                Profile
                            </NavLink>

                            <button
                                onClick={handleLogout}
                                className="rounded-lg bg-green-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-green-800"
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <NavLink to="/login" className={linkClass}>
                                Login
                            </NavLink>

                            <NavLink
                                to="/register"
                                className="rounded-lg bg-green-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-green-800"
                            >
                                Register
                            </NavLink>
                        </>
                    )}

                </nav>
            </div>
        </header>
    );
}
