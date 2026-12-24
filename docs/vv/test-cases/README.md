# กรณีทดสอบฟังก์ชันหลัก (D10)

- ทีม T17 · WasteTrack · ฉบับ 1.0 · 25 ธ.ค. 2569
- ฐานการทดสอบ: SRS ฉบับ 1.3 (tag `srs-v1.3`) · SDD ฉบับ 1.0 · `docs/design/openapi.yaml` · Master Test Plan `docs/vv/cp2/master-test-plan.md`
- ผู้จัดทำ: กชพร วงศ์ใหญ่ · ดาวประกาย เสาร์สิงห์

## ความต้องการที่เลือกและเหตุผล

เลือก 5 กลุ่มจากความเสี่ยงสูงสุดใน Master Test Plan หัวข้อ 5 และส่วนที่ V&V Strategy กำหนดเป็น integrity level 3

| กลุ่ม | ความต้องการ | เทคนิค | ไฟล์ | จำนวนกรณี |
|---|---|---|---|---|
| Geofence | FR-03.01, FR-03.04 | boundary value analysis + equivalence partitioning | [TC-02-geofence.md](TC-02-geofence.md) | 9 |
| ยืนยันผลการจัดเก็บ | FR-03.03, FR-04.01, FR-04.02, FR-04.03 | decision table | [TC-02-confirm.md](TC-02-confirm.md) | 7 |
| แนะนำเส้นทาง | FR-06.03, FR-06.04 | equivalence partitioning | [TC-03-route.md](TC-03-route.md) | 5 |
| สิทธิ์ตามบทบาท | FR-01.02, FR-01.05, FR-01.06 | decision table + equivalence partitioning | [TC-05-access.md](TC-05-access.md) | 8 |
| แจ้งปัญหาขยะ | FR-08.04 | equivalence partitioning | [TC-06-report.md](TC-06-report.md) | 5 |

รวม 34 กรณี ทุกความต้องการที่เลือกมีอย่างน้อย 1 กรณี และอ้างกลับในคอลัมน์ "กรณีทดสอบ" ของ RTM ใน SRS ฉบับ 1.3

## การตั้งรหัส

- `TC-NN` คือชุดทดสอบเดิมใน SRS (TC-01 ถึง TC-09)
- `TC-NN.MM` คือกรณีทดสอบย่อยในชุดนั้น เช่น `TC-02.03` คือกรณีที่ 3 ของชุด TC-02 รหัสไม่ใช้ซ้ำแม้ลบกรณีออก
- คอลัมน์ "รัน" บอกว่ารันอย่างไร: `vitest` = รันอัตโนมัติใน `supabase/functions/_shared/blackbox.test.ts` (ชื่อ test ขึ้นต้นด้วยรหัส TC) ผ่าน CI ทุก pull request · `API` = ยิงด้วย Bruno ตาม `openapi.yaml` บนโปรเจกต์ Supabase สำหรับทดสอบ · `มือ` = ทดสอบบนโทรศัพท์ Android

## ค่าตั้งต้นที่ใช้ในกรณีทดสอบ

| ค่า | ใช้ | ที่มา |
|---|---|---|
| รัศมี Geofence | 30 ม. | ค่าเริ่มในตาราง settings (SDD 4.3) ประเด็นค้างข้อ 01 ใน SRS ถ้าทีมเปลี่ยนค่า ให้คำนวณพิกัดใน TC-02-geofence ใหม่ |
| ค่าเผื่อฝั่งเซิร์ฟเวอร์ | 15 ม. | `CONFIRM_TOLERANCE_M` ใน `confirm.ts` (ADR-03) |
| จุดทดสอบ P | 19.91700000, 99.21000000 | จุดสมมุติใน ต.แม่คะ ไม่ใช่จุดจริงของ อบต. |
| บัญชีทดสอบ | `worker1`, `counter1`, `head1` | สร้างในโปรเจกต์ทดสอบเท่านั้น ไม่ใช้บัญชีจริง |

พิกัดที่ห่างจาก P ไปทางเหนือ d เมตร คำนวณจาก ละติจูด = 19.917 + d / 111194.93 ปัดลงที่ทศนิยม 8 ตำแหน่ง และตรวจระยะด้วย `haversineMeters` แล้ว

## สรุปผลการรัน

ผลการรันแต่ละรอบบันทึกใน CP3 ตามแม่แบบรายงานข้อบกพร่อง กรณีที่ไม่ผ่านเปิด issue ป้าย `type:defect` พร้อม `severity:*` และอ้างรหัสกรณีทดสอบ
