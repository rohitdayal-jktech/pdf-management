import { useState, useEffect } from "react";
import api from "../../lib/api";
import toast from "react-hot-toast";
import { SummaryModal } from "../ui/SummaryModal";
import { Button } from "../ui/Button";
import { Spinner } from "../ui/Spinner";
import useAuthStore from "../../store/authStore";
import { Copy } from "lucide-react";
import jsPDF from "jspdf";

// eslint-disable-next-line no-unused-vars
const SummaryView = ({ isOpen, onClose, book, onSuccess, onViewPdf }) => {
  const [summaryText, setSummaryText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { user } = useAuthStore();

  const fetchSummary = async () => {
    setIsLoading(true);
    setSummaryText("");

    try {
      const response = await api.post(`/api/v1/books/${book.id}/summarize`);
      const summary = response.data.summary || response.data;

      if (typeof summary === "string" && summary) {
        setSummaryText(summary);
        toast.success("Summary loaded successfully!");
        // if (onSuccess) onSuccess(summary);
      } else {
        throw new Error("Invalid summary format.");
      }
    } catch (error) {
      const msg = error.response?.data?.detail || "Failed to generate summary.";
      toast.error(msg);
      setSummaryText(
        "Could not generate a summary for this book. Please try again later."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard
      .writeText(summaryText)
      .then(() => toast.success("Summary copied to clipboard!"))
      .catch(() => toast.error("Failed to copy summary."));
  };

  const handleDownloadPdf = () => {
    const doc = new jsPDF();
    doc.setFontSize(12);
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 10;
    const textWidth = pageWidth - margin * 2;

    doc.text(`Summary for: ${book.title}`, margin, 20);
    doc.text(`Author: ${book.author}`, margin, 25);
    doc.setFont("times", "normal");
    doc.setFontSize(11);
    const lines = doc.splitTextToSize(summaryText, textWidth);
    doc.text(lines, margin, 30);

    doc.save(`${book.title}_summary.pdf`);
  };

  useEffect(() => {
    if (isOpen) fetchSummary();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, book.id]);

  return (
    <SummaryModal
      isOpen={isOpen}
      onClose={onClose}
      title={`Summary for: ${book.title}`}
    >
      <div className="w-full max-w-[800px] max-h-[500px] overflow-y-auto text-gray-800 dark:text-gray-100">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Left: Book Cover + Details */}
          <div className="flex flex-col items-start gap-4 min-w-[240px]">
            <div className="w-[240px] h-[180px] bg-gray-200 dark:bg-zinc-800 rounded-lg flex items-center justify-center text-gray-500 dark:text-gray-400 text-sm">
              Book Cover
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                {book.title}
              </h2>
              <p className="text-gray-500 dark:text-gray-400 mb-2">
                {book.author}
              </p>
              <p className="text-sm">
                <span className="font-semibold">Published:</span>{" "}
                {book.year_published || "N/A"}
              </p>
              <p className="text-sm">
                <span className="font-semibold">Category:</span>{" "}
                {book.category || "Unknown"}
              </p>
              <p className="text-sm">
                <span className="font-semibold">Owner:</span>{" "}
                {user.email || "user@example.com"}
              </p>
            </div>
          </div>

          {/* Right: Summary and Actions */}
          <div className="flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b pb-1 mb-2">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Summary
                </h3>
                {!isLoading && summaryText && (
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={handleCopy}
                    title="Copy Summary"
                    className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 m-1"
                  >
                    <Copy fontSize="small" />
                  </Button>
                )}
              </div>

              {isLoading ? (
                <div className="flex flex-col items-center justify-center h-40">
                  <Spinner />
                  <p className="mt-4 text-gray-500 dark:text-gray-400 animate-pulse text-sm">
                    Generating summary, please wait...
                  </p>
                </div>
              ) : (
                <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-line">
                  {summaryText || "No summary is available for this book."}
                </p>
              )}
            </div>

            <div className="flex flex-wrap gap-3 mt-10">
              <Button
                size="sm"
                className="bg-purple-600 hover:bg-purple-700 text-white text-sm dark:bg-purple-600 dark:hover:bg-purple-700"
                onClick={() => onViewPdf(book.id)}
                disabled={isLoading}
              >
                Open as PDF
              </Button>

              <Button
                size="sm"
                className="bg-green-600 hover:bg-green-700 text-white text-sm dark:bg-green-600 dark:hover:bg-green-700"
                onClick={fetchSummary}
                disabled={isLoading}
              >
                {isLoading ? "Generating..." : "Generate New Summary"}
              </Button>

              {!isLoading && summaryText && (
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={handleDownloadPdf}
                >
                  Download Summary
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </SummaryModal>
  );
};

export default SummaryView;
