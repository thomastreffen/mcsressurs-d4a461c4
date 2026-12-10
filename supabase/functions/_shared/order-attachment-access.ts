/** A public token authorizes one exact stored object, never a filename search or a client path. */
export async function signOrderAttachment(admin: any, token: string, attachmentId: string) {
  const { data, error } = await admin.rpc("get_attachment_by_token", { _token: token, _attachment_id: attachmentId });
  if (error) return { status: 500, payload: { error: "attachment_lookup_failed" } };
  const att = Array.isArray(data) ? data[0] : data;
  if (!att?.file_path) return { status: 404, payload: { error: "Vedlegget finnes ikke eller er ikke tilgjengelig" } };
  const { data: signed, error: signError } = await admin.storage.from("order-form-attachments").createSignedUrl(att.file_path, 300);
  if (signError || !signed?.signedUrl) return { status: 500, payload: { error: "Kunne ikke generere lenke til autorisert vedlegg" } };
  return { status: 200, payload: { ok: true, signed_url: signed.signedUrl, file_name: att.file_name, mime_type: att.mime_type,
    file_size: att.file_size, resolved_path: att.file_path, expires_in: 300 } };
}