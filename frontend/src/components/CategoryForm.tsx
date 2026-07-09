/**
 * Form component for adding/editing expenses
 */

import React from "react";
import { CategoryFormData } from "../types";
import { TextField, Button } from "../vibes";


interface CategoryFormProps {
  initialData?: Partial<CategoryFormData>;
  onSubmit: (data: CategoryFormData) => Promise<void>;
  onCancel?: () => void;
  submitLabel?: string;
}

export function CategoryForm({
  initialData,
  onSubmit,
  onCancel,
  submitLabel = "Add Category",
}: CategoryFormProps) {

  const [name, setName] = React.useState(initialData?.name || "");
  const [error, setError] = React.useState("");
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const formStyle: React.CSSProperties = {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  };

  const buttonGroupStyle: React.CSSProperties = {
    display: "flex",
    gap: "0.5rem",
    marginTop: "0.5rem",
  };

  async function handleSubmit(e:React.FormEvent) {
    e.preventDefault();

    if (!name.trim()) {
      setError("Category name is required");
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit({ name: name.trim() });
      setName("");
      setError("");
    } catch (submitError) {
      console.error("Form submission error:", submitError);
      const message =
        submitError instanceof Error
          ? submitError.message
          : "Failed to create category";
      setError(message);
    } finally {
      setIsSubmitting(false);
    }

  }
  return (
    <form onSubmit={handleSubmit} style={formStyle}>
      <TextField
        label="Category Name"
        type="text"
        placeholder= "Please Enter a category name"
        value={name}
        onChange={(e) => {
          setName(e.target.value);
          if (error) {
            setError("");
          }
        }}
        error={error}
        required
      />

      <div style={buttonGroupStyle}>
        <Button
          type="submit"
          variant="primary"
          disabled={isSubmitting}
          fullWidth
        >
          {isSubmitting ? "Submitting..." : submitLabel}
        </Button>
        {onCancel && (
          <Button
            type="button"
            variant="secondary"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}
