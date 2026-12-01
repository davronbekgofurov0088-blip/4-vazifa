// 1. Yoshni tekshirish
let yosh = Number(prompt("Yoshingizni kiriting:"));

if (yosh >= 18) {
    console.log("Siz voyaga yetgansiz");
} else {
    console.log("Siz hali voyaga yetmagansiz");
}


// 2. Juft yoki toq
let son = Number(prompt("Son kiriting:"));

if (son % 2 === 0) {
    console.log("Juft son");
} else {
    console.log("Toq son");
}


// 3. Musbat yoki manfiy
let son2 = Number(prompt("Son kiriting:"));

if (son2 > 0) {
    console.log("Musbat son");
} else {
    console.log("Manfiy yoki nol");
}


// 4. Parol tekshirish
let parol = prompt("Parolni kiriting:");

if (parol === "admin123") {
    console.log("Xush kelibsiz!");
} else {
    console.log("Parol noto'g'ri");
}


// 5. Imtihon natijasi
let ball = Number(prompt("Imtihon balini kiriting:"));

if (ball >= 60) {
    console.log("Siz imtihondan o'tdingiz");
} else {
    console.log("Siz imtihondan o'ta olmadingiz");
}


// 6. Do'kon chegirmasi
let narx = Number(prompt("Mahsulot narxini kiriting:"));
let yakuniyNarx;

if (narx > 500000) {
    yakuniyNarx = narx - (narx * 10 / 100);
    console.log("10% chegirma berildi");
} else {
    yakuniyNarx = narx;
    console.log("Chegirma berilmadi");
}

console.log("Yakuniy narx:", yakuniyNarx, "so'm");


// 7. Login va parol
let login = prompt("Loginni kiriting:");
let parol2 = prompt("Parolni kiriting:");

if (login === "admin" && parol2 === "12345") {
    console.log("Admin panelga xush kelibsiz");
} else {
    console.log("Login yoki parol xato");
}


// 8. Bankomat
let pul = 1000000;
let summa = Number(prompt("Yechib olmoqchi bo'lgan summangizni kiriting:"));

if (summa <= pul && summa > 0) {
    pul = pul - summa;
    console.log("Pul yechildi:", summa, "so'm");
    console.log("Qolgan mablag':", pul, "so'm");
} else {
    console.log("Hisobingizda mablag' yetarli emas");
}


// 9. Yetkazib berish xizmati
let buyurtma = Number(prompt("Buyurtma summasini kiriting:"));
let jami;

if (buyurtma >= 200000) {
    jami = buyurtma;
    console.log("Yetkazib berish bepul");
} else {
    jami = buyurtma + 20000;
    console.log("Yetkazib berish narxi: 20000 so'm");
}

console.log("Umumiy to'lov:", jami, "so'm");


// 10. Kino chiptasi
let yosh2 = Number(prompt("Yoshingizni kiriting:"));
let chipta = Number(prompt("Chipta narxini kiriting:"));
let narx2;

if (yosh2 < 12) {
    narx2 = chipta - (chipta * 50 / 100);
    console.log("50% chegirma berildi");
} else {
    narx2 = chipta;
    console.log("To'liq narx");
}

console.log("Yakuniy chipta narxi:", narx2, "so'm");