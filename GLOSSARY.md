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
- **Work** — หนึ่งชิ้นผลงานที่ Pondly เลือกโชว์เป็นสาธารณะ (เว็บ/แอป/เครื่องมือ/คลิปเด่น/คอร์ส) แสดงเป็นการ์ดในหน้า Work ไม่มีหน้ารายละเอียดต่อชิ้น ไม่ใช่ Post
- **Timeline** — เส้นเวลาเส้นทางของ Pondly (หมุดหมายเรียงตามปี) แสดงเป็นส่วนหนึ่งของหน้า About ไม่ใช่เส้นเวลาของโพสต์
- **Ask Series** — ซีรีส์คลิป "ใครติดอะไร" ในช่องเดิม (`@pondly_tech`, IG, TikTok) ที่ Pondly ตอบคำถามผู้ชม แต่ละตอนเป็น Post ธรรมดาที่มี Embed และ tag `ask` รวมอยู่ในหน้า `/ask/` คำถามมาจากคอมเมนต์ในช่องโซเชียล หรือจากช่องส่งคำถามบนหน้า `/ask/` (ข้อความล้วน กัน bot ด้วย Turnstile ดู ADR 0004) Pondly คัดคำถามเองก่อนขึ้นเป็นตอน คำถามที่ส่งมาไม่ขึ้นเว็บอัตโนมัติ
- **Disclosure rule** — กติกากลางของเนื้อหาสาธารณะ (Work, Timeline, Ask Series, Post): ไม่ลงตัวเลขรายได้/ยอดขายจนกว่าจะตรวจแล้ว, ไม่ลงแหล่งสินค้า/ซัพพลายเออร์, ไม่ระบุชื่อแบรนด์หรือลูกค้า, ไม่ลงชื่อหรือ handle ของคนถามโดยไม่ได้รับความยินยอม
- **Embed** — คลิป YouTube/IG/TikTok ที่ฝังอยู่ในโพสต์ ไม่มี content type แยกสำหรับวิดีโอ
- **Pillar (เสาเนื้อหา)** — หมวดเนื้อหา 3 เสา: `dev` (Dev & tools), `ai` (AI & productivity), `learning` (Learning notes)
- **translationKey** — คีย์ที่ผูก Source post กับ Translation ของเรื่องเดียวกันเข้าด้วยกัน ใช้สร้าง hreflang และปุ่มสลับภาษา
- **AEO (Answer Engine Optimization)** — ทำให้เนื้อหาถูกหยิบไปตอบใน search/voice assistant: Q&A block ท้ายโพสต์, structured data
- **GEO (Generative Engine Optimization)** — ทำให้เนื้อหาถูกอ้างอิงในคำตอบของ AI: `llms.txt`, robots เปิดให้ AI crawlers, Person/BlogPosting JSON-LD
- **Admin (หลังบ้าน)** — Keystatic ที่ `/keystatic` เขียนโพสต์ผ่านเว็บแล้วบันทึกลง GitHub สิทธิ์เขียนคุมที่ GitHub login ไม่มีชั้น Cloudflare Access
- **Pixel accent** — ลูกเล่นภาพสไตล์เกมยุคก่อน (ฟอนต์ Silkscreen, ไอคอน/เส้น pixel, accent ฟ้า) ใช้บางจุด ไม่รบกวนการอ่าน
