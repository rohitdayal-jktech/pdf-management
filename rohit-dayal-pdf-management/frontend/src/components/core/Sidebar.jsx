import { Link, useNavigate } from "react-router-dom";
import { LayoutDashboard, BookOpen, PlusSquare, LogOut, X } from "lucide-react";
import useAuthStore from "../../store/authStore";
import { Button } from "../ui/Button";

/**
 * The main navigation sidebar for the dashboard.
 */
export const Sidebar = ({ onLinkClick, isSidebarOpen, setSidebarOpen }) => {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const handleLinkClick = (view) => {
    onLinkClick(view);
    // Close sidebar on mobile after navigation
    if (isSidebarOpen) {
      setSidebarOpen(false);
    }
  };

  const NavLink = ({ to, icon, children }) => (
    <button
      onClick={() => handleLinkClick(to)}
      className="w-full flex items-center px-4 py-2.5 text-gray-600 dark:text-gray-300 hover:bg-blue-100 dark:hover:bg-blue-900/50 hover:text-primary dark:hover:text-primary-dark rounded-md transition-colors"
    >
      {icon}
      <span className="ml-3 font-medium">{children}</span>
    </button>
  );

  const sidebarContent = (
    <div className="flex flex-col justify-between h-[85vh] fixed pl-6">
      <div>
        <div className="flex items-center justify-between mb-8 px-2">
          <Link to="/" className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-primary dark:text-primary-dark">
              AI-Summary
            </h1>
          </Link>
          {/* Mobile close button */}
          <button
            onClick={() => setSidebarOpen(false)}
            className="md:hidden p-1"
          >
            <X className="h-6 w-6 text-gray-500" />
          </button>
        </div>
        <nav className="space-y-2">
          <NavLink
            to="dashboard"
            icon={<LayoutDashboard className="h-5 w-5" />}
          >
            Dashboard
          </NavLink>
          <NavLink to="view-books" icon={<BookOpen className="h-5 w-5" />}>
            View Books
          </NavLink>
          <NavLink to="add-book" icon={<PlusSquare className="h-5 w-5" />}>
            Add Book
          </NavLink>
        </nav>
      </div>
      <div className="space-y-3">
        <div className="p-3 text-center">
          <h4 className="font-semibold text-foreground-light dark:text-foreground-dark">
            {user?.full_name || "Guest User"}
          </h4>
          <p className="text-xs text-gray-500">{user?.email || "user@example.com"}</p>
        </div>
        <Button onClick={handleLogout} variant="secondary" className="w-full">
          <LogOut className="mr-2 h-4 w-4" />
          Logout
        </Button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Sidebar (Overlay) */}
      <div
        className={`fixed inset-0 z-30 bg-black bg-opacity-50 transition-opacity md:hidden ${
          isSidebarOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setSidebarOpen(false)}
      ></div>
      <aside
        className={`fixed top-0 left-0 z-40 w-64 h-full bg-white dark:bg-card-dark p-4 transform transition-transform md:hidden ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {sidebarContent}
      </aside>

      {/* Desktop Sidebar (Static) */}
      <aside className="hidden md:flex w-64 bg-white dark:bg-card-dark flex-shrink-0 p-4 flex-col justify-between">
        {sidebarContent}
      </aside>
    </>
  );
};
