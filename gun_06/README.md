# Gün 6 – Fonksiyonlar ve Kapsam (Scope)

`script.js` bu gün yeniden yazıldı: hesaplama fonksiyonları, ortalama/harf notu fonksiyonları ve scope örnekleri var.
`index.html` ve `styles.css` önceki günlerle aynı. Kütüphane yok, düz JavaScript.

## Hangi fonksiyon türlerini kullandım?

- **Function declaration:** `add`, `calculateSquare`, `calculateAverage`, `getLetterGrade`, `testScope`, `doubleIt`.
  `function` kelimesiyle tanımlanır, tanımdan önce de çağrılabilir.
- **Function expression:** `subtract`. Fonksiyon bir `const` değişkenine atanır.
- **Arrow function:** `multiply` (uzun hali, `{ }` ve `return` ile) ve `divide` (kısa hali, tek ifade, `return` yok).

## Parametre ve return nasıl çalışır?

- **Parametre**, fonksiyona dışarıdan verilen girdidir. `add(a, b)` içindeki `a` ve `b` parametrelerdir,
  `add(10, 5)` çağrısındaki `10` ve `5` ise bu parametrelere verilen değerlerdir.
- **`return`**, fonksiyonun sonucu çağıran yere geri göndermesidir. Sonucu bir değişkene atabilirim
  (`const average = calculateAverage(70, 80, 90)`) ya da doğrudan `console.log` içinde kullanabilirim.
  `return` çalıştığı anda fonksiyon biter, altındaki satırlar çalışmaz.
- Fonksiyonlar birbirini kullanabilir: `calculateAverage`, içinde `add` ve `divide` fonksiyonlarını çağırır.
- Gün 5'teki harf notu mantığını `getLetterGrade` fonksiyonuna taşıdım. Artık aynı kodu tekrar yazmadan
  farklı ortalamalarla çağırabiliyorum.

## Scope (kapsam) değişkenleri nasıl etkiler?

- **Global:** Fonksiyonların dışında tanımlanır, her yerden okunabilir (`globalValue`).
- **Local:** Fonksiyonun içinde tanımlanır, sadece o fonksiyonda görünür (`localValue`). Dışarıdan
  erişmeye çalışırsam `ReferenceError` hatası alırım. Hata vermeden kontrol etmek için `typeof localValue` kullandım,
  sonuç `"undefined"` çıkıyor.
- **Parametreler de localdir:** `doubleIt(number)` içinde `number` değişse bile dışarıdaki `myNumber` değişmiyor
  (4 olarak kalıyor).
- Mümkün olduğunca global değişkenden kaçındım. Fonksiyonlar ihtiyaç duydukları her şeyi parametre olarak alıyor.

## Test ettiğim değerler

- `add(10, 5)` → 15, `subtract(10, 5)` → 5, `multiply(10, 5)` → 50, `divide(10, 5)` → 2
- `calculateSquare(7)` → 49
- `calculateAverage(70, 80, 90)` → 80 → **BB**
- `calculateAverage(40, 50, 45)` → 45 → **FF**

## Karşılaştığım zorluklar

- `return` ile `console.log` arasındaki farkı ilk başta karıştırdım. `console.log` sadece ekrana yazar,
  `return` ise değeri geri verir ve sonrasında kullanılabilir.
- Arrow function'ın kısa halinde `return` yazılmadığını, ama sonucun yine de döndüğünü anlamak biraz zaman aldı.
- Scope kısmında, fonksiyon içinde tanımlanan değişkene dışarıdan neden erişilemediğini anlamak için
  `typeof` ile denemeler yaptım.
