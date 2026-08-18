/** Shared upload rules, used by both the client dropzone and the route handler. */

export const MAX_FILES = 5;
export const MAX_FILE_BYTES = 10 * 1024 * 1024; // 10 MB per file
export const MAX_TOTAL_BYTES = 25 * 1024 * 1024; // 25 MB per submission

/**
 * Allow-list rather than a block-list. Documents, images, archives and plain
 * text only — nothing executable, and nothing we would have to open in a
 * sandbox to read.
 */
export const ACCEPTED_EXTENSIONS = [
  ".pdf",
  ".doc",
  ".docx",
  ".xls",
  ".xlsx",
  ".ppt",
  ".pptx",
  ".txt",
  ".md",
  ".csv",
  ".rtf",
  ".png",
  ".jpg",
  ".jpeg",
  ".webp",
  ".gif",
  ".svg",
  ".zip",
] as const;

export const ACCEPT_ATTRIBUTE = ACCEPTED_EXTENSIONS.join(",");

/** Human-readable summary for the field hint. */
export const ACCEPTED_SUMMARY = "PDF, Office documents, text, images or a ZIP archive";

export function extensionOf(filename: string) {
  const dot = filename.lastIndexOf(".");
  return dot === -1 ? "" : filename.slice(dot).toLowerCase();
}

export type FileRejection = { name: string; reason: string };

/**
 * Validates a candidate set of files. Returns the accepted files plus a reason
 * for every rejection, so the UI can explain itself instead of silently dropping
 * a file the visitor thought they had attached.
 */
export function screenFiles(
  incoming: File[],
  alreadyAccepted: File[] = [],
): { accepted: File[]; rejected: FileRejection[] } {
  const accepted: File[] = [];
  const rejected: FileRejection[] = [];

  let count = alreadyAccepted.length;
  let total = alreadyAccepted.reduce((sum, file) => sum + file.size, 0);
  const seen = new Set(alreadyAccepted.map((file) => `${file.name}:${file.size}`));

  for (const file of incoming) {
    const key = `${file.name}:${file.size}`;

    if (seen.has(key)) {
      rejected.push({ name: file.name, reason: "already attached" });
      continue;
    }
    if (count >= MAX_FILES) {
      rejected.push({ name: file.name, reason: `over the ${MAX_FILES} file limit` });
      continue;
    }
    if (!ACCEPTED_EXTENSIONS.includes(extensionOf(file.name) as (typeof ACCEPTED_EXTENSIONS)[number])) {
      rejected.push({ name: file.name, reason: "file type not accepted" });
      continue;
    }
    if (file.size === 0) {
      rejected.push({ name: file.name, reason: "file is empty" });
      continue;
    }
    if (file.size > MAX_FILE_BYTES) {
      rejected.push({ name: file.name, reason: "larger than 10 MB" });
      continue;
    }
    if (total + file.size > MAX_TOTAL_BYTES) {
      rejected.push({ name: file.name, reason: "would exceed the 25 MB total" });
      continue;
    }

    accepted.push(file);
    seen.add(key);
    count += 1;
    total += file.size;
  }

  return { accepted, rejected };
}
