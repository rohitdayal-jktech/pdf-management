import { useState } from "react";
import api from "../../lib/api";
import toast from "react-hot-toast";
import { Modal } from "../ui/Modal";
import { Button } from "../ui/Button";
import { AlertTriangle } from "lucide-react";

const DeleteBookModal = ({ isOpen, onClose, book, onSuccess }) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleDelete = async () => {
    setIsLoading(true);
    try {
      await api.delete(`/api/v1/books/${book.id}`);
      toast.success("Book deleted successfully!");
      onSuccess();
      onClose();
    } catch (error) {
      toast.error("Failed to delete book.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Confirm Deletion">
      <div className="text-center">
        <AlertTriangle className="mx-auto h-12 w-12 text-red-500" />
        <p className="mt-4">
          Are you sure you want to delete the book "
          <strong>{book.title}</strong>"? This action cannot be undone.
        </p>
      </div>
      <div className="flex justify-center gap-4 pt-6">
        <Button type="button" variant="ghost" onClick={onClose}>
          Cancel
        </Button>
        <Button
          type="button"
          variant="destructive"
          onClick={handleDelete}
          disabled={isLoading}
        >
          {isLoading ? "Deleting..." : "Delete"}
        </Button>
      </div>
    </Modal>
  );
};

export default DeleteBookModal;
