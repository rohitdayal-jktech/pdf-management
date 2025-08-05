import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import useAuthStore from "../store/authStore";
import toast from "react-hot-toast";
import { InputField } from "../components/ui/InputField";
import { Button } from "../components/ui/Button";

import MailOutlineOutlinedIcon from "@mui/icons-material/MailOutlineOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";


const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuthStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await login(email, password);
      toast.success("Login successful!");
      navigate("/dashboard");
    } catch (error) {
      toast.error(
        error.response?.data?.detail ||
          "Login failed. Please check your credentials."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center dark:bg-gray-900 p-4">
      <div className="w-full max-w-3xl mx-auto bg-white dark:bg-card-dark rounded-xl shadow-2xl overflow-hidden md:grid md:grid-cols-10">
        {/* Left Column: Banner */}
        <div className="hidden md:flex flex-col justify-center items-center bg-blue-600 p-12 text-white md:col-span-4">
          <h1 className="text-3xl font-bold mb-4 text-center">Welcome Back!</h1>
          <p className="text-center text-blue-100">
            Please log in to access your account!
          </p>
        </div>

        {/* Right Column: Form */}
        <div className="p-8 md:p-12 md:col-span-6">
          <h2 className="text-2xl font-bold text-center text-primary dark:text-primary-dark mb-8">
            Login to Your Account
          </h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            <InputField
              label="Email Address"
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              icon={<MailOutlineOutlinedIcon className="w-5 h-5" />}
            />

            <InputField
              label="Password"
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              icon={<LockOutlinedIcon className="w-5 h-5" />}
            >
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
              >
                {showPassword ? (
                  <VisibilityOffOutlinedIcon className="w-5 h-5" />
                ) : (
                  <VisibilityOutlinedIcon className="w-5 h-5" />
                )}
              </button>
            </InputField>

            <Button type="submit" className="w-full !mt-8" disabled={isLoading}>
              {isLoading ? "Logging in..." : "Login"}
            </Button>
          </form>

          <p className="mt-8 text-center text-sm text-gray-600 dark:text-gray-400">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="font-medium text-primary hover:underline dark:text-primary-dark"
            >
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
