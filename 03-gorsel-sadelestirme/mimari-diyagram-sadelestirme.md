# Mimari Diyagram Sadeleştirme Rehberi

Mühendislerin sunumlarda yaptığı en yaygın hata, gerçek üretim ortamındaki tüm mikroservisleri, kuyrukları, izleme araçlarını ve veritabanı tablolarını **tek bir dev diyagrama** sıkıştırıp ekrana koymaktır. Dinleyici ekranda 25 kutu ve birbirini kesen oklar gördüğünde anlamaya çalışmaktan vazgeçer.

---

## 1. Üç Temel Diyagram Kuralı

1. **5–7 Düğüm Sınırı:** Tek bir slayt karesinde en fazla **5 ila 7 kutu** bulunmalıdır. Daha fazlası gerekiyorsa alt bileşenleri gruplayın veya bir sonraki slayta bölün.
2. **Soldan Sağa (veya Yukarıdan Aşağıya) Tek Akış Yönü:** Oklar geriye ve çapraza zıplamamalıdır. İdeal akış: `Girdi (Sol) → İşlem (Orta) → Çıktı/Etki (Sağ)`.
3. **Renk Anlam Taşımalıdır:** Rastgele gökkuşağı renkleri kullanmayın. Mevcut bileşenler nötr gri, **sizin geliştirdiğiniz veya vurguladığınız kırılma noktası** ise parlak vurgu renginde olsun.

---

## 2. Adım Adım İnşa (Progressive Disclosure) Tekniği

Karmaşık bir mimariyi tek seferde göstermek yerine **3 ardışık slaytta (veya animasyon adımında)** inşa edin:

- **Adım 1 (İskelet — 3 Kutu):** Kullanıcı → API Kapısı → Çekirdek Motor. *(Dinleyici ana akışı 2 saniyede kavrar.)*
- **Adım 2 (Darboğaz / Çözüm Katmanı):** Çekirdek Motor'un önüne eklenen Akıllı Önbellek / Kuyruk katmanını **vurgu rengiyle** ekleyin. *(Dinleyici fark yaratan noktayı görür.)*
- **Adım 3 (Güvenlik & Gözlemlenebilirlik):** Yalnızca jüri veya teknik ekip için kritikse izleme/yedekleme katmanını sönük gri çerçeveyle gösterin.

---

## 3. C4 Modeli Soyutlama Katmanları (Sunuma Göre Seviye Seçimi)

| C4 Seviyesi | Ne Gösterir? | Hangi Sunumda Kullanılır? |
| :--- | :--- | :--- |
| **Seviye 1: Sistem Bağlamı** | Kullanıcılar + Bizim Sistem + Dış Sistemler (3–5 kutu) | Yönetici sunumu, Yatırımcı pitch deck, Jüri girişi |
| **Seviye 2: Konteynerler** | Web/Mobil App, API, Worker, DB, Cache (5–7 kutu) | Teknik proje sunumu, Hackathon finali |
| **Seviye 3: Bileşenler** | Tek bir servisin iç modülleri | Derin mühendislik incelemesi veya Yedek Slayt (Appendix) |
| **Seviye 4: Kod / Sınıf** | Sınıf ilişkileri | **Genel sunumlarda kullanılmaz** (yalnızca kod incelemesinde) |

---

## 4. Örnek: Karmaşık vs. Sadeleştirilmiş Diyagram (Mermaid)

### Önce: Spagetti Mimari (Sunumda Kaçınılması Gereken)
*Aynı anda kimlik, log, metrik, yedekleme, kuyruk, önbellek ve 4 ayrı veritabanı tek slayta basıldığında okunamaz hale gelir:*

```mermaid
flowchart LR
    U[Kullanıcı] --> LB[Load Balancer]
    LB --> GW[API Gateway]
    GW --> AUTH[Auth Service]
    AUTH --> REDIS[(Redis Session)]
    GW --> ORD[Order Service]
    ORD --> KAFKA[[Kafka]]
    KAFKA --> PAY[Payment Worker]
    KAFKA --> NOTIF[Notification Worker]
    PAY --> PG[(Postgres)]
    ORD --> PG
    GW --> LOG[Log Collector]
    PAY --> LOG
    ORD --> LOG
    LOG --> ES[(Elasticsearch)]
    PG --> REPL[(Read Replica)]
    PG --> S3[(S3 Backup)]
```

### Sonra: Sunum İçin Sadeleştirilmiş Mimari (C4 Seviye 2 — 5 Düğüm)
*Aynı sistem, jüriye temel değer önerisini ve darboğaz çözümünü 3 saniyede anlatacak şekilde sadeleştirildi:*

```mermaid
flowchart LR
    A["İstemci / API Kapısı\n(Auth & TLS)"] --> B["Sipariş Motoru"]
    B --> C["Asenkron Olay Kuyruğu\n(Trafik Zirve Koruması)"]
    C --> D["Ödeme & Bildirim İşleyicileri"]
    D --> E[("Kalıcı Veri & Yedek\n(%99,95 Erişilebilirlik)")]

    style C fill:#F59E0B,stroke:#F8FAFC,color:#0F172A,stroke-width:2px
```

> **Konuşmacı Cümlesi:** *"Tüm yan servisleri çıkardığımızda sistemin kalbi bu 5 adımdan oluşuyor. Trafik 10 katına çıktığında bile sistemin çökmemesini sağlayan asıl kırılma noktası ortadaki **Asenkron Olay Kuyruğu**; detay sorarsanız yedek slaytta tüm servis topolojisini açabilirim."*
