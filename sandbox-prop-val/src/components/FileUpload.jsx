import { useRef, useState } from "react";
import { formatBytes } from "../utils/validation";

const MAX_MB = Number(import.meta.env.VITE_MAX_UPLOAD_MB) || 15;
const MAX_FILES = Number(import.meta.env.VITE_MAX_UPLOAD_FILES) || 10;
const ACCEPTED_EXT = [".pdf", ".jpg", ".jpeg", ".png"];

export default function FileUpload({ files, onChange }) {
  const inputRef = useRef(null);
  const [dragActive, setDragActive] = useState(false);
  const [warning, setWarning] = useState("");

  function addFiles(fileList) {
    const incoming = Array.from(fileList);
    const accepted = [];
    let rejected = 0;

    for (const file of incoming) {
      const ext = `.${file.name.split(".").pop().toLowerCase()}`;
      const tooBig = file.size > MAX_MB * 1024 * 1024;
      if (!ACCEPTED_EXT.includes(ext) || tooBig) {
        rejected += 1;
        continue;
      }
      accepted.push(file);
    }

    let next = [...files, ...accepted];
    if (next.length > MAX_FILES) next = next.slice(0, MAX_FILES);

    setWarning(
      rejected > 0
        ? `${rejected} file${rejected > 1 ? "s" : ""} skipped — only PDF/JPG/PNG under ${MAX_MB} MB are accepted.`
        : ""
    );
    onChange(next);
  }

  function handleDrop(e) {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files?.length) addFiles(e.dataTransfer.files);
  }

  function removeFile(index) {
    onChange(files.filter((_, i) => i !== index));
  }

  return (
    <div>
      <label
        className={`pv-dropzone ${dragActive ? "pv-dropzone--active" : ""}`}
        onDragOver={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
        onDrop={handleDrop}
      >
        <span className="pv-dropzone__icon">PDF · JPG · PNG</span>
        <div className="pv-dropzone__title">Drop files here, or click to browse</div>
        <div className="pv-dropzone__sub">
          Appraisal, insurance inspection, repair estimates, photos, closing statement, etc. (up to {MAX_MB} MB
          each)
        </div>
        <input
          ref={inputRef}
          type="file"
          multiple
          accept={ACCEPTED_EXT.join(",")}
          onChange={(e) => e.target.files?.length && addFiles(e.target.files)}
        />
      </label>

      {warning && <span className="pv-error">{warning}</span>}

      {files.length > 0 && (
        <ul className="pv-file-list">
          {files.map((file, i) => (
            <li className="pv-file-row" key={`${file.name}-${i}`}>
              <span className="pv-file-row__name">{file.name}</span>
              <span className="pv-file-row__size">{formatBytes(file.size)}</span>
              <button
                type="button"
                className="pv-file-row__remove"
                onClick={() => removeFile(i)}
                aria-label={`Remove ${file.name}`}
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
