<p align="center">
  <a href="https://likaraynah.github.io/Habit-TH/"><img src="public/favicon.svg" width="96" alt="Habit-TH logo"></a>
</p>

<h1 align="center">Habit-TH</h1>

<p align="center">
  <em>เช็กวันนี้ ดูสตรีค แล้วทำต่อพรุ่งนี้</em>
</p>

<p align="center">
  <a href="https://likaraynah.github.io/Habit-TH/"><img src="https://img.shields.io/badge/Live%20Demo-Habit-TH-111111?style=flat-square" alt="Live Demo"></a>
  <img src="https://img.shields.io/badge/React-19-React%2019-111111?style=flat-square" alt="React-19">
  <img src="https://img.shields.io/badge/TypeScript-TypeScript-111111?style=flat-square" alt="TypeScript">
  <img src="https://img.shields.io/badge/Vite-Vite-111111?style=flat-square" alt="Vite">
</p>

<p align="center">
  <a href="https://likaraynah.github.io/Habit-TH/"><img src="assets/screenshot.png" width="880" alt="หน้า Habit-TH มุมมองวันนี้: วันที่ วงความคืบหน้า 2/4 และรายการนิสัย 4 รายการ"></a>
</p>

<p align="center">
  <strong>วันนี้ · ปฏิทิน · สถิติ · เก็บไว้ในเครื่อง ไม่ต้องล็อกอิน</strong>
</p>

---

## คืออะไร

Habit-TH คือเว็บแอปติดตามนิสัยรายวัน เช็กนิสัยที่ทำแล้ว ดูความสม่ำเสมอในปฏิทิน และดูสตรีคกับอัตราความสำเร็จของแต่ละนิสัย

A Thai daily habit tracker with streaks, a calendar, and stats, stored locally.

## ฟีเจอร์

- มุมมอง **วันนี้** เช็กนิสัยที่ทำแล้ว พร้อมวงความคืบหน้าของวัน
- มุมมอง **ปฏิทิน** แบบรายสัปดาห์และรายเดือน สีเข้มขึ้นเมื่อทำสำเร็จมากขึ้น แตะวันเพื่อดูรายละเอียด
- เช็กหรือยกเลิกนิสัยของวันก่อนหน้าได้ แต่เช็กวันในอนาคตไม่ได้
- มุมมอง **สถิติ** สตรีคปัจจุบัน สตรีคที่ยาวที่สุด อัตราความสำเร็จ อัตรา 30 วัน และจำนวนครั้งที่ทำสำเร็จ
- เพิ่ม แก้ไข และลบนิสัย พร้อมชื่อ บันทึกสั้น ๆ (ไม่บังคับ) และสี
- ข้อความให้กำลังใจตามความคืบหน้าของวัน และฉลองเมื่อสตรีคถึง 3, 7, 14, 21, 30, 50 หรือ 100 วัน
- สลับโหมดสว่าง/มืด
- เปิดครั้งแรกจะมีนิสัยตัวอย่าง 4 รายการ ถ้าลบนิสัยทั้งหมด จะเป็นหน้าว่างและไม่ใส่ตัวอย่างกลับมาเอง

## เริ่มใช้งาน

ต้องมี Node.js และ npm

```bash
git clone https://github.com/likaraynah/Habit-TH.git
cd Habit-TH
npm install
npm run dev
```

เปิด [http://127.0.0.1:5173](http://127.0.0.1:5173)

| คำสั่ง | การทำงาน |
| --- | --- |
| `npm run dev` | เปิดเซิร์ฟเวอร์สำหรับพัฒนา |
| `npm run build` | ตรวจชนิดข้อมูลด้วย `tsc -b` แล้วสร้างไฟล์ด้วย `vite build` |
| `npm run preview` | เปิดดูไฟล์ที่ build แล้ว |
| `npm run lint` | ตรวจโค้ดด้วย oxlint |

## ทำงานอย่างไร

React 19 + TypeScript + Vite

นิสัย ประวัติการเช็ก และธีม เก็บรวมกันใน `localStorage` ที่คีย์ `habit-tracker-th-v1` ตอนโหลด ข้อมูลจะถูกตรวจรูปแบบ วันที่ที่ไม่ถูกต้องจะถูกข้าม และสีที่ไม่ใช่รหัสสีจะถูกแทนด้วยสีเริ่มต้น

ทุกครั้งที่ push ขึ้น `main` GitHub Actions จะ build และ deploy ไปที่ GitHub Pages

## FAQ

**ลืมเช็กเมื่อวาน ย้อนไปเช็กได้ไหม**
ได้ เปิดปฏิทินแล้วแตะวันนั้น ส่วนวันพรุ่งนี้ยังเช็กล่วงหน้าไม่ได้

**ข้อมูลซิงก์ข้ามเครื่องไหม**
ไม่ซิงก์ ข้อมูลอยู่ในเบราว์เซอร์ของเครื่องที่คุณใช้

**ลบนิสัยตัวอย่างแล้ว มันจะกลับมาไหม**
ไม่กลับมา ตัวอย่างถูกใส่เฉพาะตอนที่ยังไม่เคยมีข้อมูลในเครื่อง

**สตรีคขาดแล้วต้องเริ่มใหม่ไหม**
ใช่ แต่นิสัยเดิมยังอยู่ เริ่มนับใหม่ได้ทันที

---

<p align="center">
  <sub>
    <a href="https://likaraynah.github.io/likaraynah/">Portfolio</a>
    &nbsp;·&nbsp;
    <a href="https://github.com/likaraynah/Habit-TH">GitHub Repo</a>
    &nbsp;·&nbsp;
    <a href="https://github.com/likaraynah">@likaraynah</a>
  </sub>
</p>
