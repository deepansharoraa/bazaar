import { useState } from "react";
import API_URL from "../services/api";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";
type FieldErrors = {
    fullName?: string;
    email?: string;
    password?: string;
    phoneNumber?: string;
    address?: string;
};

export default function Register() {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        password: "",
        phoneNumber: "",
        address: ""
    });

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        try {
            setMessage("");
            setError("");
            setFieldErrors({});
            setLoading(true);

            const response = await fetch(`${API_URL}/auth/register`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (!response.ok) {
                if (Array.isArray(data.errors)) {
                    const errors: FieldErrors = {};

                    data.errors.forEach(
                        (item: { field: string; message: string }) => {
                            if (item.field in formData) {
                                errors[item.field as keyof FieldErrors] =
                                    item.message;
                            }
                        }
                    );

                    setFieldErrors(errors);
                    setError(data.message || "Please correct the highlighted fields.");
                } else {
                    setError(data.message || "Registration Failed!");
                }

                return;
            }

            // automatically logging in the newly registered user
            const loginResponse = await fetch(`${API_URL}/auth/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: formData.email,
                    password: formData.password
                })
            });

            const loginData = await loginResponse.json();

            if (!loginResponse.ok) {
                throw new Error(
                    loginData.message ||
                    "Account created, but automatic login failed. Please log in."
                );
            }

            // storing authentication details
            login(loginData.token, loginData.user);

            
            navigate("/products");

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

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));

        setFieldErrors((prev) => ({
            ...prev,
            [name]: undefined
        }));

        setError("");
    };

    const inputClass =
        "w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100";

    const errorClass = "mt-1.5 text-xs font-medium text-red-600";

    return (
        <div className="flex items-center justify-center py-10">
            <div className="w-full max-w-lg rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">

                <div className="mb-8 text-center">
                    <h1 className="mb-2 text-3xl font-extrabold tracking-tight text-gray-900">
                        Create an Account
                    </h1>
                    <p className="text-sm text-gray-500">
                        Join Bazaar and start shopping.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">

                    <div>
                        <label htmlFor="fullName" className="mb-2 block text-sm font-semibold text-gray-700">
                            Full Name
                        </label>
                        <input
                            id="fullName"
                            type="text"
                            name="fullName"
                            placeholder="Enter your name"
                            value={formData.fullName}
                            onChange={handleChange}
                            required
                            className={inputClass}
                        />
                        {fieldErrors.fullName && (
                            <p className={errorClass}>{fieldErrors.fullName}</p>
                        )}
                    </div>

                    <div>
                        <label htmlFor="email" className="mb-2 block text-sm font-semibold text-gray-700">
                            Email Address
                        </label>
                        <input
                            id="email"
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className={inputClass}
                        />
                        {fieldErrors.email && (
                            <p className={errorClass}>{fieldErrors.email}</p>
                        )}
                    </div>

                    <div>
                        <label htmlFor="password" className="mb-2 block text-sm font-semibold text-gray-700">
                            Password
                        </label>
                        <input
                            id="password"
                            type="password"
                            name="password"
                            placeholder="Enter your password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                            minLength={8}
                            className={inputClass}
                        />
                        <p className="mt-1.5 text-xs text-gray-400">
                            Password must contain at least 8 characters.
                        </p>
                        {fieldErrors.password && (
                            <p className={errorClass}>{fieldErrors.password}</p>
                        )}
                    </div>

                    <div>
                        <label htmlFor="phoneNumber" className="mb-2 block text-sm font-semibold text-gray-700">
                            Phone Number
                        </label>
                        <input
                            id="phoneNumber"
                            type="tel"
                            name="phoneNumber"
                            placeholder="e.g. +91 981192914"
                            value={formData.phoneNumber}
                            onChange={handleChange}
                            required
                            className={inputClass}
                        />
                        {fieldErrors.phoneNumber && (
                            <p className={errorClass}>{fieldErrors.phoneNumber}</p>
                        )}
                    </div>

                    <div>
                        <label htmlFor="address" className="mb-2 block text-sm font-semibold text-gray-700">
                            Address
                        </label>
                        <input
                            id="address"
                            type="text"
                            name="address"
                            placeholder="Enter your address"
                            value={formData.address}
                            onChange={handleChange}
                            required
                            className={inputClass}
                        />
                        {fieldErrors.address && (
                            <p className={errorClass}>{fieldErrors.address}</p>
                        )}
                    </div>

                    {message && (
                        <p className="rounded-lg bg-green-50 p-3 text-sm font-medium text-green-700">
                            {message}
                        </p>
                    )}

                    {error && (
                        <p className="rounded-lg bg-red-50 p-3 text-sm font-medium text-red-600">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-xl bg-green-700 px-6 py-3.5 font-semibold text-white shadow-sm transition-colors hover:bg-green-800 disabled:cursor-not-allowed disabled:bg-gray-400"
                    >
                        {loading ? "Registering..." : "Create Account"}
                    </button>

                </form>

                <p className="mt-6 text-center text-sm text-gray-500">
                    Already have an account?{" "}
                    <Link
                        to="/login"
                        className="font-semibold text-green-700 hover:text-green-800"
                    >
                        Login
                    </Link>
                </p>

            </div>
        </div>
    );
}
