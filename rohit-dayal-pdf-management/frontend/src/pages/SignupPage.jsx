import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import useAuthStore from "../store/authStore";
import toast from "react-hot-toast";
import { InputField } from "../components/ui/InputField";
import { Button } from "../components/ui/Button";

import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import MailOutlineOutlinedIcon from "@mui/icons-material/MailOutlineOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";
import SupervisorAccountOutlinedIcon from "@mui/icons-material/SupervisorAccountOutlined";

const SignupPage = () => {
  const navigate = useNavigate();
  const { signup } = useAuthStore();

  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");
  const [isLoading, setIsLoading] = useState(false);

  
  const [showPassword, setShowPassword] = useState(false);

  const isStrongPassword = (password) => {
    return (
      password.length >= 8 &&
      /[A-Z]/.test(password) &&
      /[a-z]/.test(password) &&
      /[0-9]/.test(password) &&
      /[^A-Za-z0-9]/.test(password)
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isStrongPassword(password)) {
      toast.error(
        "Password must be 8+ chars with upper, lower, number & symbol."
      );
      return;
    }

    setIsLoading(true);
    const userData = { fullname, email, password, role };

    try {
      await signup(userData);
      toast.success("Registration successful! Please log in.");
      navigate("/login");
    } catch (error) {
      const errorMsg =
        error.response?.data?.detail ||
        "Registration failed. The email might already be in use.";
      toast.error(errorMsg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center dark:bg-gray-900 p-4">
      <div className="w-full max-w-3xl mx-auto bg-white dark:bg-card-dark rounded-xl shadow-2xl overflow-hidden md:grid md:grid-cols-10">
        {/* Left Column: Banner */}
        <div className="hidden md:flex flex-col justify-center items-center bg-blue-600 p-12 text-white md:col-span-4">
          <h1 className="text-3xl font-bold mb-3">Welcome!</h1>
          <p className="text-center text-blue-100 text-sm">
            Summarize PDFs instantly with AI. Let's get started!
          </p>
        </div>

        {/* Right Column: Form */}
        <div className="p-8 md:p-12 md:col-span-6">
          <h2 className="text-2xl font-bold text-center text-primary dark:text-primary-dark mb-6">
            Create an Account
          </h2>
          {/* Reduced spacing from space-y-6 to space-y-4 */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <InputField
              label="Full Name"
              id="fullname"
              type="text"
              placeholder="John Doe"
              value={fullname}
              onChange={(e) => setFullname(e.target.value)}
              icon={<PersonOutlineOutlinedIcon className="w-5 h-5" />}
            />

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

            {/* Role Selection with Icon */}
            <div>
              <label
                htmlFor="role"
                className="text-xs font-medium text-gray-600 dark:text-gray-400"
              >
                Role
              </label>
              <div className="relative mt-1">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                  <SupervisorAccountOutlinedIcon className="w-5 h-5" />
                </span>
                <select
                  id="role"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full py-2 pl-10 pr-4 text-sm text-foreground-light dark:text-foreground-dark bg-background-light dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-primary-dark"
                  required
                >
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
            </div>

            <Button type="submit" className="w-full !mt-6" disabled={isLoading}>
              {isLoading ? "Creating Account..." : "Sign Up"}
            </Button>
          </form>
          <p className="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-medium text-primary hover:underline dark:text-primary-dark"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
