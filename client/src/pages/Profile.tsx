import { useAuth } from "../context/AuthContext";
export default function Profile() {
    const { user } = useAuth();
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
        </div>
    );
}
