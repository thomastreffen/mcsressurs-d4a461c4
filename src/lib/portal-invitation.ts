export const INVITATION_STORAGE_KEY = "mcs-portal-invitation";
const TOKEN = /^[a-f0-9]{64}$/;

/** Reads the invitation from the URL fragment (never sent to servers) and keeps it for the sign-in round trip in this browser until accepted; useless without the bound e-mail. */
export function readInvitationToken(hash: string, store: Pick<Storage, "getItem" | "setItem">): string | null {
  const fromHash = new URLSearchParams(hash.replace(/^#/, "")).get("invitation");
  if (fromHash && TOKEN.test(fromHash)) { store.setItem(INVITATION_STORAGE_KEY, fromHash); return fromHash; }
  const stored = store.getItem(INVITATION_STORAGE_KEY);
  return stored && TOKEN.test(stored) ? stored : null;
}
