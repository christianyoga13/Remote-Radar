"use client";

import React, { useMemo } from "react";
import { useDashboard } from "@/hooks/useDashboard";

export function TelemetryStatCards() {
  const { jobs, companies, runs, profile } = useDashboard();

  const stats = useMemo(() => {
    const totalJobs = jobs.length;
    const eligibleJobs = jobs.filter((j) => j.location_class === "eligible");
    const highMatchJobs = jobs.filter(
      (j) =>
        j.location_class !== "restricted" &&
        (j.match_score ?? 0) >= profile.min_score,
    );
    const activeCompanies = companies.filter((c) => c.active);
    const failingCompanies = companies.filter((c) => c.fail_count > 0);

    const lastRun = runs[0];
    const lastRunTime = lastRun?.started_at
      ? new Date(lastRun.started_at).toLocaleString([], {
          month: "short",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        })
      : "No runs yet";

    const eligibleRatio =
      totalJobs > 0 ? Math.round((eligibleJobs.length / totalJobs) * 100) : 0;

    return {
      totalJobs,
      eligibleCount: eligibleJobs.length,
      eligibleRatio,
      highMatchCount: highMatchJobs.length,
      activeCompaniesCount: activeCompanies.length,
      totalCompaniesCount: companies.length,
      failingCompaniesCount: failingCompanies.length,
      lastRunTime,
      lastRunNewJobs: lastRun?.jobs_new ?? 0,
      lastRunFailed: lastRun?.companies_failed ?? 0,
    };
  }, [jobs, companies, runs, profile.min_score]);

  return (
    <div className="telemetry-grid">
      <div className="telemetry-card">
        <div className="telemetry-card-header">
          <span className="telemetry-card-title">Open Roles</span>
          <span className="telemetry-card-badge">
            {stats.highMatchCount} &ge; {profile.min_score} pts
          </span>
        </div>
        <div className="telemetry-card-metric">{stats.totalJobs}</div>
        <div className="telemetry-card-footer">
          <span>Tracked across active sources</span>
        </div>
      </div>

      <div className="telemetry-card">
        <div className="telemetry-card-header">
          <span className="telemetry-card-title">Eligible (ID / Global)</span>
          <span
            className="telemetry-card-badge"
            style={{ color: "var(--status-emerald)" }}
          >
            {stats.eligibleRatio}% of open
          </span>
        </div>
        <div
          className="telemetry-card-metric"
          style={{ color: "var(--status-emerald)" }}
        >
          {stats.eligibleCount}
        </div>
        <div className="telemetry-card-footer">
          <span>Worldwide, APAC, or Indonesia</span>
        </div>
      </div>

      <div className="telemetry-card">
        <div className="telemetry-card-header">
          <span className="telemetry-card-title">Active Companies</span>
          <span
            className="telemetry-card-badge"
            style={{
              color:
                stats.failingCompaniesCount > 0
                  ? "var(--status-amber)"
                  : "var(--text-secondary)",
            }}
          >
            {stats.failingCompaniesCount} with errors
          </span>
        </div>
        <div className="telemetry-card-metric">
          {stats.activeCompaniesCount}
          <small> / {stats.totalCompaniesCount}</small>
        </div>
        <div className="telemetry-card-footer">
          <span>Monitored ATS endpoints</span>
        </div>
      </div>

      <div className="telemetry-card">
        <div className="telemetry-card-header">
          <span className="telemetry-card-title">Latest Batch Run</span>
          <span
            className="telemetry-card-badge"
            style={{
              color:
                stats.lastRunFailed > 0
                  ? "var(--status-rose)"
                  : "var(--text-secondary)",
            }}
          >
            {stats.lastRunFailed > 0
              ? `${stats.lastRunFailed} failed`
              : "Healthy"}
          </span>
        </div>
        <div className="telemetry-card-metric" style={{ fontSize: 18 }}>
          {stats.lastRunTime}
        </div>
        <div className="telemetry-card-footer">
          <span>{stats.lastRunNewJobs} new jobs ingested</span>
        </div>
      </div>
    </div>
  );
}
