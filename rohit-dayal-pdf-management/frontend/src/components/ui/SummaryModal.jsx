import { X } from "lucide-react";

/**
 * A reusable modal component with max size constraints.
 */
export const SummaryModal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-background-light dark:bg-background-dark rounded-xl shadow-xl w-full max-w-[850px] max-h-[500px] overflow-auto transform transition-all">
        {/* Header */}
        <div className="flex items-center justify-between p-1 px-4 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-base font-semibold text-primary dark:text-primary-dark">
            BookShelf
          </h3>
          <button
            onClick={onClose}
            className="p-1 text-base rounded-full hover:text-primary-dark"
          >
            ← Back to Books
          </button>
        </div>

        {/* Body */}
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
};
