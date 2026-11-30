# Backend-HTTP

โปรเจกต์ Backend สำหรับคำนวณค่าจัดส่ง พัฒนาด้วย NestJS และ TypeScript

## เริ่มต้นใช้งาน

ติดตั้ง dependencies:

```bash
npm install
```

รันเซิร์ฟเวอร์โหมดพัฒนา:

```bash
npm run start:dev
```

แอปจะรับ request ที่พอร์ต `3000` โดยค่าเริ่มต้น (หรือพอร์ตที่กำหนดผ่านตัวแปร `PORT`)

## API คำนวณค่าจัดส่ง

ใช้ endpoint ของ Shipping เพื่อส่งน้ำหนักพัสดุและโซนปลายทาง แล้วรับผลการคำนวณกลับมา ดู route และรูปแบบ request ที่แน่นอนได้ใน `src/shipping/shipping.controller.ts`.

## คำสั่งที่ใช้บ่อย

```bash
npm run build  # build โปรเจกต์
npm run lint   # ตรวจรูปแบบและข้อผิดพลาดของโค้ด
npm test       # รัน unit tests
```

## โครงสร้างหลัก

- `src/shipping/shipping.controller.ts` — รับ HTTP requests สำหรับการจัดส่ง
- `src/shipping/shipping.service.ts` — คำนวณค่าจัดส่ง
- `src/shipping/*.spec.ts` — ทดสอบ Shipping controller และ service
- `src/app.module.ts` — โมดูลหลักของแอป

สร้างด้วย [NestJS](https://nestjs.com/) ดูเอกสารเพิ่มเติมได้ที่ [docs.nestjs.com](https://docs.nestjs.com/).
