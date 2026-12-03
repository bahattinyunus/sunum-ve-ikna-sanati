# Slayt Tasarım Kuralları

İnsan beyni aynı anda hem ekrandaki uzun bir paragrafı okuyup hem de konuşmacıyı dinleyemez. İki kanal (görsel metin ve işitsel konuşma) çakıştığında dinleyici okumayı seçer ve **sizi dinlemeyi bırakır**.

---

## 1. "1 Slayt = 1 Ana Fikir" ve Başlık Kuralı

Slayt başlıklarını **konu etiketi (Topic Header)** yerine **mesaj başlığı (Assertion Header)** olarak yazın. Dinleyici yalnızca slayt başlıklarınızı sırayla okuduğunda bile hikâyenizin tamamını anlayabilmelidir.

| Konu Etiketi (Zayıf) | Mesaj Başlığı (Güçlü) |
| :--- | :--- |
| *"Pazar Analizi"* | *"Türkiye'de 18.000 KOBİ yıllık 72M \$'lık adreslenebilir pazar oluşturuyor"* |
| *"Performans Testleri"* | *"Yeni motor p95 gecikmesini 840 ms'den 42 ms'ye indirdi"* |
| *"Müşteri Geri Bildirimleri"* | *"Pilot kullanıcıların %84'ü kurulum süresinin 5 dakikanın altına inmesini kritik buldu"* |

---

## 2. Sinyal / Gürültü Oranı ve Boş Alan (%35–45 Kuralı)

Boş alan (whitespace) "israf edilmiş yer" değildir; gözün nereye bakacağını gösteren **çerçevedir**.
- **6×6 Sınırı:** Zorunlu olarak madde imi kullanıyorsanız slayt başına en fazla **3–4 madde**, madde başına en fazla **6–8 kelime** koyun; tam cümle yazmayın.
- **Dekoratif Gürültüyü Silin:** Her slayta konulan tekrarlı çerçeveler, gereksiz gölgeler, arka plan stok fotoğrafları ve her köşedeki logolar bilişsel yükü artırır.

---

## 3. Projeksiyon Tipografisi ve 60-30-10 Renk Disiplini

### Tipografi Ölçeği
Arka sıradaki veya küçük dizüstü ekranındaki bir dinleyicinin gözünü kısmaması için:
- **Slayt Başlığı:** 32–40 pt (Kalın, yüksek kontrast)
- **Ana Metin / Etiketler:** 20–24 pt (Asla 18 pt altına inmeyin)
- **Büyük Vurgu Sayısı (KPI):** 60–96 pt (Örn. `%98,4` veya `42 ms`)
- **Dipnot / Kaynak:** 12–14 pt (Yalnızca referans için)

### 60-30-10 Renk Kuralı
- **%60 Baskın Zemin:** Temiz koyu arduvaz (`#0F172A`) veya ferah kırık beyaz (`#F8FAFC`).
- **%30 Destekleyici Yüzey:** Kartlar, çizgiler, ikincil başlıklar için yumuşak ton (`#1E293B` veya `#E2E8F0`).
- **%10 Vurgu Rengi:** Gözün ilk gitmesi gereken **tek mesaj veya veri noktası** için parlak tek vurgu rengi (ör. altın `#F59E0B` veya camgöbeği `#38BDF8`). Her şeyi renklendirmek, hiçbir şeyi vurgulamamaktır.

---

## 4. Veri Görselleştirme Seçim Rehberi

| Ne Göstermek İstiyorsunuz? | Doğru Grafik | Kaçınılacak Hata |
| :--- | :--- | :--- |
| **Zaman içindeki değişim / trend** | Çizgi grafik (Line Chart) | 6'dan fazla rengi aynı grafiğe üst üste bindirmek |
| **Kategoriler arası kıyaslama** | Yatay çubuk grafik (Bar Chart) | 3 boyutlu pasta grafik (açı algısını bozar) |
| **Tek kritik başarı metriği** | Dev sayı + 1 satır bağlam | Dev bir Excel tablosunun ekran görüntüsünü yapıştırmak |
| **Önce / Sonra farkı** | Yan yana 2 çubuk + fark oku (`-95%`) | Eksenin 0'dan başlamadığı yanıltıcı ölçek |

---

## 5. Dönüşüm Örneği: "Metin Duvarı → Sade Slayt"

**Önce (Teleprompter Slayt — Kötü):**
> **Başlık: Mimari ve Güvenlik**
> - Sistemimiz mikroservis tabanlı geliştirilmiş olup tüm iletişim TLS 1.3 ile şifrelenmektedir.
> - Kullanıcı kimlik doğrulaması OAuth 2.0 ve kısa ömürlü JWT tokenlar üzerinden yürütülmektedir.
> - Veritabanı katmanında satır bazlı erişim kontrolü ve otomatik günlük şifreli yedekleme aktif edilmiştir.
> - Bu sayede KVKK ve ISO 27001 uyumluluk süreçlerinde denetim süresi kısalmaktadır.

**Sonra (1 Slayt = 1 Ana Fikir — İyi):**
> **Başlık: Sıfır Güven (Zero-Trust) mimarisiyle KVKK denetim süresini 3 haftadan 2 güne indirdik**
> - **Görsel (3 Kutu):** `[TLS 1.3 İletim]` → `[OAuth 2.0 / Kısa Ömürlü JWT]` → `[Satır Bazlı Erişim + Şifreli Yedek]`
> - **Konuşmacı (Sözlü Anlatım):** *"Verinin ağa girdiği andan diskte saklandığı ana kadar üç katmanlı izolasyon uyguluyoruz..."* (Paragraflar slayttan çıkarıldı, konuşmacıya bırakıldı.)
