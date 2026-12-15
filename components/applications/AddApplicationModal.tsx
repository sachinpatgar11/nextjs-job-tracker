"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";

import type { Application, ApplicationStatus } from "@/data/applications";

interface ApplicationModalProps {
  isOpen: boolean;
  application: Application | null;
  onClose: () => void;
  onSubmit: (application: Omit<Application, "id">) => void;
}

export default function AddApplicationModal({
  isOpen,
  application,
  onClose,
  onSubmit,
}: ApplicationModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const [company, setCompany] = useState("");
  const [position, setPosition] = useState("");
  const [status, setStatus] = useState<ApplicationStatus>("Applied");
  const [appliedDate, setAppliedDate] = useState("");
  const [location, setLocation] = useState("");
  const [employmentType, setEmploymentType] =
    useState<Application["employmentType"]>("Full-time");
  const [jobUrl, setJobUrl] = useState("");
  const [salaryRange, setSalaryRange] = useState("");
  const [notes, setNotes] = useState("");

  // Populate the form when editing, or reset it when adding.
  useEffect(() => {
    if (!isOpen) return;

    if (application) {
      setCompany(application.company ?? "");
      setPosition(application.position ?? "");
      setStatus(application.status ?? "Applied");
      setAppliedDate(application.appliedDate ?? "");
      setLocation(application.location ?? "");
      setEmploymentType(application.employmentType ?? "Full-time");
      setJobUrl(application.jobUrl ?? "");
      setSalaryRange(application.salaryRange ?? "");
      setNotes(application.notes ?? "");
    } else {
      setCompany("");
      setPosition("");
      setStatus("Applied");
      setAppliedDate("");
      setLocation("");
      setEmploymentType("Full-time");
      setJobUrl("");
      setSalaryRange("");
      setNotes("");
    }

    closeButtonRef.current?.focus();
  }, [isOpen, application]);

  // Keyboard accessibility
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }

      if (event.key === "Tab") {
        const focusableElements =
          dialogRef.current?.querySelectorAll<HTMLElement>(
            "input, select, textarea, button:not([disabled])",
          );

        if (!focusableElements?.length) return;

        const first = focusableElements[0];
        const last = focusableElements[focusableElements.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedCompany = company.trim();
    const trimmedPosition = position.trim();

    if (!trimmedCompany || !trimmedPosition) return;

    onSubmit({
      company: trimmedCompany,
      position: trimmedPosition,
      status,
      appliedDate,
      location: location.trim(),
      employmentType,
      jobUrl: jobUrl.trim(),
      salaryRange: salaryRange.trim(),
      notes: notes.trim(),
    });
  };

  if (!isOpen) return null;

  const isEditing = Boolean(application);

  return (
    <div
      className="fixed inset-0 z-100 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="application-modal-title"
        className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-xl border border-gray-200 bg-white shadow-xl dark:border-gray-800 dark:bg-gray-950"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-200 bg-white px-6 py-4 dark:border-gray-800 dark:bg-gray-950">
          <div>
            <h2
              id="application-modal-title"
              className="text-lg font-semibold text-gray-900 dark:text-white"
            >
              {isEditing ? "Edit Application" : "Add Application"}
            </h2>

            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              {isEditing
                ? "Update your job application details."
                : "Add a new job application to your tracker."}
            </p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-900 cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-6">
          {/* Company */}
          <div>
            <label
              htmlFor="company"
              className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              Company Name
            </label>
            <input
              id="company"
              type="text"
              value={company}
              onChange={(event) => setCompany(event.target.value)}
              placeholder="e.g. Google"
              required
              className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-gray-700 dark:bg-gray-950 dark:text-white"
            />
          </div>

          {/* Position */}
          <div>
            <label
              htmlFor="position"
              className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              Job Position
            </label>
            <input
              id="position"
              type="text"
              value={position}
              onChange={(event) => setPosition(event.target.value)}
              placeholder="e.g. Frontend Developer"
              required
              className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-gray-700 dark:bg-gray-950 dark:text-white"
            />
          </div>

          {/* Status */}
          <div>
            <label
              htmlFor="status"
              className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              Application Status
            </label>
            <select
              id="status"
              value={status}
              onChange={(event) =>
                setStatus(event.target.value as ApplicationStatus)
              }
              className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-900 dark:border-gray-700 dark:bg-gray-950 dark:text-white"
            >
              <option value="Applied">Applied</option>
              <option value="Interview">Interview</option>
              <option value="Offer">Offer</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>

          {/* Applied Date */}
          <div>
            <label
              htmlFor="appliedDate"
              className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              Applied Date
            </label>
            <input
              id="appliedDate"
              type="date"
              value={appliedDate}
              onChange={(event) => setAppliedDate(event.target.value)}
              required
              className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-900 dark:border-gray-700 dark:bg-gray-950 dark:text-white"
            />
          </div>

          {/* Location */}
          <div>
            <label
              htmlFor="location"
              className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              Job Location
            </label>
            <input
              id="location"
              type="text"
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              placeholder="e.g. Bangalore / Remote"
              className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-900 dark:border-gray-700 dark:bg-gray-950 dark:text-white"
            />
          </div>

          {/* Employment Type */}
          <div>
            <label
              htmlFor="employmentType"
              className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              Employment Type
            </label>
            <select
              id="employmentType"
              value={employmentType}
              onChange={(event) =>
                setEmploymentType(
                  event.target.value as Application["employmentType"],
                )
              }
              className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-900 dark:border-gray-700 dark:bg-gray-950 dark:text-white"
            >
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Contract">Contract</option>
              <option value="Internship">Internship</option>
            </select>
          </div>

          {/* Job URL */}
          <div>
            <label
              htmlFor="jobUrl"
              className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              Job URL
            </label>
            <input
              id="jobUrl"
              type="url"
              value={jobUrl}
              onChange={(event) => setJobUrl(event.target.value)}
              placeholder="https://company.com/careers/job"
              className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-900 dark:border-gray-700 dark:bg-gray-950 dark:text-white"
            />
          </div>

          {/* Salary Range */}
          <div>
            <label
              htmlFor="salaryRange"
              className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              Salary Range
            </label>
            <input
              id="salaryRange"
              type="text"
              value={salaryRange}
              onChange={(event) => setSalaryRange(event.target.value)}
              placeholder="e.g. ₹12–18 LPA"
              className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-900 dark:border-gray-700 dark:bg-gray-950 dark:text-white"
            />
          </div>

          {/* Notes */}
          <div>
            <label
              htmlFor="notes"
              className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              Notes
            </label>
            <textarea
              id="notes"
              rows={3}
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="Add interview details, recruiter information, etc."
              className="w-full resize-y rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-900 dark:border-gray-700 dark:bg-gray-950 dark:text-white"
            />
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-3 border-t border-gray-200 pt-5 dark:border-gray-800">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-900  cursor-pointer"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white  cursor-pointer hover:bg-blue-700"
            >
              {isEditing ? "Save Changes" : "Add Application"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
