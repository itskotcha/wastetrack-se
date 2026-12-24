# ระบบติดตามรถขยะสำหรับองค์การบริหารส่วนตำบลแม่คะ อำเภอฝาง จังหวัดเชียงใหม่ (WasteTrack)

แอปพลิเคชันบนมือถือระบบปฏิบัติการ Android ที่ช่วยประชาชน พนักงานเก็บขยะ เจ้าหน้าที่หน้าเคาน์เตอร์ และหัวหน้าฝ่ายของ อบต.แม่คะ ติดตามตำแหน่งรถเก็บขยะแบบเรียลไทม์ ตรวจสอบสถานะจุดจัดเก็บ แนะนำเส้นทาง และจัดการปัญหาขยะบนแผนที่ชุดเดียวกัน

## 1. ภาพรวมโครงงาน

- รหัสทีม ENGSE601: T17
- ระบบทำอะไร (2–3 ประโยค): ระบบ **WasteTrack** เป็นแอปพลิเคชันบนโทรศัพท์เคลื่อนที่ระบบปฏิบัติการ Android (Mobile App) แบบรวมศูนย์เพียงช่องทางเดียว สำหรับติดตามตำแหน่งรถเก็บขยะด้วย GPS แบบเรียลไทม์ แสดงสถานะจุดจัดเก็บบนแผนที่โดยยืนยันผ่าน Geofencing และ Haversine Formula ร่วมกับการยืนยันของพนักงาน แนะนำเส้นทางเดินรถด้วยแนวคิด VRP และ Clarke-Wright Savings Algorithm รวมถึงรองรับแดชบอร์ดเชิงพื้นที่ การจัดการจุดถังขยะ การแจ้งปัญหาขยะ และการมอบหมายงานแก้ไขภายในแอปพลิเคชันเดียวกัน
- ผู้ใช้หลัก: ประชาชนในพื้นที่ 15 หมู่บ้าน (ใช้งานโดยไม่ต้องเข้าสู่ระบบ), พนักงานเก็บขยะ, เจ้าหน้าที่หน้าเคาน์เตอร์ และหัวหน้าฝ่าย
- หน่วยงานหรือผู้ใช้จริงที่ร่วมโครงงาน (ไม่ใส่ชื่อบุคคล): องค์การบริหารส่วนตำบลแม่คะ อำเภอฝาง จังหวัดเชียงใหม่ (บุคลากรและประชาชนในพื้นที่ 15 หมู่บ้าน รวมถึงผู้สูงอายุหรือผู้ที่ไม่ถนัดใช้เทคโนโลยี)
- สถานะตอนนี้ (Sprint และส่วนที่ทำเสร็จแล้ว): อยู่ในช่วง **Sprint 2–3** — จัดทำเอกสารความต้องการ (SRS ฉบับ 1.3, BR, FR, NFR, Use Case, RTM), เอกสารออกแบบ SDD ฉบับ 1.0 พร้อม openapi.yaml, Master Test Plan, V&V Profile, V&V Strategy และลงพื้นที่เก็บข้อมูลพิกัดจุดถังขยะเบื้องต้นแล้ว กำลังดำเนินการตั้งค่าฐานข้อมูล Supabase (RBAC/RLS) และพัฒนาโครงร่างแอปพลิเคชัน Flutter
- ระบบที่ deploy แล้ว (URL ถ้ายังไม่มี เขียนว่ายังไม่มี): ยังไม่มี (อยู่ระหว่างการพัฒนา Backend บน Supabase และแอปพลิเคชัน Android APK)

## 2. ทีมและหน้าที่

| สมาชิก | GitHub | บทบาทในโครงงาน | ฟีเจอร์หรือโมดูลที่รับผิดชอบ | งาน V&V ที่รับผิดชอบ |
|---|---|---|---|---|
| นางสาวกชพร วงศ์ใหญ่ | @itskotcha | หัวหน้าโครงงาน / Backend & Algorithm Developer | สถาปัตยกรรมระบบ ฐานข้อมูล และ RBAC/RLS; เข้าสู่ระบบ 3 บทบาท; ติดตามรถด้วย GPS แบบเรียลไทม์; Geofencing + Haversine และการยืนยันผลการจัดเก็บ; Tracking & Route Engine (Clarke-Wright Savings); การนำระบบขึ้นใช้งานและสำรองข้อมูล (FR-01 ถึง FR-04, FR-06) | ออกแบบและรัน Unit/Integration Test ฝั่ง Backend/Engine (TC-01, TC-02, TC-03, TC-05), ทดสอบสิทธิ์ RBAC/RLS เชิงลบ และรีวิว Pull Request |
| นางสาวดาวประกาย เสาร์สิงห์ | @dawprakai | Mobile & UI/UX Developer / QA Lead | วิเคราะห์กระบวนการและออกแบบ UI/UX (UCD); แผนที่สถานะจุดจัดเก็บ; แดชบอร์ดเชิงพื้นที่; การจัดการจุดถังขยะ; การมอบหมายงานและรายงานผลการแก้ไข; การแจ้งปัญหาขยะและหน้าจอเจ้าหน้าที่หน้าเคาน์เตอร์ (FR-05, FR-07 ถึง FR-11) | จัดทำ Test Case ระดับระบบ (TC-04, TC-06 ถึง TC-09), รัน Unit/System Test ฝั่ง Mobile App, นำการทดสอบ UAT กับผู้ใช้จริงในพื้นที่ และจัดทำคู่มือการใช้งาน |

- อาจารย์ที่ปรึกษาโครงงาน: อาจารย์นุรักษ์ ไชยศรี

## 3. เทคโนโลยีและการรันระบบ

- ภาษา เฟรมเวิร์ก และฐานข้อมูล: Flutter (Dart) บน Android ร่วมกับ `fl_chart`, Supabase (Auth, PostgREST, Edge Functions / TypeScript, Storage, Realtime), PostgreSQL และอัลกอริทึม GPS / Geofencing / Haversine Formula / VRP + Clarke-Wright Savings
- บริการภายนอกที่ระบบใช้ (เช่น อีเมล การเข้าสู่ระบบ แผนที่): Google Maps Platform (Maps SDK for Android, สำรองด้วย OpenStreetMap + Leaflet) และ Supabase Cloud
- สิ่งที่ต้องติดตั้งก่อน (เช่น Node.js 22, Docker): Flutter SDK, Android Studio / Android SDK (รองรับ API 26 ขึ้นไป), Git และ Deno / Supabase CLI (สำหรับ Edge Functions)

ติดตั้งและรันบนเครื่องตัวเอง

```bash
# 1. คัดลอกไฟล์ตั้งค่าตัวแปรสภาพแวดล้อม (เช่น SUPABASE_URL, SUPABASE_ANON_KEY, GOOGLE_MAPS_API_KEY)
cp .env.example .env

# 2. ดาวน์โหลดแพ็กเกจของ Flutter
flutter pub get

# 3. รันแอปพลิเคชันบน Emulator หรืออุปกรณ์ Android ที่เชื่อมต่อ
flutter run
```

รันชุดทดสอบ (ถ้ายังไม่มี เขียนว่ายังไม่มี)

```bash
# ตรรกะร่วมของ Edge Functions (supabase/functions/_shared) ต้องมี Node.js 22
npm ci
npm run lint        # ESLint ไม่ยอมให้มี warning
npm run typecheck   # TypeScript
npm test            # Vitest: Haversine, Geofence, Clarke-Wright, ตรวจผลยืนยัน และกรณีทดสอบ black-box ของ D10

# แอป Flutter (เมื่อย้ายโค้ดแอปเข้า repo)
flutter test
```

## 4. เอกสารของโครงงาน

| เอกสาร | ไฟล์ใน repo | ฉบับหรือสถานะ |
|---|---|---|
| แบบเสนอโครงงาน | [docs/srs/proposal.pdf](docs/srs/proposal.pdf) | ฉบับปรับขอบเขต (26 ต.ค. 2569) |
| SRS และ RTM | [docs/srs/](docs/srs/) | 1.3 (tag `srs-v1.3` — RTM มีคอลัมน์การออกแบบและรหัสกรณีทดสอบย่อย · ผลทบทวน CP1 ใน [docs/vv/cp1/](docs/vv/cp1/)) |
| เอกสารออกแบบ (SDD) | [docs/design/](docs/design/) | 1.0 (tag `sdd-v1.0` — `SDD-T17.docx`, `SDD-T17.pdf` และสเปก API [`openapi.yaml`](docs/design/openapi.yaml)) |
| V&V Profile | [docs/vv/00-vv-profile.md](docs/vv/00-vv-profile.md) | 1.1 (ส่งแล้ว) |
| V&V Strategy | [docs/vv/02-vv-strategy.md](docs/vv/02-vv-strategy.md) | 1.0 (ส่งแล้ว) |
| Master Test Plan | [docs/vv/cp2/master-test-plan.md](docs/vv/cp2/master-test-plan.md) | 1.0 (CP2) |
| กรณีทดสอบฟังก์ชันหลัก | [docs/vv/test-cases/](docs/vv/test-cases/) | 1.0 (D10) · 34 กรณี black-box ของ FR-01, FR-03, FR-04, FR-06, FR-08 |
| จุดตรวจ CP1–CP5 | [docs/vv/](docs/vv/) | CP1 ส่งแล้ว · CP2 ส่งแล้ว (ยังไม่ถึงกำหนด CP3–CP5) |

## 5. การทำงานร่วมกันและการแจ้งข้อบกพร่อง

- branch หลัก: `main`
- วิธีรวมโค้ด (เช่น ทำใน branch แยก เปิด pull request ให้เพื่อนรีวิวก่อน merge): แยกทำงานตามฟีเจอร์ใน branch ย่อย เปิด Pull Request บน GitHub ให้อีกคนในทีมตรวจสอบและรีวิวโค้ดก่อน merge เข้า `main` (บังคับตรวจละเอียด 2 คนสำหรับส่วน RBAC/RLS และ Geofencing)
- CI ที่รันทุก pull request (ถ้ายังไม่มี เขียนว่ายังไม่มี): GitHub Actions [`.github/workflows/lint.yml`](.github/workflows/lint.yml) รัน ESLint (`--max-warnings 0`), TypeScript type check และ Vitest ทุก pull request และทุก push ที่ `main` · ทุก pull request ใช้แม่แบบ [`.github/pull_request_template.md`](.github/pull_request_template.md) ผู้รีวิวติดป้ายความเห็น `[ต้องแก้]` `[ถาม]` `[เสนอ]` และ merge ได้เมื่อ CI ผ่านและไม่มี `[ต้องแก้]` ค้าง
- แจ้งข้อบกพร่อง: เปิด issue ติดป้าย `type:defect` กับป้ายความรุนแรงหนึ่งป้าย `severity:critical`, `severity:major` หรือ `severity:minor`
- รุ่นของเอกสาร: ใช้ git tag เช่น `srs-v1.2`, `srs-v1.3`, `sdd-v1.0`
