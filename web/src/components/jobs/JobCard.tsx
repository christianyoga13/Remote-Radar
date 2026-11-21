"use client";

import React, { useMemo } from "react";
import { JobRow, detectJobLevel } from "@/types";
import { useDashboard } from "@/hooks/useDashboard";

interface JobCardProps {
  job: JobRow;
}

function safeExternalUrl(rawUrl: string): string {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.href;
    }
  } catch {
    // Fall through to safe fallback
  }
  return "#";
}

export function JobCard({ job }: JobCardProps) {
  const { expandedJobId, setExpandedJobId, updateJobStatus } = useDashboard();
  const isExpanded = expandedJobId === job.id;
  const detectedLevel = detectJobLevel(job.title, job.description);
  const safeJobUrl = safeExternalUrl(job.url);

  const companyName = job.companies?.name || `Company #${job.company_id}`;

  const timeAgo = useMemo(() => {
    const d = new Date(job.first_seen_at);
    const now = new Date();
    const diffHours = Math.floor(
      (now.getTime() - d.getTime()) / (1000 * 60 * 60),
    );
    if (diffHours < 1) return "Just now";
    if (diffHours < 24) return `${diffHours}h ago`;
    const diffDays = Math.floor(diffHours / 24);
    return `${diffDays}d ago`;
  }, [job.first_seen_at]);

  const atsLabel = job.companies?.ats
    ? job.companies.ats.toUpperCase()
    : "ATS";

  const locationLabel =
    job.location_class === "eligible"
      ? "Eligible"
      : job.location_class === "restricted"
        ? "Restricted"
        : "Unknown";

  return (
    <article className="cyber-card">
      <div className="cyber-card-main">
        <div className="cyber-content">
          <div className="cyber-title-row">
            <div style={{ minWidth: 0 }}>
              <a
                href={safeJobUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cyber-job-title"
              >
                {job.title}
              </a>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: 8,
                  fontSize: 12,
                  color: "var(--text-secondary)",
                  marginTop: 3,
                }}
              >
                <strong
                  style={{ color: "var(--text-primary)", fontWeight: 500 }}
                >
                  {companyName}
                </strong>
                <span>·</span>
                <span>{job.location_raw || "Remote"}</span>
                <span>·</span>
                <span
                  style={{
                    fontFamily: "var(--font-mono), monospace",
                    fontSize: 11,
                    color: "var(--text-tertiary)",
                  }}
                >
                  {atsLabel} · {timeAgo}
                </span>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                flexShrink: 0,
              }}
            >
              <a
                href={safeJobUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
                style={{
                  background: "var(--surface-container-high)",
                  borderColor: "var(--border-subtle)",
                  color: "var(--text-primary)",
                  fontWeight: 500,
                  fontSize: 12,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 4,
                  textDecoration: "none",
                }}
              >
                <span>Apply</span>
                <svg
                  width="11"
                  height="11"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
              </a>

              <button
                type="button"
                className={`btn ${job.status === "saved" ? "btn-active" : ""}`}
                onClick={() =>
                  updateJobStatus(
                    job.id,
                    job.status === "saved" ? "new" : "saved",
                  )
                }
                title="Save (S)"
                style={{ padding: "5px 7px" }}
              >
                <svg
                  width="13"
                  height="13"
                  fill={job.status === "saved" ? "currentColor" : "none"}
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
                  />
                </svg>
              </button>

              <button
                type="button"
                className={`btn ${job.status === "applied" ? "btn-active" : ""}`}
                onClick={() =>
                  updateJobStatus(
                    job.id,
                    job.status === "applied" ? "new" : "applied",
                  )
                }
                title="Mark as Applied (A)"
                style={{
                  padding: "5px 7px",
                  color:
                    job.status === "applied"
                      ? "var(--status-emerald)"
                      : undefined,
                }}
              >
                <svg
                  width="13"
                  height="13"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </button>

              <button
                type="button"
                className={`btn ${job.status === "ignored" ? "btn-active" : ""}`}
                onClick={() =>
                  updateJobStatus(
                    job.id,
                    job.status === "ignored" ? "new" : "ignored",
                  )
                }
                title="Ignore"
                style={{
                  padding: "5px 7px",
                  color:
                    job.status === "ignored"
                      ? "var(--status-rose)"
                      : undefined,
                }}
              >
                <svg
                  width="13"
                  height="13"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
          </div>

          <div className="cyber-badges-row">
            <span className={`badge badge-${job.location_class}`}>
              {locationLabel}
            </span>

            <span
              className="badge"
              style={{
                fontFamily: "var(--font-mono), monospace",
                background: "var(--surface-container-high)",
                color: "var(--text-primary)",
                border: "1px solid var(--border-subtle)",
              }}
            >
              {job.match_score ?? 0}% match
            </span>

            {job.timezone_note && (
              <span
                className="badge"
                style={{
                  background: "rgba(56, 189, 248, 0.1)",
                  color: "var(--status-sky)",
                  border: "1px solid rgba(56, 189, 248, 0.25)",
                }}
              >
                {job.timezone_note}
              </span>
            )}

            <span className={`badge badge-${detectedLevel}`}>
              {detectedLevel}
            </span>

            {job.status !== "new" && (
              <span
                className="badge"
                style={{
                  background: "var(--primary-muted)",
                  color: "var(--primary)",
                  textTransform: "capitalize",
                }}
              >
                {job.status}
              </span>
            )}

            {job.description && (
              <button
                type="button"
                className="btn"
                onClick={() => setExpandedJobId(isExpanded ? null : job.id)}
                style={{
                  marginLeft: "auto",
                  fontSize: 11,
                  padding: "3px 8px",
                }}
              >
                {isExpanded ? "Hide details" : "Details"}
              </button>
            )}
          </div>
        </div>
      </div>

      {isExpanded && job.description && (
        <div
          style={{
            marginTop: 12,
            paddingTop: 12,
            borderTop: "1px solid var(--border-subtle)",
            fontSize: 13,
            color: "var(--text-secondary)",
            whiteSpace: "pre-wrap",
            lineHeight: 1.6,
          }}
        >
          {job.description}
        </div>
      )}
    </article>
  );
}
