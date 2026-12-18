// ระยะเส้นตรงด้วย Haversine Formula (BRL-06, FR-03.01)
// ใช้ร่วมกันระหว่างการแนะนำเส้นทาง (route.ts) และการตรวจผลยืนยัน (confirm.ts)

export interface LatLng {
  lat: number;
  lng: number;
}

const EARTH_RADIUS_M = 6_371_000;

const toRadians = (degrees: number): number => (degrees * Math.PI) / 180;

export function isValidLatLng(p: LatLng): boolean {
  return (
    Number.isFinite(p.lat) &&
    Number.isFinite(p.lng) &&
    p.lat >= -90 &&
    p.lat <= 90 &&
    p.lng >= -180 &&
    p.lng <= 180
  );
}

/** ระยะเส้นตรงระหว่างพิกัดสองจุด หน่วยเมตร */
export function haversineMeters(a: LatLng, b: LatLng): number {
  if (!isValidLatLng(a) || !isValidLatLng(b)) {
    throw new RangeError("พิกัดไม่ถูกต้อง");
  }
  const dLat = toRadians(b.lat - a.lat);
  const dLng = toRadians(b.lng - a.lng);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(a.lat)) * Math.cos(toRadians(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * EARTH_RADIUS_M * Math.asin(Math.min(1, Math.sqrt(h)));
}

/** รถอยู่ภายในรัศมี Geofence ของจุดหรือไม่ (ขอบรัศมีนับว่าอยู่ภายใน) */
export function isInsideGeofence(vehicle: LatLng, point: LatLng, radiusM: number): boolean {
  if (!Number.isFinite(radiusM) || radiusM <= 0) {
    throw new RangeError("ค่ารัศมีต้องมากกว่า 0 เมตร");
  }
  return haversineMeters(vehicle, point) <= radiusM;
}
