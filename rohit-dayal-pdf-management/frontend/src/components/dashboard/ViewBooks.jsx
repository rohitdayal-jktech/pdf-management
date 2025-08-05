import { useState } from "react";
import BooksTable from "../books/BooksTable";
import { Spinner } from "../ui/Spinner";
import { InputField } from "../ui/InputField";

export const ViewBooks = ({
  books,
  isLoading,
  onEdit,
  onDelete,
  onViewSummary,
  onViewPdf,
  onDownloadPdf,
}) => {

  const [searchTerm, setSearchTerm] = useState("");

  const filteredBooks =
    books?.filter(
      (book) =>
        book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.category.toLowerCase().includes(searchTerm.toLowerCase())
    ) || [];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <h1 className="text-3xl font-bold text-foreground-light dark:text-foreground-dark">
          My Books
        </h1>
        <div className="relative w-full md:w-72">
          <InputField
            type="text"
            placeholder="Search by title, author or category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center h-64">
          <Spinner />
        </div>
      ) : (
        <BooksTable
          books={filteredBooks}
          onEdit={onEdit}
          onDelete={onDelete}
          onViewSummary={onViewSummary}
          onViewPdf={onViewPdf}
          onDownloadPdf={onDownloadPdf}
        />
      )}
    </div>
  );
};
