import React from "react";
import { Button } from "@/components/ui/button";
import { FaFileAlt } from "react-icons/fa";

// Use React.forwardRef to properly handle refs
const FileUploadButton = React.forwardRef<
  HTMLInputElement,
  {
    type: "cover" | "pdf";
    file: File | null;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  }
>((props, ref) => {
  const { type, file, onChange } = props; // Destructure props
  const accept = type === "cover" ? "image/*" : "application/pdf";
  const icon =
    type === "cover" ? (
      <FaFileAlt className="mr-2 h-5 w-5" />
    ) : (
      <FaFileAlt className="mr-2 h-5 w-5" />
    );

  return (
    <div className="flex items-center space-x-2">
      <input
        id={type === "cover" ? "coverImage" : "pdf"}
        type="file"
        accept={accept}
        ref={ref as React.RefObject<HTMLInputElement>} // Cast ref to RefObject
        onChange={onChange}
        className="hidden"
      />
      <Button
        type="button"
        variant="outline"
        className="w-full flex items-center justify-start"
        onClick={() =>
          (ref as React.RefObject<HTMLInputElement>).current?.click()
        }
      >
        {icon}
        {file
          ? file.name
          : `Upload ${type === "cover" ? "Cover Image" : "PDF"}`}
      </Button>
    </div>
  );
});

export default FileUploadButton;
