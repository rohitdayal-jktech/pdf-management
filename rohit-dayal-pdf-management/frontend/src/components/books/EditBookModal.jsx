import { useState, useEffect } from "react";
import api from "../../lib/api";
import toast from "react-hot-toast";
import { Modal } from "../ui/Modal";
import { InputField } from "../ui/InputField";
import { Button } from "../ui/Button";

const EditBookModal = ({ isOpen, onClose, book, onSuccess }) => {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [year, setYear] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (book) {
      setTitle(book.title);
      setAuthor(book.author);
      setYear(book.year_published.toString());
    }
  }, [book]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const updatedData = {
        title,
        author,
        year_published: parseInt(year, 10),
      };
      await api.put(`/api/v1/books/${book.id}`, updatedData);
      toast.success("Book updated successfully!");
      onSuccess();
      onClose();
    } catch (error) {
      toast.error("Failed to update book.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Edit Book">
      <form onSubmit={handleSubmit} className="space-y-4">
        <InputField
          label="Title"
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
        <InputField
          label="Publication Year"
          type="number"
          value={year}
          onChange={(e) => setYear(e.target.value)}
          required
        />
        <div className="flex justify-end gap-2 pt-4">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" disabled={isLoading}>
            {isLoading ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default EditBookModal;
