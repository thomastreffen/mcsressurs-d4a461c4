- `job-attachments` is treated as private: stored public URLs are references only, resolved app-wide by `installPrivateStorageBridge` (src/lib/private-storage.ts) into 5-minute signed URLs and server-side via `_shared/storage-ref.ts` with the caller's client. Why: old direct links must not grant access while document links stay intact.

- Organization scope helpers only classify metadata and simulate an additional AND-guard; they never grant access or infer historical departments from employment. Why: current company/object RLS remains authoritative until an approved data-backed cutover.
