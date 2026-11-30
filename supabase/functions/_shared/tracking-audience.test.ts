import { assertEquals } from "jsr:@std/assert@1";
import { resolveTrackingAudience } from "./tracking-audience.ts";

Deno.test("external sender can never pick internal audiences", () => {
  for (const r of ["technicians", "internal", "customer", undefined, "x"]) {
    const v = resolveTrackingAudience(r, false);
    assertEquals([v.audience, v.is_visible_to_customer, v.notify_technicians], ["customer", true, false]);
  }
});
Deno.test("internal to technicians is hidden from orderer and notifies", () => {
  const v = resolveTrackingAudience("technicians", true);
  assertEquals([v.is_visible_to_customer, v.visibility, v.notify_technicians], [false, "internal", true]);
});
Deno.test("internal only is hidden and never notifies", () => {
  const v = resolveTrackingAudience("internal", true);
  assertEquals([v.is_visible_to_customer, v.visibility, v.notify_technicians], [false, "internal", false]);
});
Deno.test("internal default is customer-visible", () => {
  assertEquals(resolveTrackingAudience(undefined, true).audience, "customer");
});
