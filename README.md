<div align="center">

# Habit-TH · ติดตามนิสัย

**เว็บแอปติดตามนิสัยรายวัน เช็กความสม่ำเสมอ ดูปฏิทิน Streak และสถิติ เก็บข้อมูลไว้ในเครื่อง**
*A Thai daily habit tracker with streaks, a consistency calendar, and weekly/monthly stats, stored locally.*

[![Live Demo](https://img.shields.io/badge/Live%20Demo-0284C7?style=for-the-badge&logo=googlechrome&logoColor=white)](https://likaraynah.github.io/Habit-TH/)
![React 19](https://img.shields.io/badge/React%2019-0F172A?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-0F172A?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-0F172A?style=for-the-badge&logo=vite&logoColor=white)

</div>

## 🔗 Live Demo

**[https://likaraynah.github.io/Habit-TH/](https://likaraynah.github.io/Habit-TH/)**

## ✨ ฟีเจอร์หลัก (Features)

- มุมมอง **วันนี้** สำหรับเช็กนิสัยที่ทำแล้ว พร้อมวงความคืบหน้าของวัน
- เช็กนิสัยของวันก่อนหน้าได้จากปฏิทิน แต่เช็กวันในอนาคตไม่ได้
- เพิ่ม แก้ไข และลบนิสัย พร้อมชื่อ บันทึกสั้น ๆ (ไม่บังคับ) และเลือกสี
- มุมมอง **ปฏิทิน** แบบรายสัปดาห์และรายเดือน แสดงความสม่ำเสมอ
- มุมมอง **สถิติ**: สตรีคปัจจุบัน สตรีคที่ยาวที่สุด อัตราความสำเร็จ และอัตรา 30 วัน ของแต่ละนิสัย
- ข้อความให้กำลังใจตามความคืบหน้าของวันและสตรีค
- สลับโหมดสว่าง/มืด
- เก็บข้อมูลใน `localStorage` ของเบราว์เซอร์
- เปิดครั้งแรกจะมีตัวอย่างนิสัยให้ทดลองใช้ ถ้าลบนิสัยทั้งหมดจะแสดงหน้าว่างโดยไม่ใส่ตัวอย่างกลับมาเอง

## 🛠 เทคโนโลยีที่ใช้ (Tech Stack)

| ส่วน | รายละเอียด |
| --- | --- |
| UI | React 19, React DOM |
| ภาษา | TypeScript |
| Build tool | Vite, `@vitejs/plugin-react` |
| Lint | oxlint |
| ที่เก็บข้อมูล | `localStorage` |

## 💻 การใช้งานในเครื่อง (Local Development)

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

---

<div align="center">
  <sub>
    <a href="https://likaraynah.github.io/likaraynah/">Portfolio</a>
    &nbsp;·&nbsp;
    <a href="https://github.com/likaraynah/Habit-TH">GitHub Repo</a>
    &nbsp;·&nbsp;
    <a href="https://github.com/likaraynah">@likaraynah</a>
  </sub>
</div>
