# Teknik Proje Sunumu İskeleti (10–12 Slayt)

Hackathon finalleri, bitirme/AR-GE jürileri, açık kaynak tanıtımları veya iç mühendislik incelemeleri için tasarlanmış 10–12 slaytlık eksiksiz omurga.

---

## Slayt Slayt Akış Rehberi

| # | Slayt Başlığı | Aşama & Süre (%100 = 10 dk) | Amaç | Görsel Önerisi | Konuşmacı Cümlesi (Şablon) | Kaçınılacak Hata |
| :-: | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | **Başlık ve Tek Cümlelik Değer** | Kanca (%3 — 0:20) | Ne yaptığınızı 5 saniyede anlatmak | Ürün adı + 1 satırlık net değer önerisi + ekip/tarih | *"Merhaba, biz [Proje Adı] ekibi; [hedef kitle] için [sorun]u [ölçülebilir sonuç] ile çözüyoruz."* | Teknoloji yığını logolarıyla slaytı doldurmak |
| **2** | **Kanca (Gerçek Kriz Anı)** | Kanca (%7 — 0:40) | Jüriyi hemen problemin içine çekmek | Tek çarpıcı sayı veya kısa gerçek olay görseli | *"Geçen hafta [somut örnek] yaşandığında ekibin [X saat/TL] kaybetmesinin tek bir nedeni vardı..."* | *"Merhaba, bugün size X projemizi anlatacağız"* demek |
| **3** | **Problem ve Maliyeti** | Gerilim (%15 — 1:30) | Mevcut durumun neden sürdürülemez olduğunu göstermek | Mevcut süreçteki darboğazı gösteren 3 adımlı akış | *"Bugünkü çözümler ya [kısıt A]'ya takılıyor ya da [kısıt B] yüzünden ölçeklenemiyor."* | Problemi kanıtsız ve soyut anlatmak |
| **4** | **Mevcut Çözümlerin Sınırı** | Gerilim (%5 — 0:30) | *"Neden hazır bir araç kullanmadınız?"* sorusunu önden kapatmak | 2×2 konumlandırma veya 3 satırlık kıyas tablosu | *"Piyasadaki araçlar [X] için iyi ancak [bizim senaryomuz]da [kritik boşluk] yaratıyor."* | Rakipleri kötüleyip kendi farkını gizlemek |
| **5** | **Çözüm Yaklaşımı (Büyük Resim)** | Çözüm (%10 — 1:00) | Kodu anlatmadan önce temel fikri vermek | Girdi → Çekirdek Mekanizma → Çıktı (3 kutu) | *"Bizim temel kırılma noktamız [eski yöntem] yerine [yeni mekanizma]yı kullanmak oldu."* | Doğrudan veritabanı şemasına atlamak |
| **6** | **Sistem Mimarisi (Sadeleştirilmiş)** | Çözüm (%15 — 1:30) | Teknik sağlamlığı (Logos) göstermek | En fazla 5–7 düğümlü, soldan sağa sade akış | *"İstek geldiğinde önce [katman 1], ardından [katman 2] devreye girer; böylece [risk] önlenir."* | 30 kutulu spagetti mikroservis şeması koymak |
| **7** | **Mühendislik Kırılma Noktası** | Çözüm (%10 — 1:00) | Projeyi "sıradan CRUD" olmaktan çıkaran zorluğu anlatmak | Tek kritik algoritma/karar tablosu (Trade-off) | *"Buradaki en zor karar [Seçenek A] yerine [Seçenek B]'yi seçmekti; çünkü [ölçüm] bunu zorunlu kıldı."* | Her kullandığınız kütüphaneyi tek tek okumak |
| **8** | **Canlı Demo (veya Video)** | Kanıt (%15 — 1:30) | Sistemin gerçekten çalıştığını göstermek | Tam ekran ürün arayüzü veya terminal çıktısı | *"Şimdi teoriyi bırakıp gerçek veriyle 60 saniyelik bir senaryoyu canlı çalıştıralım."* | Ekranda kullanıcı adı/şifre yazarak vakit kaybetmek |
| **9** | **Test Metrikleri ve Kıyaslama** | Kanıt (%10 — 1:00) | İddiayı somut sayılarla mühürlemek | Önce/Sonra çubuk grafiği (Gecikme, Doğruluk, Maliyet) | *"1000 sentetik ve 250 gerçek senaryoda baz modele göre [metrik]te %[X] iyileşme ölçtük."* | Sadece "hızlı ve verimli" gibi sıfatlar kullanmak |
| **10** | **Sınırlar ve Yol Haritası** | Kanıt + Ethos (%5 — 0:30) | Olgunluk göstermek ve gelecek adımı çizmek | 2 sütun: Bugün Çözdüklerimiz / Sıradaki 2 Eşik | *"Mevcut sürüm [kapsam] için üretime hazır; sonraki aşamada [kısıt]ı aşmak için [plan]ı uygulayacağız."* | Sistemin hiçbir eksiği yokmuş gibi davranmak |
| **11** | **Eylem Çağrısı (CTA)** | CTA (%5 — 0:30) | Jüriden veya ekipten net adım istemek | QR kod / Repo linki + 1 cümlelik net kapanış | *"[Proje Adı] kodları açık kaynak olarak yayında; [tarih] pilotu için onayınızı ve desteğinizi bekliyoruz."* | *"Teşekkürler, sorular?"* diyerek sönük bitirmek |

*(Not: Süre çok darsa Slayt 4 ve Slayt 7 ana akışta birleştirilip 10 slayta indirilebilir; detaylar Appendix / Yedek Slaytlara taşınır.)*

---

## Canlı Demo Güvenlik Planı (Demo Murphy Yasası)

Jüri karşısında internet kopması, API limitine takılma veya sunucu uyku modu en sık yaşanan kazalardır. Demo için her zaman **3 katmanlı yedek** hazırlayın:

1. **Plan A — Canlı Demo (Hazırlıklı):**
   - Tarayıcı sekmeleri önceden açık, giriş yapılmış, örnek veri (seed data) yüklenmiş olmalı.
   - Harici API veya internet bağımlılığı varsa mümkünse yerel önbellek/mock modu hazır tutulmalı.
2. **Plan B — Sessiz Yüksek Çözünürlüklü Video (Yedek):**
   - Slaytlara gömülü, 60 saniyelik, takılmasız **gerçek ekran kaydı** bulundurun. Canlı demo 10 saniyeden uzun takılırsa özür dilemeden *"Zamanı korumak için aynı senaryonun dün aldığımız kaydını açıyorum"* diyerek Plan B'ye geçin.
3. **Plan C — Adım Adım Ekran Görüntüleri (Son Çare):**
   - Video bile oynatılmazsa Girdi → İşlem → Çıktı anlarını gösteren 3 sabit ekran görüntüsü slaytta hazır beklemeli.
