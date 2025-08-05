import { useState, useEffect } from "react";
import {
  Book as BookIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  PictureAsPdf as PdfIcon,
  Description as DescriptionIcon,
  FileDownload as DownloadIcon,
  MoreVert as MoreVertIcon,
} from "@mui/icons-material";
import { Button } from "../ui/Button";

const BooksTable = ({
  books,
  onEdit,
  onDelete,
  onViewSummary,
  onViewPdf,
  onDownloadPdf,
}) => {
  const [activeActionMenu, setActiveActionMenu] = useState(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest(".action-menu-container")) {
        setActiveActionMenu(null);
      }
    };

    if (activeActionMenu !== null) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [activeActionMenu]);

  if (!books || books.length === 0) {
    return (
      <div className="text-center py-16 px-6 bg-card-light dark:bg-card-dark rounded-lg shadow-sm">
        <BookIcon
          className="mx-auto h-12 w-12 text-gray-400"
          fontSize="large"
        />
        <h3 className="mt-2 text-lg font-medium text-foreground-light dark:text-foreground-dark">
          No books found
        </h3>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Get started by adding a new book.
        </p>
      </div>
    );
  }

  const ActionMenu = ({ book }) => (
    <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-md shadow-lg z-10 border border-gray-200 dark:border-gray-700">
      <button
        onClick={() => {
          onViewPdf(book.id);
          setActiveActionMenu(null);
        }}
        disabled={!book.pdf_url}
        className="w-full text-left flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50"
      >
        <PdfIcon className="mr-3 h-4 w-4" fontSize="small" /> View PDF
      </button>
      <button
        onClick={() => {
          onDownloadPdf(book.id, book.title);
          setActiveActionMenu(null);
        }}
        disabled={!book.pdf_url}
        className="w-full text-left flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50"
      >
        <DownloadIcon className="mr-3 h-4 w-4" fontSize="small" /> Download
      </button>
      <button
        onClick={() => {
          onViewSummary(book);
          setActiveActionMenu(null);
        }}
        className="w-full text-left flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
      >
        <DescriptionIcon className="mr-3 h-4 w-4" fontSize="small" /> Summary
      </button>
      <button
        onClick={() => {
          onEdit(book);
          setActiveActionMenu(null);
        }}
        className="w-full text-left flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
      >
        <EditIcon className="mr-3 h-4 w-4" fontSize="small" /> Edit
      </button>
      <button
        onClick={() => {
          onDelete(book);
          setActiveActionMenu(null);
        }}
        className="w-full text-left flex items-center px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/50"
      >
        <DeleteIcon className="mr-3 h-4 w-4" fontSize="small" /> Delete
      </button>
    </div>
  );

  return (
    <div>
      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto bg-card-light dark:bg-card-dark rounded-lg shadow">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-800">
            <tr>
              {["Title", "Author", "Year", "Category"].map((col) => (
                <th
                  key={col}
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider"
                >
                  {col}
                </th>
              ))}
              <th scope="col" className="relative px-6 py-3">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {books.map((book) => (
              <tr
                key={book.id}
                className="hover:bg-gray-50 dark:hover:bg-gray-700/50"
              >
                <td className="px-6 py-4 font-medium text-primary dark:text-primary-dark">
                  {book.title}
                </td>
                <td className="px-6 py-4">{book.author}</td>
                <td className="px-6 py-4">{book.year_published}</td>
                <td className="px-6 py-4">
                  <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-pink-100 text-pink-800 dark:bg-secondary dark:text-white">
                    {book.category || "N/A"}
                  </span>
                </td>
                <td className="px-6 py-4 text-right text-sm font-medium space-x-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onViewPdf(book.id)}
                    disabled={!book.pdf_url}
                    title="View PDF"
                  >
                    <PdfIcon fontSize="small" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onDownloadPdf(book.id, book.title)}
                    disabled={!book.pdf_url}
                    title="Download PDF"
                  >
                    <DownloadIcon fontSize="small" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onViewSummary(book)}
                    title="View Summary"
                  >
                    <DescriptionIcon fontSize="small" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onEdit(book)}
                    title="Edit Book"
                  >
                    <EditIcon fontSize="small" />
                  </Button>
                  <Button
                    variant="destructive"
                    size="icon"
                    onClick={() => onDelete(book)}
                    title="Delete Book"
                  >
                    <DeleteIcon fontSize="small" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View */}
      <div className="md:hidden grid grid-cols-1 gap-4">
        {books.map((book) => (
          <div
            key={book.id}
            className="bg-card-light dark:bg-card-dark rounded-lg shadow p-4 flex justify-between items-start"
          >
            <div className="flex-1">
              <h4 className="font-bold text-lg text-primary dark:text-primary-dark">
                {book.title}
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {book.author}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                {book.year_published} &bull;{" "}
                <span className="font-semibold text-pink-800 dark:text-secondary">
                  {book.category || "N/A"}
                </span>
              </p>
            </div>
            <div className="action-menu-container">
              <Button
                variant="ghost"
                size="icon"
                onClick={() =>
                  setActiveActionMenu(
                    activeActionMenu === book.id ? null : book.id
                  )
                }
              >
                <MoreVertIcon fontSize="small" />
              </Button>
              {activeActionMenu === book.id && <ActionMenu book={book} />}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BooksTable;
