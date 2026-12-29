# GLOSSARY · Pondly Tech

ศัพท์เฉพาะของโปรเจกต์ pondlytech.com ใช้เป็นภาษากลางเวลาคุย ออกแบบ และเขียนโค้ด

- **Pondly** — ชื่อผู้เขียนและเจ้าของเว็บ (Polly, Tanyasorn Nittayapabsakun) ใช้เป็นชื่อแบรนด์หลัก
- **Pondly Tech** — ชื่อเว็บ pondlytech.com เป็น blog/บันทึกการเรียนรู้ ไม่ใช่ Pondly.ai (produk AI video อีกตัวหนึ่ง)
- **pondlytech** — username เดียวกันทุกแพลตฟอร์ม (X, Instagram, TikTok, YouTube, Facebook) และชื่อโดเมน
- **Locale** — ภาษาของเว็บ มี 3 ค่า: `en` (หลัก), `th`, `zh` แต่ละ Locale มี URL prefix ของตัวเอง (`/en/ /th/ /zh/`)
- **EN first** — Locale `en` คือหน้าที่แสดงเป็นหลัก: `/` redirect ไป `/en/` และ `hreflang="x-default"` ชี้ไป EN
- **Source post** — โพสต์ภาษาไทยที่ Pondly เขียนเอง เป็นต้นฉบับเสมอ
- **Translation** — ฉบับ EN หรือ 中文 ของ Source post ที่ได้จากการแปล ไม่มีตัวตนโดยไม่มี Source post: ถ้า Source post เป็น draft หรือถูกลบ Translation ทุกภาษาถูกซ่อนด้วย
- **Slug** — ชื่อท้าย URL ของโพสต์ ใช้ตัวเดียวกันทุก Locale (อังกฤษ kebab-case)
- **translationStatus** — สถานะของ Translation: `machine` (แปลแล้วยังไม่ตรวจ), `reviewed` (ตรวจแล้ว) หรือ `stale` (Source post ถูกแก้หลังแปล ยังโชว์อยู่จนกว่าจะแปลใหม่)
- **Locale-only listing** — รายการโพสต์ของแต่ละ Locale โชว์เฉพาะโพสต์ที่มีฉบับในภาษานั้นจริง ไม่ปนภาษา และปุ่มสลับภาษากับ hreflang โชว์เฉพาะ Locale ที่มีจริง
- **Embed** — คลิป YouTube/IG/TikTok ที่ฝังอยู่ในโพสต์ ไม่มี content type แยกสำหรับวิดีโอ
- **Pillar (เสาเนื้อหา)** — หมวดเนื้อหา 3 เสา: `dev` (Dev & tools), `ai` (AI & productivity), `learning` (Learning notes)
- **translationKey** — คีย์ที่ผูก Source post กับ Translation ของเรื่องเดียวกันเข้าด้วยกัน ใช้สร้าง hreflang และปุ่มสลับภาษา
- **AEO (Answer Engine Optimization)** — ทำให้เนื้อหาถูกหยิบไปตอบใน search/voice assistant: Q&A block ท้ายโพสต์, structured data
- **GEO (Generative Engine Optimization)** — ทำให้เนื้อหาถูกอ้างอิงในคำตอบของ AI: `llms.txt`, robots เปิดให้ AI crawlers, Person/BlogPosting JSON-LD
- **Admin (หลังบ้าน)** — Keystatic ที่ `/keystatic` เขียนโพสต์ผ่านเว็บแล้วบันทึกลง GitHub สิทธิ์เขียนคุมที่ GitHub login ไม่มีชั้น Cloudflare Access
- **Pixel accent** — ลูกเล่นภาพสไตล์เกมยุคก่อน (ฟอนต์ Silkscreen, ไอคอน/เส้น pixel, accent แดง) ใช้บางจุด ไม่รบกวนการอ่าน
