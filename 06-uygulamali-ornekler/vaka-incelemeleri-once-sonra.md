# Vaka İncelemeleri: Önce / Sonra Sunum Dönüşümleri

Aşağıdaki iki gerçekçi vakada, ilk başta teknik olarak doğru ama **ikna gücü zayıf** olan sunumların bu depodaki ilkelerle nasıl dönüştürüldüğünü adım adım görebilirsiniz.

---

## Vaka 1: Teknik Jüri Projesi ("LogGuard — Dağıtık Log Anomali Tespit Sistemi")

### Önce: Klasik Mühendis Sunumu (Puan: 48/100)
- **Açılış:** *"Merhaba, biz LogGuard ekibiyiz. Bugün size Python, Kafka ve Elasticsearch kullanarak geliştirdiğimiz dağıtık log anomali tespit sistemimizi anlatacağız."* *(Kanca yok, teknoloji listesiyle açılış.)*
- **Mimari Slaydı:** Tek karede 19 kutu, 3 veritabanı, Prometheus, Grafana ve 14 satır `docker-compose.yml` kodu. *(Bilişsel aşırı yük.)*
- **Kanıt:** *"Modelimiz yüksek doğrulukta çalışıyor ve sistemimiz çok hızlı."* *(Ölçüm yok, İddia → Kanıt → Etki zinciri yok.)*
- **Soru-Cevap Tepkisi:** Jüri *"Kafka çökünce ne oluyor?"* dediğinde *"Kafka kolay kolay çökmez, zaten cluster kurarız"* diye savunmacı yanıt. *(Ethos kaybı.)*
- **Kapanış:** *"Dinlediğiniz için teşekkürler, sorularınız varsa alalım."*

### Sonra: İkna Mimarisiyle Dönüştürülmüş Sunum (Puan: 92/100)
- **Açılış (Kanca + Gerilim):** *"Geçen yıl büyük bir e-ticaret sitesinin ödeme servisi 47 dakika boyunca sessizce hata üretti; çünkü 4 milyon satır logun içindeki tek anomali satırı ancak müşteri şikâyetleriyle fark edildi. Maliyeti: 1,9 milyon TL."*
- **Çözüm ve Mimari (5 Düğüm):** 19 kutu C4 Seviye 2'ye indirilerek **5 kutuda** sunuldu; ortadaki *Akış İçi Anomali Filtresi* altın vurgu rengiyle öne çıkarıldı.
- **Kanıt (Logos):** *"1,2 milyon gerçek log satırında ortalama tespit süresini 28 dakikadan **11 saniyeye** indirdik; yanlış alarm (false positive) oranını %14'ten **%1,8**'e düşürdük."*
- **Soru-Cevap (K-Ç-K-D):** *"Çok haklı bir dayanıklılık sorusu. Eğer akış kuyruğunda gecikme olursa yerel ring-buffer son 5 dakikalık logu kaybetmeden tutuyor; 13. yedek slaytta failover testimiz hazır."*
- **Kapanış (CTA):** *"LogGuard bugün açık kaynak olarak yayında; önümüzdeki hafta 3 gönüllü mühendislik ekibiyle 14 günlük gölge (shadow) pilot başlatıyoruz."*

---

## Vaka 2: B2B Girişim / Yönetici Sunumu ("ShiftFlow — Vardiya Planlama SaaS")

### Önce: Özellik Odaklı Pitch (Puan: 52/100)
- **Açılış:** *"ShiftFlow, yapay zekâ destekli yeni nesil bulut vardiya planlama platformudur."* *(Belirsiz jargon.)*
- **Pazar:** *"Dünyada 300 milyon mavi yaka çalışan var, bunun %1'ini alsak dev bir pazar."* *(Tepeden inme inandırıcılığı düşük hesap.)*
- **Ürün Slaydı:** 9 ayrı ekran görüntüsü ve 12 madde işareti.
- **İş Modeli:** *"Önce ücretsiz kullanıcı toplayıp sonra kurumsal paket satacağız."*

### Sonra: BLUF + ROI Odaklı Pitch (Puan: 90/100)
- **Açılış (Kayıptan Kaçınma + Çıpa):** *"200 çalışanlı bir fabrika müdürü her Pazar akşamı 6 saatini Excel'de vardiya çakışmalarını çözmeye harcıyor; buna rağmen fazla mesai hataları yılda 1,4 milyon TL'ye mal oluyor. ShiftFlow bu planı 4 dakikada sıfır çakışmayla üretir."*
- **Pazar (Bottom-Up):** *"Türkiye'de 100+ çalışanlı 6.400 üretim/perakende tesisi × Yıllık 6.000 \$ lisans = **38,4M \$** doğrudan adreslenebilir pazar (SAM)."*
- **Kanıt (Traction):** *"Son 90 günde 4 tekstil fabrikasında canlıya geçtik; ortalama fazla mesai sapması **%31 düştü** ve 4 fabrikanın 4'ü de yıllık sözleşmeye döndü."*
- **Talep (CTA):** *"Önümüzdeki 12 ayda 45 tesise ulaşmak için 350 bin \$ tohum yatırım turumuzu kapatıyoruz; bu hafta sonu yatırımcı veri odası erişimini paylaşmak isteriz."*
