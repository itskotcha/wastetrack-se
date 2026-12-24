// กรณีทดสอบ black-box ของ D10 (docs/vv/test-cases/) ชื่อ test ขึ้นต้นด้วยรหัส TC
import { describe, expect, it } from "vitest";
import { haversineMeters, isInsideGeofence, type LatLng } from "./geo.ts";
import { validateConfirmation, type ConfirmRequest, type PointState } from "./confirm.ts";
import { clarkeWrightRoute, type CollectionPoint } from "./route.ts";

const P: LatLng = { lat: 19.917, lng: 99.21 };
const R = 30;
const north = (lat: number): LatLng => ({ lat, lng: 99.21 });

describe("TC-02 Geofence: boundary value (FR-03.01)", () => {
  const cases: [string, number, boolean][] = [
    ["TC-02.01 ระยะ 0 ม.", 19.917, true],
    ["TC-02.02 ระยะ 29 ม.", 19.9172608, true],
    ["TC-02.03 ระยะ 30 ม. ขอบรัศมี", 19.91726979, true],
    ["TC-02.04 ระยะ 31 ม.", 19.91727878, false],
  ];
  it.each(cases)("%s", (_name, lat, inside) => {
    expect(isInsideGeofence(north(lat), P, R)).toBe(inside);
  });

  it("ข้อมูลทดสอบห่างจาก P ตามที่ระบุ", () => {
    expect(haversineMeters(P, north(19.91726979))).toBeCloseTo(30, 2);
    expect(haversineMeters(P, north(19.91741368))).toBeCloseTo(46, 2);
  });

  it("TC-02.07 ละติจูด 91 ถูกปฏิเสธ", () => {
    expect(() => isInsideGeofence({ lat: 91, lng: 99.21 }, P, R)).toThrow(RangeError);
  });

  it("TC-02.08 รัศมี 0 ถูกปฏิเสธ", () => {
    expect(() => isInsideGeofence(P, P, 0)).toThrow(RangeError);
  });
});

describe("TC-02 ยืนยันผล: decision table (FR-03.03, FR-03.04, FR-04.01–FR-04.03)", () => {
  const active: PointState = { ...P, deleted: false, confirmedInRound: false };
  const near = north(19.91708993); // 10 ม.
  const collected: ConfirmRequest = { outcome: "collected", position: near };

  it("TC-02.05 ระยะ 45 ม. อยู่ในค่าเผื่อ รับผล", () => {
    expect(validateConfirmation({ ...collected, position: north(19.91740469) }, active, R)).toEqual({ ok: true });
  });

  it("TC-02.06 / TC-02.14 ระยะ 46 ม. เกินค่าเผื่อ", () => {
    expect(validateConfirmation({ ...collected, position: north(19.91741368) }, active, R)).toEqual({
      ok: false,
      error: "OUTSIDE_GEOFENCE",
    });
  });

  it("TC-02.10 R1 จัดเก็บแล้ว ในรัศมี", () => {
    expect(validateConfirmation(collected, active, R)).toEqual({ ok: true });
  });

  it("TC-02.11 R2 ไม่สามารถจัดเก็บได้ มีสาเหตุ", () => {
    const req: ConfirmRequest = { outcome: "not_collected", reason: "รถจอดขวางทางเข้า", position: near };
    expect(validateConfirmation(req, active, R)).toEqual({ ok: true });
  });

  it.each([
    ["TC-02.12 ไม่มีสาเหตุ", undefined],
    ["TC-02.13 สาเหตุเป็นช่องว่าง", "   "],
  ])("%s R3", (_name, reason) => {
    const req: ConfirmRequest = { outcome: "not_collected", reason, position: near };
    expect(validateConfirmation(req, active, R)).toEqual({ ok: false, error: "REASON_REQUIRED" });
  });

  it("TC-02.15 R5 ยืนยันแล้วในรอบนี้", () => {
    expect(validateConfirmation(collected, { ...active, confirmedInRound: true }, R)).toEqual({
      ok: false,
      error: "ALREADY_CONFIRMED",
    });
  });

  it("TC-02.16 R6 จุดถูกลบ (FR-03.04)", () => {
    expect(validateConfirmation(collected, { ...active, deleted: true }, R)).toEqual({
      ok: false,
      error: "POINT_DELETED",
    });
  });
});

describe("TC-03 แนะนำเส้นทาง: equivalence partitioning (FR-06.03)", () => {
  const D: LatLng = { lat: 19.91, lng: 99.2 };
  const pts: CollectionPoint[] = [
    { id: "A1", lat: 19.912, lng: 99.2 },
    { id: "A2", lat: 19.914, lng: 99.2 },
    { id: "A3", lat: 19.916, lng: 99.2 },
    { id: "A4", lat: 19.914, lng: 99.203 },
  ];

  it("TC-03.01 ทุกจุดใช้งานอยู่ อยู่ในเส้นทางจุดละครั้ง", () => {
    expect([...clarkeWrightRoute(D, pts)].sort()).toEqual(["A1", "A2", "A3", "A4"]);
  });

  it("TC-03.02 จุดที่ถูกลบไม่อยู่ในเส้นทาง", () => {
    const input = pts.map((p) => (p.id === "A2" ? { ...p, deleted: true } : p));
    expect([...clarkeWrightRoute(D, input)].sort()).toEqual(["A1", "A3", "A4"]);
  });

  it("TC-03.03 ทุกจุดถูกลบ ได้เส้นทางว่าง", () => {
    expect(clarkeWrightRoute(D, pts.map((p) => ({ ...p, deleted: true })))).toEqual([]);
  });
});
