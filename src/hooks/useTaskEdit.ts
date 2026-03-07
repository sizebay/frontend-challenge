import { useState, useEffect } from "react";

/**
 * Custom hook to manage task editing state and logic
 * @param initialTitle - Initial task title
 * @param onUpdate - Callback to update task title
 * @returns Object with editing state and handlers
 */
export const useTaskEdit = (
  initialTitle: string,
  onUpdate: (newTitle: string) => void,
) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(initialTitle);

  // Sync editTitle with external changes
  useEffect(() => {
    setEditTitle(initialTitle);
  }, [initialTitle]);

  const handleUpdate = () => {
    if (editTitle.trim()) {
      onUpdate(editTitle.trim());
    } else {
      setEditTitle(initialTitle);
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditTitle(initialTitle);
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleUpdate();
    } else if (e.key === "Escape") {
      handleCancel();
    }
  };

  const startEditing = () => {
    setIsEditing(true);
  };

  return {
    isEditing,
    editTitle,
    setEditTitle,
    handleUpdate,
    handleCancel,
    handleKeyDown,
    startEditing,
  };
};
