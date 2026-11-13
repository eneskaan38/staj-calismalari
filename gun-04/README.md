# Gün 4 – JavaScript Temelleri

Gün 1-3'te kurduğum HTML ve CSS sayfasına ilk kez JavaScript ekledim. Yeni dosya: `script.js`.
`index.html`'e yalnızca tek bir satır eklendi: `<script src="script.js" defer></script>`.
CSS'e ve sayfa yapısına dokunulmadı. Kütüphane kullanılmadı, tamamı düz JavaScript.

## JavaScript ne için kullanılır?

JavaScript tarayıcıda çalışan bir programlama dilidir. HTML sayfanın içeriğini, CSS görünüşünü belirler;
JavaScript ise sayfanın **tepki vermesini** sağlar: kullanıcıdan bilgi almak, hesap yapmak, içeriği değiştirmek
ve kullanıcının hareketlerine cevap vermek gibi.

Bu görevde sayfa açılınca:
1. `prompt()` ile kullanıcının adı ve doğum yılı soruluyor,
2. yaş ve başka değerler hesaplanıyor,
3. sonuç `alert()` ile ekranda, ayrıntılar `console.log()` ile tarayıcı konsolunda (F12 → Console) gösteriliyor.

## Çalıştırdığım veri türleri

- **String (metin):** `siteName`, `userName`
- **Number (sayı):** `currentYear`, `birthYear`, `userAge`
- **Boolean (true/false):** `isLoggedIn`, `isAdult` ve diğer karşılaştırma sonuçları

`typeof` ile türleri konsolda da yazdırdım.

## Değişkenleri nasıl kullandım?

- **`const`:** Değeri sonradan değişmeyen her şey için (`siteName`, `currentYear`, `userName`, hesaplanan yaş vb.).
- **`let`:** Sadece değeri sonradan değişen iki değişken için: `greeting` (cümleye sonradan ekleme yapılıyor) ve `visitCount` (sayaç artıyor).
- **`var`:** Hiç kullanmadım.

## Operatörler

- **Aritmetik:** `+` (hem toplama hem metin birleştirme), `-`, `*`, `/`
- **Atama:** `=`
- **Karşılaştırma:** `==`, `===`, `!=`, `<`, `>`, `>=`

`==` ile `===` farkı: doğum yılı `prompt`'tan metin olarak gelir (`"2005"`). `"2005" == 2005` **true** olur
çünkü `==` türe bakmaz. `"2005" === 2005` ise **false** olur çünkü `===` türü de kontrol eder.
Bu yüzden hesap yapmadan önce `Number()` ile metni sayıya çevirdim.

## Yaşadığım zorluklar

- `prompt()`'tan gelen değerin sayı gibi görünse de metin olduğunu ilk başta fark etmedim. `==` ile `===` farkını
  bu yüzden daha iyi anladım.
- Hangi değişkenin `const`, hangisinin `let` olması gerektiğine karar vermek ilk başta kafa karıştırdı.
- Kullanıcı `prompt` penceresini iptal ederse değer `null` olur ve ekranda "null" yazar. Koşul (`if`) henüz konuya dahil
  olmadığı için bunu şimdilik çözmedim.
