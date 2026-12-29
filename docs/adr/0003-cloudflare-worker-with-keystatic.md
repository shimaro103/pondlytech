# ADR 0003 · Deploy เป็น Cloudflare Worker เพื่อรองรับ Keystatic

- วันที่: 2026-12-29
- สถานะ: ตกลงแล้ว (แทนที่ ADR 0001 ข้อ 3 และ 4)

## บริบท

ADR 0001 วางแผนโฮสต์เป็น Cloudflare Pages แบบ static ล้วน และให้ Keystatic เป็นงานระยะที่ 2 แต่ Keystatic ในโหมด GitHub ต้องมี server route (`/keystatic`, `/api/keystatic`) ซึ่ง static hosting ให้ไม่ได้ ทำให้ต้องมีส่วน server-side ตั้งแต่ MVP

## การตัดสินใจ

- Deploy เป็น **Cloudflare Worker** (`@astrojs/cloudflare`) ที่เสิร์ฟทั้งหน้า static ที่ prerender แล้วและ route ของ Keystatic
- Worker คือ deployment หลักที่ผูกโดเมน `pondlytech.com` เลิกใช้ `pondlytech.pages.dev`
- Keystatic ใช้ storage แบบ GitHub (repo `shimaro103/pondlytech`) สิทธิ์เขียนคุมที่ GitHub login ไม่เพิ่มชั้น Cloudflare Access
- Adapter ของ Cloudflare เปิดเฉพาะตอน production build เพื่อให้ `astro dev` รันบน Node ได้
- `/keystatic` กันการ index ด้วย `robots.txt` และ header `X-Robots-Tag` จาก middleware (ไฟล์ `_headers` ใช้กับ response ของ Worker ไม่ได้)

## ทางเลือกที่ไม่เลือก

- **Pages + static ล้วน, เขียนโพสต์เป็นไฟล์เอง:** เรียบง่ายกว่า แต่ไม่มีหลังบ้านให้เขียนผ่านเว็บ ซึ่งเป็นความต้องการหลัก
- **Keystatic โหมด local:** ไม่ต้องมี server แต่เขียนได้เฉพาะในเครื่องที่รัน dev

## ผลที่ตามมา

- Deploy ผ่าน GitHub Actions (`deploy.yml`) ต้องมี secret `CLOUDFLARE_API_TOKEN` ตอนนี้ปิด trigger ตอน push ไว้ชั่วคราว เหลือแค่กดเอง
- Keystatic ต้องมี GitHub App ผูกกับ repo ก่อนใช้งานบนเว็บจริงได้
- ขึ้นกับ Worker runtime: โค้ดฝั่ง server ต้องใช้ API ที่ Workers รองรับ
