# ADR 0002 · SEO, GEO, AEO

- วันที่: 2026-12-28
- สถานะ: ตกลงแล้ว

## บริบท

เว็บต้องถูกค้นเจอทั้งใน search ปกติ (SEO), คำตอบของ AI (GEO) และ answer box/voice (AEO) ผู้อ่านอยู่ทั่วโลก

## การตัดสินใจ

- meta title/description ต่อหน้า + OG/Twitter card + OG image 1200x630
- canonical + `hreflang` en/th/zh-Hans + x-default (เฉพาะภาษาที่มีฉบับจริง)
- sitemap (`@astrojs/sitemap`) + RSS ต่อภาษา
- JSON-LD: WebSite, Person, BlogPosting, BreadcrumbList
- `robots.txt` เปิด AI crawlers ทั้งหมด + `llms.txt` ยกเว้น `/keystatic` และ `/api/keystatic` (Disallow + header `X-Robots-Tag: noindex`)
- E-E-A-T: หน้าผู้เขียน (About) + `sameAs` ลิงก์โซเชียลจริง
- AEO: แต่ละโพสต์ควรมี Q&A block ท้ายเรื่อง (ทำตอนเขียนเนื้อหา)

## ผลที่ตามมา

- ทุกหน้าใหม่ต้องสร้างผ่าน layout `Base.astro` เพื่อได้ meta/hreflang ครบ
- โพสต์ใหม่ต้องมี `translationKey` โพสต์ publish ได้เมื่อมีฉบับไทย (Source post) ส่วน Translation ตามมาทีหลังได้ แต่ละภาษาโชว์เฉพาะฉบับที่มีจริง (ดู ADR 0001)
