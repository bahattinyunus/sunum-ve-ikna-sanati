# Örnek Yönetici Özeti ve BLUF Karar Notu (Önce / Sonra)

Üst yönetime (CTO / CFO / Genel Müdür) giden dokümanlarda ve 10 dakikalık kurul sunumlarında en sık yapılan hata, sayfalarca arka plan okuyup kararı son satıra saklamaktır.

---

## Önce: Klasik Teknik Rapor Girişi (Reddedilir veya Ertelenir)
> *"Son çeyrekte müşteri destek ekibimizin bilet sayısı %35 artmıştır. Ekibimiz PostgreSQL sorgularını incelemiş, mevcut CRM sistemimizin webhook gecikmeleri yaşadığını tespit etmiştir. Ayrıca piyasada üç farklı SaaS aracı incelenmiş, bunların KVKK uyumluluğu ve API limitleri analiz edilmiştir. Aşağıdaki 12 sayfada teknik detayları bulabilirsiniz..."*
*(Sorun: Yönetici 30 saniye okudu ama hâlâ ne önerildiğini, kaça mal olacağını ve kendisinden ne onay beklendiğini bilmiyor.)*

---

## Sonra: BLUF Karar Notu (İlk 30 Saniyede Karar Aldırır)

### Yönetici Özeti — Destek Otomasyonu Faz-1 Pilot Onayı
* **Önerilen Karar:** Müşteri destek hattının ilk yanıt katmanında **Seçenek C (Şirket İçi Hibrit Yönlendirme)** modelinin 6 haftalık pilotunun onaylanması.
* **Beklenen Etki (Logos):** İlk yanıt süresi `42 dk` → **`4 dk`** (-%90); yıllık operasyon tasarrufu **`3,4M TL`**; SLA ceza riskinde **`%40` azalma**.
* **İstenen Bütçe ve Süre:** **`450.000 TL`** (tek seferlik Faz-1 kurulumu) · **Başlangıç:** 15 Aralık · **Sorumlu:** Platform & Operasyon Ekibi.
* **Durdurma Kriteri (Go/No-Go):** 6. hafta sonunda otomatik çözülen basit bilet oranı `%35`'in altında kalırsa Faz-2 bütçesi açılmadan pilot sonlandırılır.

---

### Seçenekler Kıyaslaması (Tek Bakış)

| Seçenek | İlk Maliyet | KVKK / Veri Riski | 12 Aylık Net Etki | Tavsiye |
| :--- | :---: | :---: | :---: | :---: |
| **A. Mevcut Durumu Koru** | 0 TL | Düşük | -3,4M TL kayıp sürer | ❌ |
| **B. Dış Kaynak Bulut SaaS** | 1,2M TL/yıl | Orta-Yüksek (Dış aktarım) | +1,8M TL | Alternatif |
| **C. Şirket İçi Hibrit (Önerilen)** | **450B TL** | **Çok Düşük (Yerel ağ)** | **+2,95M TL** | ✅ **Onay** |
