import { Upload } from "lucide-react";
import useAuthStore from "../../store/authStore";

/**
 * The main welcome screen for the dashboard.
 */
export const DashboardHome = ({ onNavigate }) => {
    const { user } = useAuthStore();
    const fullName = user?.full_name || "Guest";
    const firstName = fullName.split(" ")[0];
  return (
    <div className="space-y-8">
      <div className="p-8 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg">
        <h1 className="text-4xl font-bold">Welcome back, {firstName}!</h1>
        <p className="mt-2 text-lg opacity-90">
          Upload your PDF, books, documents and let our AI-Process and summarize them
        </p>
        <button
          onClick={() => onNavigate("add-book")}
          className="mt-6 inline-flex items-center px-6 py-3 bg-white text-primary font-semibold rounded-lg shadow hover:bg-gray-100 transition-colors"
        >
          <Upload className="mr-2 h-5 w-5" />
          Upload Documents
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-card-dark p-6 rounded-lg shadow">
          <h3 className="font-semibold text-foreground-light dark:text-foreground-dark">
            Store Files
          </h3>
          <p className="text-sm text-gray-500 mt-1">Manage your uploaded files</p>
        </div>
        <div className="bg-white dark:bg-card-dark p-6 rounded-lg shadow">
          <h3 className="font-semibold text-foreground-light dark:text-foreground-dark">
            Summarize
          </h3>
          <p className="text-sm text-gray-500 mt-1">
            Get concise summaries of your documents
          </p>
        </div>
      </div>
    </div>
  );
};
