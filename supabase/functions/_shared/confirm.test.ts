import { describe, expect, it } from "vitest";
import { validateConfirmation, type PointState } from "./confirm.ts";

const point: PointState = { lat: 19.913, lng: 99.216, deleted: false, confirmedInRound: false };
const nearby = { lat: 19.91315, lng: 99.216 };
const radius = 30;

describe("validateConfirmation (ADR-02)", () => {
  it("จัดเก็บแล้วในรัศมี บันทึกได้", () => {
    expect(validateConfirmation({ outcome: "collected", position: nearby }, point, radius)).toEqual({ ok: true });
  });

  it("จุดที่ถูกลบระหว่างรอบ ถูกปฏิเสธ (FR-03.04)", () => {
    const result = validateConfirmation({ outcome: "collected", position: nearby }, { ...point, deleted: true }, radius);
    expect(result).toEqual({ ok: false, error: "POINT_DELETED" });
  });

  it("ยืนยันซ้ำในรอบเดียวกัน ถูกปฏิเสธ (FR-03.03)", () => {
    const result = validateConfirmation(
      { outcome: "collected", position: nearby },
      { ...point, confirmedInRound: true },
      radius,
    );
    expect(result).toEqual({ ok: false, error: "ALREADY_CONFIRMED" });
  });

  it("ไม่สามารถจัดเก็บได้โดยไม่ระบุสาเหตุ ถูกปฏิเสธ (FR-04.02)", () => {
    const result = validateConfirmation({ outcome: "not_collected", reason: "  ", position: nearby }, point, radius);
    expect(result).toEqual({ ok: false, error: "REASON_REQUIRED" });
  });

  it("อยู่ไกลจากจุดเกินรัศมีและค่าเผื่อ ถูกปฏิเสธ", () => {
    const far = { lat: 19.914, lng: 99.216 };
    expect(validateConfirmation({ outcome: "collected", position: far }, point, radius)).toEqual({
      ok: false,
      error: "OUTSIDE_GEOFENCE",
    });
  });
});
