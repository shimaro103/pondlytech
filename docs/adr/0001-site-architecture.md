# ADR 0001 · โครงสร้างเว็บ pondlytech.com

- วันที่: 2026-12-28
- สถานะ: ตกลงแล้ว (ข้อ 3, 4 ถูกแทนที่ด้วย [ADR 0003](0003-cloudflare-worker-with-keystatic.md); เรื่อง hreflang ถูกแทนที่ด้วยข้อ "ผลที่ตามมา" ด้านล่าง)

## บริบท

Polly ต้องการเว็บ blog ส่วนตัว pondlytech.com แบบเรียบง่าย รองรับ SEO/GEO/AEO เนื้อหา 3 ภาษา (EN หลัก, TH, 中文) มีหลังบ้านสำหรับเขียนโพสต์ โฮสต์ฟรีบน Cloudflare ผ่าน GitHub และมีโซเชียลลิงก์ Pondly (ไม่รวม GitHub)

## การตัดสินใจ

1. **Astro 7 แบบ static + MDX content collections + Tailwind v4** — build เป็น HTML ล้วน เร็ว ตรงความต้องการ SEO และเหมือน ref poteto.fyi
2. **i18n 3 ภาษา**: `en` เป็น default, URL prefix ทุกภาษา (`/en/`, `/th/`, `/zh/`) ผูกโพสต์ด้วย `translationKey` เพื่อ hreflang
3. **โฮสต์** _(superseded โดย ADR 0003)_: Cloudflare Pages ผ่าน GitHub repo `shimaro103/pondlytech` (public) โดยย้าย DNS ของ pondlytech.com ไป Cloudflare
4. **หลังบ้าน** _(superseded โดย ADR 0003)_: Keystatic (ระยะที่ 2 หลังเว็บ static ขึ้น) เขียนโพสต์ผ่าน `/keystatic` บันทึกลง GitHub
5. **ดีไซน์**: editorial มินิมอลแบบ poteto.fyi + pixel accent สไตล์เกมยุคก่อน, ไม่มี layout ตาราง

## ผลที่ตามมา

- โพสต์เก็บเป็นโฟลเดอร์ `src/content/posts/<lang>/<slug>/` มี `index.yaml` (metadata) กับ `body.mdx` (เนื้อหา) ตามรูปแบบของ Keystatic
- hreflang alternate ใส่เฉพาะ Locale ที่มีฉบับจริง (ไม่ชี้ไปหน้า 404) `x-default` ชี้ EN ถ้ามี ถ้าไม่มีชี้ฉบับไทย และ canonical ชี้ที่ `https://pondlytech.com`
- ภาษาไทยเป็น Source post เสมอ EN/中文 เป็น Translation ถ้า Source post เป็น draft ทุก Translation ถูกซ่อนด้วย
- การเพิ่มภาษาใหม่ในอนาคตทำได้โดยเพิ่มใน `src/i18n/ui.ts` และโฟลเดอร์ content
