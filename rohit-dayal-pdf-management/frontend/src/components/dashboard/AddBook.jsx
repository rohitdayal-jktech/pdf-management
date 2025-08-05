import { useState } from "react";
import api from "../../lib/api";
import toast from "react-hot-toast";
import { InputField } from "../ui/InputField";
import { Button } from "../ui/Button";
import { UploadCloud } from "lucide-react";


export const AddBook = ({ onSuccess }) => {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [year, setYear] = useState("");
  const [file, setFile] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      toast.error("Please select a PDF file.");
      return;
    }
    setIsLoading(true);
    try {
      const bookData = { title, author, year_published: parseInt(year, 10) };
      const bookResponse = await api.post("/api/v1/books/", bookData);
      const bookId = bookResponse.data.id;

      const formData = new FormData();
      formData.append("file", file);
      await api.post(`/api/v1/books/${bookId}/upload`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      toast.success("Book added successfully!");
      setTitle("");
      setAuthor("");
      setYear("");
      setFile(null);
      if (onSuccess) onSuccess();
    } catch (error) {
      toast.error(
        error.response?.data?.detail?.[0]?.msg || "Failed to add book."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && droppedFile.type === "application/pdf") {
      setFile(droppedFile);
    } else {
      toast.error("Please drop a valid PDF file.");
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white dark:bg-card-dark p-8 rounded-lg shadow-lg">
      <h1 className="text-3xl font-bold text-foreground-light dark:text-foreground-dark mb-6">
        Process New Document
      </h1>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <InputField
            label="Book Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <InputField
            label="Author"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            required
          />
        </div>
        <InputField
          label="Publication Year"
          type="number"
          value={year}
          onChange={(e) => setYear(e.target.value)}
          required
        />

        {/* Drag and Drop Zone */}
        <div>
          <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">
            PDF File
          </label>
          <div
            className={`mt-2 flex justify-center rounded-lg border border-dashed px-6 py-6 transition-colors ${
              isDragging
                ? "border-blue-500 bg-blue-50 dark:bg-blue-900/10"
                : "border-gray-900/25 dark:border-gray-100/25"
            }`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <div className="text-center">
              <UploadCloud className="mx-auto h-12 w-12 text-gray-400" />
              <div className="mt-4 flex text-sm leading-6 text-gray-600 dark:text-gray-400">
                <label
                  htmlFor="file-upload"
                  className="relative cursor-pointer rounded-md font-semibold text-primary dark:text-primary-dark focus-within:outline-none hover:underline"
                >
                  <span>Select file</span>
                  <input
                    id="file-upload"
                    name="file-upload"
                    type="file"
                    className="sr-only"
                    accept=".pdf"
                    onChange={(e) => setFile(e.target.files[0])}
                    required
                  />
                </label>
                <p className="pl-1">or drag and drop</p>
              </div>
              <p className="text-xs leading-5 text-gray-600 dark:text-gray-400">
                PDF up to 20kB
              </p>
              {file && (
                <p className="text-sm mt-2 text-green-600">{file.name}</p>
              )}
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-4">
          <Button type="submit" disabled={isLoading}>
            {isLoading ? "Processing..." : "Upload & Process"}
          </Button>
        </div>
      </form>
    </div>
  );
};
