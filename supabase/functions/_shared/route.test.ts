import { describe, expect, it } from "vitest";
import { clarkeWrightRoute, routeLengthMeters, type CollectionPoint } from "./route.ts";

const depot = { lat: 19.9, lng: 99.2 };

const line: CollectionPoint[] = [
  { id: "P3", lat: 19.93, lng: 99.2 },
  { id: "P1", lat: 19.91, lng: 99.2 },
  { id: "P2", lat: 19.92, lng: 99.2 },
];

describe("clarkeWrightRoute (FR-06.01)", () => {
  it("จุดเรียงเป็นเส้นตรง ได้ระยะรวมเท่ากับการวิ่งไล่ตามลำดับ P1 P2 P3", () => {
    const byId = new Map(line.map((p) => [p.id, p]));
    const order = clarkeWrightRoute(depot, line).map((id) => byId.get(id)!);
    const best = routeLengthMeters(depot, [byId.get("P1")!, byId.get("P2")!, byId.get("P3")!]);
    expect(routeLengthMeters(depot, order)).toBeCloseTo(best, 3);
  });

  it("ทุกจุดที่ไม่ถูกลบอยู่ในเส้นทางครั้งเดียว", () => {
    const points: CollectionPoint[] = [
      { id: "A", lat: 19.91, lng: 99.21 },
      { id: "B", lat: 19.92, lng: 99.19 },
      { id: "C", lat: 19.905, lng: 99.22 },
      { id: "D", lat: 19.93, lng: 99.215 },
      { id: "E", lat: 19.915, lng: 99.18 },
    ];
    const order = clarkeWrightRoute(depot, points);
    expect([...order].sort()).toEqual(["A", "B", "C", "D", "E"]);
  });

  it("ไม่รวมจุดที่ถูกลบ (FR-06.03)", () => {
    const withDeleted = [...line, { id: "X", lat: 19.95, lng: 99.25, deleted: true }];
    expect(clarkeWrightRoute(depot, withDeleted)).not.toContain("X");
  });

  it("ไม่ยาวกว่าการไป-กลับทีละจุด", () => {
    const order = clarkeWrightRoute(depot, line);
    const byId = new Map(line.map((p) => [p.id, p]));
    const ordered = order.map((id) => byId.get(id)!);
    const separate = line.reduce((sum, p) => sum + routeLengthMeters(depot, [p]), 0);
    expect(routeLengthMeters(depot, ordered)).toBeLessThanOrEqual(separate);
  });

  it("จุดเดียวหรือไม่มีจุดคืนตามที่มี", () => {
    expect(clarkeWrightRoute(depot, [])).toEqual([]);
    expect(clarkeWrightRoute(depot, [line[0]])).toEqual(["P3"]);
  });
});
