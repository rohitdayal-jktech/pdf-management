import { useState } from "react";
import { useBooks } from "../hooks/useBooks"; // Import the hook here
import api from "../lib/api";
import toast from "react-hot-toast";
import { Menu } from "lucide-react";

// Layout and Content Components
import { Sidebar } from "../components/core/Sidebar";
import { DashboardHome } from "../components/dashboard/DashboardHome";
import { ViewBooks } from "../components/dashboard/ViewBooks";
import { AddBook } from "../components/dashboard/AddBook";

import EditBookModal from "../components/books/EditBookModal";
import DeleteBookModal from "../components/books/DeleteBookModal";
import SummaryView from "../components/books/SummaryView";

const DashboardPage = () => {
  const { books, isLoading, refetch } = useBooks();
  const [activeView, setActiveView] = useState("dashboard");
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  const [isEditModalOpen, setEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
  const [isSummaryViewOpen, setSummaryViewOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);

  const handleEdit = (book) => {
    setSelectedBook(book);
    setEditModalOpen(true);
  };

  const handleDelete = (book) => {
    setSelectedBook(book);
    setDeleteModalOpen(true);
  };

  const handleViewSummary = (book) => {
    setSelectedBook(book);
    setSummaryViewOpen(true);
  };

  const handleViewPdf = (bookId) => {
    toast.promise(
      api
        .get(`/api/v1/books/${bookId}/file`, { responseType: "blob" })
        .then((response) => {
          const file = new Blob([response.data], { type: "application/pdf" });
          const fileURL = URL.createObjectURL(file);
          window.open(fileURL, "_blank");
        }),
      {
        loading: "Loading PDF...",
        success: "PDF opened successfully!",
        error: "Could not load PDF.",
      }
    );
  };

  const handleDownloadPdf = (bookId, bookTitle) => {
    toast.promise(
      api
        .get(`/api/v1/books/${bookId}/file`, { responseType: "blob" })
        .then((response) => {
          const url = window.URL.createObjectURL(new Blob([response.data]));
          const link = document.createElement("a");
          link.href = url;
          const fileName = `${bookTitle
            .replace(/[^a-z0-9]/gi, "_")
            .toLowerCase()}.pdf`;
          link.setAttribute("download", fileName);
          document.body.appendChild(link);
          link.click();
          link.parentNode.removeChild(link);
          window.URL.revokeObjectURL(url);
        }),
      {
        loading: "Preparing download...",
        success: "Download started!",
        error: "Could not download file.",
      }
    );
  };

  const renderContent = () => {
    switch (activeView) {
      case "dashboard":
        return <DashboardHome onNavigate={setActiveView} />;
      case "view-books":
        return (
          <ViewBooks
            books={books}
            isLoading={isLoading}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onViewSummary={handleViewSummary}
            onViewPdf={handleViewPdf}
            onDownloadPdf={handleDownloadPdf}
          />
        );
      case "add-book":
        return (
          <AddBook
            onSuccess={() => {
              refetch();
              setActiveView("view-books");
            }}
          />
        );
      default:
        return <DashboardHome onNavigate={setActiveView} />;
    }
  };

  return (
    <div className="flex bg-gray-100 dark:bg-background-dark">
      <Sidebar
        onLinkClick={setActiveView}
        isSidebarOpen={isSidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="md:hidden flex justify-between items-center bg-white dark:bg-card-dark p-4 shadow">
          <button onClick={() => setSidebarOpen(true)}>
            <Menu className="h-6 w-6 text-gray-600 dark:text-gray-300" />
          </button>
          <h1 className="text-lg font-bold text-primary dark:text-primary-dark">
            AI-Summary
          </h1>
        </header>
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-4 md:p-8">
          {renderContent()}
        </main>
      </div>

      {isEditModalOpen && selectedBook && (
        <EditBookModal
          isOpen={isEditModalOpen}
          onClose={() => setEditModalOpen(false)}
          book={selectedBook}
          onSuccess={() => {
            refetch();
            setEditModalOpen(false);
          }}
        />
      )}
      {isDeleteModalOpen && selectedBook && (
        <DeleteBookModal
          isOpen={isDeleteModalOpen}
          onClose={() => setDeleteModalOpen(false)}
          book={selectedBook}
          onSuccess={() => {
            refetch();
            setDeleteModalOpen(false);
          }}
        />
      )}
      {isSummaryViewOpen && selectedBook && (
        <SummaryView
          isOpen={isSummaryViewOpen}
          onClose={() => setSummaryViewOpen(false)}
          book={selectedBook}
          onSuccess={refetch}
          onViewPdf={handleViewPdf}
        />
      )}
    </div>
  );
};

export default DashboardPage;
