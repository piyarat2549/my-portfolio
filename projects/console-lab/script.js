const nickname = "ไผ่";       
let age = 16;          
const isStudent = true; 

console.log(`ภารกิจ 1: สวัสดี ฉันชื่อไผ่อายุ16ปี`);
console.log("ภารกิจ 1:", typeof nickname, typeof age, typeof isStudent);


function calcTotal(pricePerUnit, quantity) {
  return pricePerUnit * quantity;
}

const total = calcTotal(45, 3); 
console.log(`ภารกิจ 2: ราคารวม ${total} บาท`);


function getGrade(score) {
  if (score >= 80) {
    return "A";
  } else if (score >= 70) {
    return "B";
  } else if (score >= 60) {
    return "C";
  } else {
    return "D";
  }
}

console.log("ภารกิจ 3: 85 ได้", getGrade(85));
console.log("ภารกิจ 3: 70 ได้", getGrade(70)); 
console.log("ภารกิจ 3: 59 ได้", getGrade(59));


const favorites = ["ชาไทย", "ดูซีรีส์", "ถ่ายรูป"];
favorites.push("ปั่นจักรยาน");

for (const item of favorites) {
  console.log("ภารกิจ 4:", item);
}
console.log("ภารกิจ 4: ทั้งหมด", favorites.length, "อย่าง");

// ภารกิจ 5: Object + Array ของ Object
const me = {
  nickname: "ไผ่",
  faculty: "เศรฐศาสตร์",
  hobbies: ["ถ่ายรูป", "ดูซีรีส์", "วาดรูป"],
};

console.log("ภารกิจ 5: ฉันชื่อ", me.nickname, "คณะ", me.faculty);
for (const hobby of me.hobbies) {
  console.log("ภารกิจ 5: งานอดิเรก", hobby);
}

const friends = [
  { name: "เพื่อน A", score: 92 },
  { name: "เพื่อน B", score: 74 },
  { name: "เพื่อน C", score: 58 },
];

for (const friend of friends) {
  console.log(`ภารกิจ 5: ${friend.name} ได้เกรด ${getGrade(friend.score)}`);
}