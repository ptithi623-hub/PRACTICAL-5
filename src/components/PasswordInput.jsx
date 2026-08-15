import { useState } from "react";

function PasswordInput() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="relative">
      <label
        htmlFor="password"
        className="mb-2 block text-sm font-medium text-gray-700"
      >
        Password
      </label>

      <input
        id="password"
        type={showPassword ? "text" : "password"}
        placeholder="Enter your password"
        className="w-full rounded-md border border-gray-300 px-4 py-2 pr-20
                   outline-none focus:border-blue-500 focus:ring-2
                   focus:ring-blue-200"
      />

      <button
        type="button"
        onClick={() => setShowPassword(!showPassword)}
        className="absolute right-2 top-9 rounded px-2 py-1 text-sm
                   font-medium text-blue-600 hover:bg-blue-50"
      >
        {showPassword ? "Hide" : "Show"}
      </button>
    </div>
  );
}

export default PasswordInput;