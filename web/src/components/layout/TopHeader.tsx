"use client";

import React from "react";
import { useDashboard } from "@/hooks/useDashboard";

export function TopHeader() {
  const { userEmail, fetchAllFromSupabase, companies, runs, isConfigured } =
    useDashboard();

  const activeCompaniesCount = companies.filter((c) => c.active).length;
  const lastRun = runs[0];
  const lastRunLabel = lastRun?.started_at
    ? new Date(lastRun.started_at).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      })
    : "No runs";

  return (
    <header className="top-telemetry-header">
      <div className="header-status-cluster">
        <div className="status-indicator-pill">
          <span
            className="telemetry-pulse-dot"
            style={{
              background: isConfigured
                ? "var(--status-emerald)"
                : "var(--status-amber)",
            }}
          />
          <span>{isConfigured ? "Supabase Connected" : "Demo Data"}</span>
        </div>
        <span className="header-divider">/</span>
        <span style={{ color: "var(--text-secondary)" }}>
          <strong style={{ color: "var(--text-primary)", fontWeight: 500 }}>
            {activeCompaniesCount}
          </strong>{" "}
          active sources
        </span>
        <span className="header-divider">/</span>
        <span
          style={{
            color: "var(--text-secondary)",
            fontFamily: "var(--font-mono), monospace",
            fontSize: 11,
          }}
        >
          Last run: {lastRunLabel}
        </span>
      </div>

      <div className="header-utility-cluster">
        <button
          type="button"
          className="command-bar-hint"
          onClick={() => {
            const input = document.querySelector(
              'input[type="text"]',
            ) as HTMLInputElement | null;
            if (input) input.focus();
          }}
          title="Focus search"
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
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <span>Search</span>
          <span className="kbd-badge">⌘K</span>
        </button>

        <button
          type="button"
          className="btn"
          onClick={() => fetchAllFromSupabase()}
          title="Refresh data"
          style={{ padding: "5px 8px" }}
        >
          <svg
            width="14"
            height="14"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
            />
          </svg>
        </button>

        <div className="user-identity-pill">
          <span
            className="user-avatar-dot"
            style={{
              background: userEmail
                ? "var(--status-emerald)"
                : "var(--text-tertiary)",
            }}
          />
          <span>{userEmail || "Read-only guest"}</span>
        </div>
      </div>
    </header>
  );
}
