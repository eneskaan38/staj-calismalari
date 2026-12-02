// ==========================================================
// Gün 6 – Fonksiyonlar ve Kapsam (Scope)
// Fonksiyon: belirli bir işi yapan, tekrar tekrar çağırılabilen kod bloğu.
// Parametre: fonksiyona dışarıdan verilen girdi.
// return   : fonksiyonun sonucu geri göndermesi.
// ==========================================================

// ----------------------------------------------------------
// 1. FUNCTION DECLARATION (standart tanım)
// "function" kelimesiyle başlar. Tanımdan önce de çağırılabilir.
// ----------------------------------------------------------
function add(a, b) {
  return a + b;
}

function calculateSquare(number) {
  return number * number;
}

// ----------------------------------------------------------
// 2. FUNCTION EXPRESSION (fonksiyonu değişkene atama)
// Fonksiyon bir değişkenin değeri olur. Tanımdan sonra çağırılabilir.
// ----------------------------------------------------------
const subtract = function (a, b) {
  return a - b;
};

// ----------------------------------------------------------
// 3. ARROW FUNCTION (ok fonksiyonu)
// Uzun hali: süslü parantez ve return var.
// Kısa hali: tek ifade varsa { } ve return yazılmaz.
// ----------------------------------------------------------
const multiply = (a, b) => {
  return a * b;
};

const divide = (a, b) => a / b;

// ----------------------------------------------------------
// 4. PARAMETRE VE RETURN: bir fonksiyon başka fonksiyonu kullanabilir
// Küçük fonksiyonlar birleşerek daha büyük işi yapar.
// ----------------------------------------------------------
function calculateAverage(a, b, c) {
  const total = add(add(a, b), c);   // add fonksiyonunu tekrar kullandık
  return divide(total, 3);
}

// Gün 5'teki harf notu mantığını yeniden kullanılabilir hale getirdik
function getLetterGrade(average) {
  if (average >= 85) {
    return "AA";
  } else if (average >= 70) {
    return "BB";
  } else if (average >= 50) {
    return "CC";
  } else {
    return "FF";
  }
}

// ----------------------------------------------------------
// 5. SCOPE (KAPSAM)
// Global: fonksiyonların dışında tanımlı, her yerden görünür.
// Local : fonksiyonun içinde tanımlı, sadece orada görünür.
// ----------------------------------------------------------
const globalValue = 10;               // GLOBAL

function testScope() {
  const localValue = 5;               // LOCAL (sadece bu fonksiyonun içinde)
  console.log("Fonksiyon içinden global değer:", globalValue);   // erişilebilir
  console.log("Fonksiyon içinden local değer:", localValue);     // erişilebilir
}

// Parametre de localdir: fonksiyonun içinde değişirse dışarıdaki değişken etkilenmez
function doubleIt(number) {
  number = number * 2;
  return number;
}

// ==========================================================
// FONKSİYONLARI ÇAĞIR VE SONUÇLARI GÖSTER
// ==========================================================
console.log("--- Hesaplama fonksiyonları ---");
console.log("add(10, 5):", add(10, 5));
console.log("subtract(10, 5):", subtract(10, 5));
console.log("multiply(10, 5):", multiply(10, 5));
console.log("divide(10, 5):", divide(10, 5));
console.log("calculateSquare(7):", calculateSquare(7));

console.log("--- Ortalama ve harf notu ---");
const average = calculateAverage(70, 80, 90);
const letter = getLetterGrade(average);
console.log("Ortalama:", average);
console.log("Harf notu:", letter);

// Aynı fonksiyonu farklı değerlerle tekrar kullanmak (kod tekrarı yok)
console.log("Başka bir öğrenci:", getLetterGrade(calculateAverage(40, 50, 45)));

console.log("--- Scope ---");
testScope();

// localValue sadece testScope'un içinde var. Dışarıdan erişmeye çalışırsak
// console.log(localValue) HATA verir (ReferenceError).
// Hata vermeden kontrol etmek için typeof kullanıyoruz:
console.log("Dışarıdan localValue:", typeof localValue);   // "undefined"

const myNumber = 4;
console.log("doubleIt(myNumber):", doubleIt(myNumber));    // 8
console.log("myNumber hâlâ:", myNumber);                   // 4 (değişmedi)

// ----------------------------------------------------------
// Ekranda gösterim
// ----------------------------------------------------------
alert(
  "10 + 5 = " + add(10, 5) + "\n" +
  "10 - 5 = " + subtract(10, 5) + "\n" +
  "10 x 5 = " + multiply(10, 5) + "\n" +
  "10 / 5 = " + divide(10, 5) + "\n" +
  "7 kare = " + calculateSquare(7) + "\n" +
  "Ortalama (70, 80, 90) = " + average + " -> " + letter
);
