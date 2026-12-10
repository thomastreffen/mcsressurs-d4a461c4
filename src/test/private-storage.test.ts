import { describe, it, expect } from "vitest";
import { parseLegacyStorageUrl } from "@/lib/private-storage";
import { ownStorageLocation } from "../../supabase/functions/_shared/storage-ref";

const o = "https://proj.supabase.co";
describe("former public attachment links", () => {
  it("recognises only this project's job-attachments public URLs", () => {
    expect(parseLegacyStorageUrl(`${o}/storage/v1/object/public/job-attachments/ev/fil%20a.pdf`, o)).toEqual({ bucket: "job-attachments", path: "ev/fil a.pdf" });
    expect(parseLegacyStorageUrl(`https://evil.test/storage/v1/object/public/job-attachments/x.pdf`, o)).toBeNull();
    expect(parseLegacyStorageUrl(`${o}/storage/v1/object/public/company-assets/logo.png`, o)).toBeNull();
    expect(parseLegacyStorageUrl(`${o}/storage/v1/object/public/job-attachments/..%2Fx`, o)).toBeNull();
  });
  it("server downloads own storage via the authorized client, never anonymous fetch", () => {
    expect(ownStorageLocation(`${o}/storage/v1/object/public/job-attachments/a/b.pdf`, o)).toEqual({ bucket: "job-attachments", path: "a/b.pdf" });
    expect(ownStorageLocation(`https://other.test/storage/v1/object/public/job-attachments/a.pdf`, o)).toBeNull();
  });
});
