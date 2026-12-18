import { describe, expect, it } from "vitest";
import { haversineMeters, isInsideGeofence } from "./geo.ts";

// พิกัดตัวอย่างในพื้นที่ ต.แม่คะ อ.ฝาง (ใช้ทดสอบระยะเท่านั้น)
const office = { lat: 19.9123, lng: 99.2156 };

describe("haversineMeters", () => {
  it("ระยะจากจุดเดิมเป็น 0", () => {
    expect(haversineMeters(office, office)).toBe(0);
  });

  it("ละติจูดต่างกัน 0.001 องศา ได้ประมาณ 111 เมตร", () => {
    const north = { lat: office.lat + 0.001, lng: office.lng };
    expect(haversineMeters(office, north)).toBeCloseTo(111.2, 0);
  });

  it("ปฏิเสธพิกัดนอกช่วง", () => {
    expect(() => haversineMeters(office, { lat: 95, lng: 0 })).toThrow(RangeError);
  });
});

describe("isInsideGeofence (FR-03.01)", () => {
  const point = { lat: 19.913, lng: 99.216 };

  it("อยู่ห่าง 20 เมตร รัศมี 30 เมตร นับว่าอยู่ภายใน", () => {
    const vehicle = { lat: point.lat + 0.00018, lng: point.lng };
    expect(isInsideGeofence(vehicle, point, 30)).toBe(true);
  });

  it("อยู่ห่าง 45 เมตร รัศมี 30 เมตร นับว่าอยู่ภายนอก", () => {
    const vehicle = { lat: point.lat + 0.0004, lng: point.lng };
    expect(isInsideGeofence(vehicle, point, 30)).toBe(false);
  });

  it("ปฏิเสธรัศมีที่ไม่มากกว่า 0", () => {
    expect(() => isInsideGeofence(point, point, 0)).toThrow(RangeError);
  });
});
