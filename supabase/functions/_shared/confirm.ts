// ตรวจผลยืนยันการจัดเก็บก่อนบันทึก ใน Edge Function confirm-collection (ADR-02)
// FR-03.04 จุดที่ถูกลบ · FR-04.02 ต้องมีสาเหตุ · FR-03.03 ไม่บันทึกซ้ำในรอบเดียวกัน

import { isInsideGeofence, type LatLng } from "./geo.ts";

export type Outcome = "collected" | "not_collected";

export type ConfirmError =
  | "POINT_DELETED"
  | "OUTSIDE_GEOFENCE"
  | "ALREADY_CONFIRMED"
  | "REASON_REQUIRED";

export interface ConfirmRequest {
  outcome: Outcome;
  reason?: string;
  position: LatLng;
}

export interface PointState extends LatLng {
  deleted: boolean;
  confirmedInRound: boolean;
}

export type ConfirmResult = { ok: true } | { ok: false; error: ConfirmError };

/** เกินรัศมีได้เล็กน้อยเพราะพนักงานอาจกดยืนยันหลังรถเริ่มออกจากจุด */
export const CONFIRM_TOLERANCE_M = 15;

export function validateConfirmation(
  request: ConfirmRequest,
  point: PointState,
  radiusM: number,
): ConfirmResult {
  if (point.deleted) return { ok: false, error: "POINT_DELETED" };
  if (point.confirmedInRound) return { ok: false, error: "ALREADY_CONFIRMED" };
  if (request.outcome === "not_collected" && !request.reason?.trim()) {
    return { ok: false, error: "REASON_REQUIRED" };
  }
  if (!isInsideGeofence(request.position, point, radiusM + CONFIRM_TOLERANCE_M)) {
    return { ok: false, error: "OUTSIDE_GEOFENCE" };
  }
  return { ok: true };
}
