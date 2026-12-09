import Image from "next/image";
import { IoCloudUploadOutline } from "react-icons/io5";

interface UploadBoxProps {
  label: string;
  file: File | null;
  onChange: (file: File | null) => void;
  defaultUrl?: string | null;
  disabled?: boolean;
}

export const UploadBox = ({
  label,
  file,
  onChange,
  defaultUrl,
  disabled = false,
}: UploadBoxProps) => {
   const previewUrl = file ? URL.createObjectURL(file) : defaultUrl || null;
  const inputId = `upload-${label.replace(/\s+/g, "-").toLowerCase()}`;
  const isPdf = (url?: string | null) =>
    url ? url.toLowerCase().split("?")[0].endsWith(".pdf") : false;

  const isCurrentPdf = file
    ? file.name.toLowerCase().endsWith(".pdf") || file.type === "application/pdf"
    : isPdf(previewUrl);

  return (
   <div>
  <p className="font-medium mb-2">{label}</p>

  <div className="relative w-full h-[180px] rounded-xl border-2 border-dashed border-light-gray overflow-hidden bg-gray-50 group">
    
    {/* File Input */}
    {!disabled && (
      <input
        id={inputId}
        type="file"
        accept="image/*,.pdf"
        className="hidden"
        onChange={(e) => onChange(e.target.files?.[0] || null)}
      />
    )}

    {/* Empty State */}
    {!previewUrl && (
      <label
        htmlFor={disabled ? undefined : inputId}
        className={`flex flex-col items-center justify-center h-full text-gray-500 ${
          disabled ? "cursor-not-allowed" : "cursor-pointer"
        }`}
      >
        <IoCloudUploadOutline size={26} className="mb-3" />

       <h3 className="text-lg font-semibold text-gray mb-[25px]">
              Upload a File
            </h3>

            {!disabled && (
              <span className="border border-border rounded-lg px-5 py-[10px] text-[#7A7A7A] text-base !leading-[16px]">
                Choose File
              </span>
            )}
      </label>
    )}

    {/* Preview */}
    {previewUrl && (
      <>
        {/* PDF Preview */}
        {isCurrentPdf ? (
          <div className="flex flex-col items-center justify-center h-full w-full p-4 text-center">
            <span className="text-4xl mb-2">📄</span>

            <p className="text-sm font-semibold text-gray-700 max-w-[90%] truncate">
              {file?.name || "Document.pdf"}
            </p>

            {defaultUrl && !file && (
              <a
                href={defaultUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 text-xs text-blue-600 underline font-medium hover:text-blue-800 z-10"
              >
                View PDF in new tab
              </a>
            )}
          </div>
        ) : (
          <>
            {/* Image Preview */}
             <Image
                  src={previewUrl}
                  alt={label}
                  fill
                  unoptimized
                  className="absolute inset-0 object-contain p-4"
                />
            {/* Existing Image → View Full */}
            {defaultUrl && !file && (
              <a
                href={defaultUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Open in new tab"
                className="absolute bottom-3 left-3 z-10 px-2.5 py-1 bg-black/60 hover:bg-black/80 text-white text-xs rounded-md transition"
              >
                View Full
              </a>
            )}
          </>
        )}

        {/* Remove Selected File */}
        {file && !disabled && (
          <button
            type="button"
            onClick={() => onChange(null)}
            className="absolute top-3 right-3 z-10 bg-black/60 text-white w-8 h-8 rounded-full flex items-center justify-center cursor-pointer hover:bg-black/80"
          >
            ✕
          </button>
        )}

        {/* Hover → Change File */}
        {!disabled && (
          <label
            htmlFor={inputId}
            className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center cursor-pointer"
          >
            <span className="bg-white px-4 py-2 rounded-lg text-sm font-medium">
              {file || defaultUrl ? "Choose File" : "Choose File"}
            </span>
          </label>
        )}
      </>
    )}
  </div>
</div>
  );
};