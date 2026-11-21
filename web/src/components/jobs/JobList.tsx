"use client";

import React from "react";
import { useDashboard } from "@/hooks/useDashboard";
import { TelemetryStatCards } from "./TelemetryStatCards";
import { JobFilters } from "./JobFilters";
import { JobCard } from "./JobCard";

export function JobList() {
  const {
    jobs,
    filteredJobs,
    companies,
    companyFilter,
    locFilter,
    setLocFilter,
    minScore,
    setMinScore,
    search,
    setSearch,
  } = useDashboard();

  const selectedCompany = companies.find((c) => String(c.id) === companyFilter);
  const companyJobsCount =
    companyFilter !== "all"
      ? jobs.filter((j) => String(j.company_id) === companyFilter).length
      : 0;

  return (
    <section>
      {/* 4 Telemetry Stat KPI Cards (DESIGN.md Section 4.3) */}
      <TelemetryStatCards />

      {/* Primary Toolbar & Filters */}
      <JobFilters />

      {filteredJobs.length === 0 ? (
        <div
          className="card"
          style={{
            padding: "32px 24px",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 12,
          }}
        >
          {companyJobsCount > 0 ? (
            <>
              <div
                style={{
                  fontSize: 15,
                  fontWeight: 600,
                  color: "var(--text)",
                }}
              >
                {companyJobsCount} roles from{" "}
                <span style={{ color: "var(--accent)" }}>
                  {selectedCompany?.name || "this company"}
                </span>{" "}
                are hidden by current filters.
              </div>
              <p
                style={{
                  color: "var(--muted)",
                  fontSize: 13,
                  maxWidth: 540,
                  lineHeight: 1.6,
                }}
              >
                Filtered out by <strong>Location ({locFilter})</strong> and/or{" "}
                <strong>Min Score ({minScore})</strong>.
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  setLocFilter("all");
                  setMinScore(0);
                  setSearch("");
                }}
                style={{ marginTop: 4, padding: "7px 14px" }}
              >
                Show All {companyJobsCount} Roles
              </button>
            </>
          ) : (
            <>
              <div style={{ color: "var(--muted)", fontSize: 13 }}>
                No roles match the current filters.
              </div>
              {(locFilter !== "all" || minScore > 0 || search.trim() !== "") && (
                <button
                  type="button"
                  className="btn"
                  onClick={() => {
                    setLocFilter("all");
                    setMinScore(0);
                    setSearch("");
                  }}
                  style={{ fontSize: 13, padding: "6px 14px" }}
                >
                  Reset Filter (Location: All & Min Score: 0)
                </button>
              )}
            </>
          )}
        </div>
      ) : (
        filteredJobs.map((job) => <JobCard key={job.id} job={job} />)
      )}
    </section>
  );
}

