// แนะนำลำดับจุดด้วย Clarke-Wright Savings สำหรับรถหนึ่งคันต่อวัน (FR-06.01, BRL-06)
// ระยะใช้เส้นตรงจาก haversineMeters ตามขอบเขตใน SRS หัวข้อ 1.2

import { haversineMeters, type LatLng } from "./geo.ts";

export interface CollectionPoint extends LatLng {
  id: string;
  deleted?: boolean;
}

interface Saving {
  i: number;
  j: number;
  value: number;
}

function computeSavings(depot: LatLng, points: CollectionPoint[]): Saving[] {
  const fromDepot = points.map((p) => haversineMeters(depot, p));
  const savings: Saving[] = [];
  for (let i = 0; i < points.length; i += 1) {
    for (let j = i + 1; j < points.length; j += 1) {
      const value = fromDepot[i] + fromDepot[j] - haversineMeters(points[i], points[j]);
      savings.push({ i, j, value });
    }
  }
  // เรียงมากไปน้อย ถ้าเท่ากันเรียงตามลำดับจุด เพื่อให้ผลเหมือนเดิมทุกครั้ง
  return savings.sort((a, b) => b.value - a.value || a.i - b.i || a.j - b.j);
}

/** หมุนเส้นทางให้ x อยู่ปลายท้าย คืน null ถ้า x ไม่ได้อยู่ปลายใดปลายหนึ่ง */
function withTail(route: number[], x: number): number[] | null {
  if (route[route.length - 1] === x) return route;
  if (route[0] === x) return [...route].reverse();
  return null;
}

/** หมุนเส้นทางให้ x อยู่ปลายหัว คืน null ถ้า x ไม่ได้อยู่ปลายใดปลายหนึ่ง */
function withHead(route: number[], x: number): number[] | null {
  if (route[0] === x) return route;
  if (route[route.length - 1] === x) return [...route].reverse();
  return null;
}

/** ต่อเส้นทาง a (มีจุด i) กับ b (มีจุด j) ได้เมื่อ i และ j อยู่ปลายของเส้นทาง */
function joinAtEnds(a: number[], b: number[], i: number, j: number): number[] | null {
  const left = withTail(a, i);
  const right = withHead(b, j);
  return left && right ? [...left, ...right] : null;
}

/**
 * คืนรหัสจุดตามลำดับที่แนะนำ เริ่มและจบที่ depot
 * จุดที่ถูกลบไม่นำมาคำนวณ (FR-06.03)
 */
export function clarkeWrightRoute(depot: LatLng, input: CollectionPoint[]): string[] {
  const points = input.filter((p) => !p.deleted);
  if (points.length <= 1) return points.map((p) => p.id);

  const routeOf = new Map<number, number[]>();
  points.forEach((_, index) => routeOf.set(index, [index]));

  for (const { i, j } of computeSavings(depot, points)) {
    const a = routeOf.get(i);
    const b = routeOf.get(j);
    if (!a || !b || a === b) continue;
    const merged = joinAtEnds(a, b, i, j);
    if (!merged) continue;
    merged.forEach((index) => routeOf.set(index, merged));
  }

  const route = routeOf.get(0) ?? [];
  return route.map((index) => points[index].id);
}

/** ระยะรวมของเส้นทางที่เริ่มและจบที่ depot หน่วยเมตร */
export function routeLengthMeters(depot: LatLng, ordered: LatLng[]): number {
  if (ordered.length === 0) return 0;
  let total = haversineMeters(depot, ordered[0]);
  for (let k = 1; k < ordered.length; k += 1) {
    total += haversineMeters(ordered[k - 1], ordered[k]);
  }
  return total + haversineMeters(ordered[ordered.length - 1], depot);
}
