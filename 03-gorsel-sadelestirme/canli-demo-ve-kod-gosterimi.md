# Canlı Demo ve Kod Gösterimi Rehberi

Teknik sunumların en kritik zirve (Peak) anı canlı demo veya kod gösterimidir; ancak hazırlıksız yapılan bir demo tüm emeği 30 saniyede gölgeleyebilir. Amaç **ne kadar çok kod yazdığınızı göstermek değil, sistemin çalıştığını ve kritik tasarım kararını kanıtlamaktır**.

---

## 1. Canlı Demo mu, Kayıtlı Video mu? (Karar Matrisi)

| Durum | Önerilen Format | Neden? |
| :--- | :--- | :--- |
| İşlem 5–45 sn içinde bitiyor ve ağ/API bağımlılığı düşük | **Canlı Demo (+ Yedek Video)** | Gerçeklik algısı ve jüri güveni en yüksek seviyededir |
| Eğitim/derleme süresi 2+ dakika sürüyor veya harici donanım riskli | **Hızlandırılmış Ekran Videosu (Canlı Anlatımla)** | Ölü sessizliği önler, zaman bütçesini korur |
| Salon interneti zayıf veya güvenlik duvarı portları engelliyor | **Yerel Önbellekli Demo veya Video** | *"İnternet yavaşmış kusura bakmayın"* kazasını sıfırlar |

---

## 2. Slaytta Kod Gösterme Kuralları

Bir slayta 40 satırlık IDE ekran görüntüsü koyarsanız arka sıradaki kimse tek bir harf okuyamaz.

1. **En Fazla 8–12 Satır Kuralı:** Yalnızca anlatacağınız mekanizmayı gösteren kritik fonksiyonu veya farkı (diff) koyun; importları ve boilerplate kodları çıkarın.
2. **Minimum 20–24 pt Font + Yüksek Kontrast:** Açık temalı projeksiyonda koyu metin, karanlık salonda temiz karanlık tema kullanın; syntax highlighting okunaklı olsun.
3. **Spot Işığı Tekniği (Spotlight):** Anlattığınız 2–3 satır dışındaki tüm satırların opaklığını düşürün (dimming) veya o satırları parlak vurgu çerçevesine alın.

### Örnek: Odaklı Kod Sunumu
```python
# ❌ KÖTÜ: 50 satırlık FastAPI dosyasının tamamını göstermek
# ✅ İYİ: Yalnızca performansı %90 artıran kritik önbellek katmanını göstermek
@cache(ttl=300, key_builder=tenant_aware_key)
async def get_risk_score(tenant_id: str, payload: RiskRequest) -> RiskScore:
    return await risk_engine.evaluate(tenant_id, payload)
```

---

## 3. Terminal ve IDE Gösterimi Kontrol Listesi (Sahne Öncesi)

- [ ] **Yazı Boyutunu Büyüt:** Tarayıcıyı `%150–175` zoom'a, IDE/terminali en az `20–22 pt` fonta getir.
- [ ] **Bildirimleri Sustur:** İşletim sisteminde **"Rahatsız Etme" (Do Not Disturb)** modunu aç; Slack, WhatsApp, Discord ve e-posta bildirimlerini kapat.
- [ ] **Temiz Masaüstü ve Tarayıcı Profili:** Sunuma özel temiz bir tarayıcı profili aç (yer imi çubuğu, kişisel sekmeler ve eklentiler görünmesin).
- [ ] **Tek Tuşla Çalışan Komutlar (Alias / Makefile):** Canlı yayında uzun URL veya karmaşık Docker komutu ezberden yazma; `make demo` veya hazır tarayıcı sekmeleri kullan.
- [ ] **Sırları Gizle:** `.env` dosyalarını veya API anahtarlarını ekranda açma riskine karşı demo sırasında yalnızca sahte/maskelenmiş ortam değişkenleri kullan.
