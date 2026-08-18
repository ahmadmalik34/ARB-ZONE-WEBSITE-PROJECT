"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { EASE_OUT_EXPO } from "@/components/fx/motion-config";
import { IconClose, IconFile, IconUpload } from "@/components/ui/icons";
import {
  ACCEPTED_SUMMARY,
  ACCEPT_ATTRIBUTE,
  MAX_FILES,
  screenFiles,
  type FileRejection,
} from "@/lib/uploads";
import { cn, formatBytes } from "@/lib/utils";

/**
 * Drag-and-drop attachment field.
 *
 * Holds the File objects in React state and hands them up to the parent, which
 * appends them to the FormData it posts. The same `screenFiles` rules run again
 * on the server — this is a courtesy check, not a security boundary.
 */
export function FileDrop({
  files,
  onChange,
  disabled,
}: {
  files: File[];
  onChange: (files: File[]) => void;
  disabled?: boolean;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [rejections, setRejections] = useState<FileRejection[]>([]);

  const add = (incoming: FileList | null) => {
    if (!incoming || incoming.length === 0) return;
    const { accepted, rejected } = screenFiles(Array.from(incoming), files);
    if (accepted.length) onChange([...files, ...accepted]);
    setRejections(rejected);
  };

  const remove = (index: number) => {
    onChange(files.filter((_, i) => i !== index));
    setRejections([]);
  };

  return (
    <div>
      {/* Dropzone */}
      <div
        onDragOver={(event) => {
          event.preventDefault();
          if (!disabled) setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          if (!disabled) add(event.dataTransfer.files);
        }}
        className={cn(
          "relative rounded-lg border border-dashed transition-colors duration-300",
          dragging ? "border-cyan bg-cyan/[0.04]" : "border-line-2 bg-panel-2/60",
          disabled && "opacity-50",
        )}
      >
        <button
          type="button"
          disabled={disabled || files.length >= MAX_FILES}
          onClick={() => inputRef.current?.click()}
          className="flex w-full flex-col items-center gap-3 px-6 py-10 text-center disabled:cursor-not-allowed"
        >
          <IconUpload
            className={cn(
              "h-5 w-5 transition-colors duration-300",
              dragging ? "text-cyan" : "text-muted",
            )}
          />
          <span className="text-[0.9rem] text-silver">
            {files.length >= MAX_FILES ? (
              `Attachment limit reached (${MAX_FILES} files)`
            ) : (
              <>
                <span className="text-cyan">Choose files</span> or drag them here
              </>
            )}
          </span>
          <span className="font-mono text-[0.68rem] leading-relaxed tracking-wide text-faint">
            {ACCEPTED_SUMMARY} · up to 10 MB each · {MAX_FILES} files max
          </span>
        </button>

        <input
          ref={inputRef}
          type="file"
          multiple
          accept={ACCEPT_ATTRIBUTE}
          // Intentionally unnamed: the parent appends the files it holds in state.
          onChange={(event) => {
            add(event.target.files);
            event.target.value = "";
          }}
          className="hidden"
          tabIndex={-1}
        />
      </div>

      {/* Attached files */}
      <AnimatePresence initial={false}>
        {files.length > 0 && (
          <motion.ul
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
            className="mt-3 divide-y divide-line overflow-hidden rounded-lg border border-line"
          >
            {files.map((file, index) => (
              <li
                key={`${file.name}-${file.size}-${index}`}
                className="flex items-center gap-3 bg-panel px-4 py-3"
              >
                <IconFile className="h-4 w-4 shrink-0 text-cyan-2" />
                <span className="min-w-0 flex-1 truncate font-mono text-[0.75rem] text-silver">
                  {file.name}
                </span>
                <span className="shrink-0 font-mono text-[0.68rem] text-faint">
                  {formatBytes(file.size)}
                </span>
                <button
                  type="button"
                  onClick={() => remove(index)}
                  disabled={disabled}
                  aria-label={`Remove ${file.name}`}
                  className="shrink-0 text-faint transition-colors duration-300 hover:text-amber"
                >
                  <IconClose className="h-3.5 w-3.5" />
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>

      {rejections.length > 0 && (
        <ul className="mt-3 space-y-1.5">
          {rejections.map((rejection) => (
            <li key={rejection.name} className="font-mono text-[0.7rem] text-amber">
              {rejection.name} — {rejection.reason}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
