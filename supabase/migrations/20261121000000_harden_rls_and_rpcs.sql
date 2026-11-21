-- Migration: 20261121000000_harden_rls_and_rpcs.sql
-- Description: Remove unauthenticated anon write policies and restrict SECURITY DEFINER RPC execution.

-- 1. Drop overly permissive anon mutation policies (owner must be authenticated to mutate data)
drop policy if exists "Allow anon insert on companies" on companies;
drop policy if exists "Allow anon update on companies" on companies;
drop policy if exists "Allow anon update on jobs" on jobs;

-- 2. Restrict internal batch/maintenance SECURITY DEFINER RPCs to service_role only
revoke all on function claim_companies(int) from public, anon, authenticated;
grant execute on function claim_companies(int) to service_role;

revoke all on function claim_unnotified_jobs(integer) from public, anon, authenticated;
grant execute on function claim_unnotified_jobs(integer) to service_role;

revoke all on function cleanup_old_records() from public, anon, authenticated;
grant execute on function cleanup_old_records() to service_role;

-- 3. Restrict profile/rescore RPCs to authenticated owner and service_role (no anon execution)
revoke all on function rescore_jobs() from public, anon;
grant execute on function rescore_jobs() to authenticated, service_role;

revoke all on function update_profile_and_rescore(jsonb, boolean) from public, anon;
grant execute on function update_profile_and_rescore(jsonb, boolean) to authenticated, service_role;
