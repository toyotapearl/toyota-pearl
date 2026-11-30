const BOOTH_CONFIG = {
  // วาง Web App URL ที่ได้จากการ Deploy Google Apps Script ตรงนี้
  WEB_APP_URL: "https://script.google.com/macros/s/AKfycby5JBIqJtA13ZikdTmwcZjpRLztubyuVROsD--fxBdj_Jo0hZPxH1ZdTvSriPQug9sj/exec",

  // วางลิงก์เพิ่มเพื่อน LINE OA ของ Toyota ตรงนี้
  LINE_ADD_URL: "https://line.me/R/ti/p/@dcg4450e",

  // ชื่อรอบ/สถานที่ออกบูทเริ่มต้น (เปลี่ยนผ่านลิงก์ได้ เช่น ?event=kohyao_nov2026)
  DEFAULT_EVENT: "เกาะยาว",

 // ของรางวัล 10 ชิ้น (รวม weight = 100)
  // 7 ชิ้นทั่วไป = ชิ้นละ 13% | 3 รางวัลใหญ่ = ชิ้นละ 3% (ยากที่สุดและเท่ากัน)
  PRIZES: [
    { label: "กระเป๋าดินสอ", weight: 13 },
    { label: "ชุดกล่องข้าว", weight: 3 },
    { label: "กระเป๋าซิปเล็ก", weight: 13 },
    { label: "สมุดโน๊ต เล็ก", weight: 13 },
    { label: "กิฟต์การ์ดบัตร 100", weight: 3 },
    { label: "กระเป๋าซิปใหญ่", weight: 13 },
    { label: "สมุดโน๊ต กลาง", weight: 13 },
    { label: "????", weight: 3 },
    { label: "สมุดโน๊ต ใหญ่", weight: 13 },
    { label: "ปากกา", weight: 13 }
  ]
};