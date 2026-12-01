import { describe, it, expect, vi } from "vitest";
import { resolveOrderRecipients, dedupeOrderRecipients, deliveryOutcome, type OrderRecipient } from "../../supabase/functions/_shared/order-recipient-selection";
const people: OrderRecipient[] = [
  { id:"customer", name:"Eirik Oseth", email:"eirik@example.no", user_id:"eirik", technician_id:null, participant_type:"customer", auto_roles:["bestiller"], is_active:true },
  { id:"stian", name:"Stian Fosse", email:"stian@example.no", user_id:"s", technician_id:"t1", participant_type:"technician", is_active:true },
  { id:"marcus", name:"Marcus Bogen Østenengen", email:"marcus@example.no", user_id:"m", technician_id:"t2", participant_type:"technician", is_active:true },
  { id:"thomas", name:"Thomas Treffen", email:"thomas@example.no", user_id:"thomas", technician_id:null, participant_type:"internal_user", is_active:true },
];
const select = (customer=false, technicians=false, internal_participant_ids:string[]=[]) => ({customer,technicians,internal_participant_ids});
describe("one canonical order message, explicit recipient intent", () => {
  it("customer + Stian + Marcus is one shared selection", () => { expect(resolveOrderRecipients(select(true,true), people,["t1","t2"],true,true)).toMatchObject({ids:["customer","stian","marcus"],shared:true,notifyTechnicians:true}); });
  it("technicians alone stays internal", () => { expect(resolveOrderRecipients(select(false,true), people,["t1","t2"],true,false)).toMatchObject({ids:["stian","marcus"],shared:false}); });
  it("internal participant alone stays internal", () => { expect(resolveOrderRecipients(select(false,false,["thomas"]),people,[],true,false)).toMatchObject({ids:["thomas"],shared:false,notifyTechnicians:false}); });
  it("no technicians gives an explicit unaddressed outcome", () => { expect(resolveOrderRecipients(select(false,true), people,[],true,false)).toMatchObject({ids:[],noAssignee:true}); });
  it("customer sharing requires separate confirmation", () => { expect(() => resolveOrderRecipients(select(true,true),people,["t1"],true,false)).toThrow("customer_share_confirmation_required"); });
  it("external requester cannot select recipients", () => { expect(() => resolveOrderRecipients(select(true,true),people,["t1"],false,true)).toThrow("recipient_selection_forbidden"); });
  it.each(["foreign","customer","stian"])("rejects client-selected internal recipient %s", id => { expect(() => resolveOrderRecipients(select(false,false,[id]),people,["t1"],true,false)).toThrow("invalid_recipient"); });
  it("removed participants are rejected", () => { expect(() => resolveOrderRecipients(select(false,false,["thomas"]),people.map(p => ({...p,is_active:p.id!=="thomas"})),[],true,false)).toThrow("invalid_recipient"); });
  it("new technician never enters a previously frozen selection", () => { const frozen=resolveOrderRecipients(select(false,true),people,["t1"],true,false).ids; expect(frozen).toEqual(["stian"]); expect(frozen).not.toContain("marcus"); });
  it("same mailbox and self do not receive duplicate notifications", async () => { const send=vi.fn(async(_email: string | null)=>({ok:true,status:202})); const dup={...people[1],id:"other",participant_type:"internal_user",technician_id:null}; for(const p of dedupeOrderRecipients([...people,dup],"thomas")) await send(p.email); expect(send).toHaveBeenCalledTimes(3); expect(send.mock.calls.map(c=>c[0])).toEqual(["eirik@example.no","stian@example.no","marcus@example.no"]); });
  it("202 is acceptance, uncertain sends cannot be replayed as definite failure", () => { expect(deliveryOutcome({ok:true,status:202})).toBe("accepted"); expect(deliveryOutcome({ok:false,status:503})).toBe("unknown"); expect(deliveryOutcome({ok:false,status:null,reason:"network_error"})).toBe("unknown"); expect(deliveryOutcome({ok:false,status:403})).toBe("failed"); });
});