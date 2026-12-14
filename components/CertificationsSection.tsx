"use client";

import { type FC, useEffect, useId, useRef, useState } from "react";
import { ArrowRight, ExternalLink, Eye, X } from "lucide-react";
import type { CertificationItem } from "@/data/portfolio";

type CertificationsSectionProps = {
  certifications: CertificationItem[];
};

const CertificationsSection: FC<CertificationsSectionProps> = ({
  certifications,
}) => {
  const [selected, setSelected] = useState<CertificationItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selected) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selected]);

  // Fallback for browsers without native <dialog closedby="any"> support (e.g. Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || typeof HTMLDialogElement === "undefined") return;
    if ("closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  const handleClose = () => {
    if (dialogRef.current) {
      dialogRef.current.returnValue = "";
    }
    setSelected(null);
  };

  return (
    <>
      <div className="max-w-4xl mx-auto grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((cert) =>
          cert.previewSrc ? (
            <button
              key={cert.name}
              type="button"
              onClick={() => setSelected(cert)}
              className="text-left group p-6 border border-[var(--border)] rounded-xl bg-[var(--background)] hover:border-[var(--accent)] transition-all cursor-pointer flex flex-col justify-between"
            >
              <div>
                <h3 className="font-bold text-[var(--foreground)] mb-1 group-hover:text-[var(--accent)] transition-colors">
                  {cert.name}
                </h3>
                <p className="text-sm text-[var(--muted)] mb-4">
                  {cert.provider}
                </p>
              </div>
              <span className="text-sm font-medium text-[var(--accent)] flex items-center gap-1.5">
                <Eye size={14} />
                {cert.ctaLabel ?? "Preview Certificate"}
              </span>
            </button>
          ) : (
            <a
              key={cert.name}
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 border border-[var(--border)] rounded-xl bg-[var(--background)] hover:border-[var(--accent)] transition-all flex flex-col justify-between"
            >
              <div>
                <h3 className="font-bold text-[var(--foreground)] mb-1 group-hover:text-[var(--accent)] transition-colors">
                  {cert.name}
                </h3>
                <p className="text-sm text-[var(--muted)] mb-4">
                  {cert.provider}
                </p>
              </div>
              <span className="text-sm font-medium text-[var(--accent)] flex items-center gap-1.5">
                {cert.ctaLabel ?? "View Certificate"}
                <ArrowRight
                  size={14}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </span>
            </a>
          )
        )}
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClose={handleClose}
        {...({ closedby: "any" } as Record<string, string>)}
        className="m-auto w-[92vw] max-w-4xl h-[85vh] rounded-xl border border-[var(--border)] bg-[var(--card-bg)] text-[var(--foreground)] p-0 shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-xs"
      >
        {selected && selected.previewSrc && (
          <div className="flex flex-col h-full">
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[var(--border)] bg-[var(--card-bg)]">
              <div className="min-w-0">
                <h1
                  id={titleId}
                  className="font-bold text-base text-[var(--foreground)] truncate"
                >
                  {selected.name}
                </h1>
                <p className="text-xs text-[var(--muted)]">
                  {selected.provider}
                </p>
              </div>
              <div className="flex items-center gap-3 flex-shrink-0">
                <a
                  href={selected.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] hover:underline"
                >
                  Open file
                  <ExternalLink size={14} />
                </a>
                <form method="dialog">
                  <button
                    type="submit"
                    autoFocus
                    aria-label="Close certificate preview"
                    className="w-8 h-8 rounded-lg border border-[var(--border)] flex items-center justify-center text-[var(--muted)] hover:text-[var(--foreground)] hover:border-[var(--accent)] transition-colors"
                  >
                    <X size={16} />
                  </button>
                </form>
              </div>
            </div>

            {selected.previewType === "image" ? (
              <div className="flex-1 overflow-auto bg-[var(--background)] p-4 flex items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={selected.previewSrc}
                  alt={`${selected.name} certificate from ${selected.provider}`}
                  className="max-h-full max-w-full object-contain rounded-lg shadow-md"
                />
              </div>
            ) : (
              <iframe
                src={selected.previewSrc}
                title={`${selected.name} certificate`}
                className="w-full flex-1 border-0 bg-white"
                loading="lazy"
              />
            )}
          </div>
        )}
      </dialog>
    </>
  );
};

export default CertificationsSection;

