# Hikâye Anlatımı ve 7 Kanca (Hook) Arketipi

Dinleyicilerin ilk 15 saniyede karar verdiği tek bir soru vardır: **"Telefonumu kapatıp bu kişiyi dinlemeye değer mi?"**
*"Merhaba, ben X, bugün size Y projesinden bahsedeceğim"* cümlesi, beynin otomatik olarak "rutin bilgi aktarımı" moduna geçip odaklanmayı kapatmasına neden olur. Bunun yerine aşağıdaki **7 Kanca Arketipinden** birini seçin.

---

## İlk 15 Saniye İçin 7 Kanca Arketipi

| # | Arketip | Ne Zaman Kullanılır? | Doğrudan Uyarlanabilir Örnek |
| :-: | :--- | :--- | :--- |
| **1** | **Şaşırtıcı İstatistik / Maliyet** | Ölçülebilir zaman, para veya hata kaybı varsa | *"Türkiye'deki orta ölçekli bir e-ticaret sitesi, yalnızca 400 milisaniyelik sayfa gecikmesi yüzünden her yıl cirosunun %7'sini kasada bırakıyor."* |
| **2** | **Karşı-Sezgi İddia (Contrarian)** | Yaygın bilinen bir "doğruyu" tersine çevirecekseniz | *"Bize hep daha fazla özellik eklemenin kullanıcıyı tutacağı söylendi; oysa son 200 ürün analizimiz bunun tam tersini kanıtladı."* |
| **3** | **Mikro Kriz Hikâyesi** | Problem insan hayatında gerçek bir panik yaratıyorsa | *"Saat gece 02:14. Canlı sistem çöktü ve nöbetçi mühendisin elinde birbirini tutmayan 14 farklı log ekranı var..."* |
| **4** | **"Ya Şöyle Olsaydı?" Vizyonu** | Mevcut sürtünmeyi sıfırlayan bir ürün sunuyorsanız | *"Ya yeni bir geliştiricinin ilk gün ortam kurulumunu 3 günde değil, tek bir linkle 90 saniyede tamamlaması mümkün olsaydı?"* |
| **5** | **Canlı Kıyaslama (Önce / Sonra)** | İki yöntemin farkı saniyeler içinde görülebiliyorsa | *"Solda geleneksel yöntemle 12 adımda yapılan rapor; sağda ise az sonra canlı göreceğiniz tek komutluk çıktı."* |
| **6** | **Keskin Soru (Zihni Açan)** | Karar vericinin gizli endişesini dile getirmek için | *"Şu an sisteminizdeki en kritik veritabanı yarın silinse, yedekten geri dönmeniz gerçekten kaç dakikanızı alır?"* |
| **7** | **Doğrudan Demo / Nesne ile Açılış** | Donanım, arayüz veya fiziksel bir çıktı varsa | *(Söz söylemeden 10 saniye canlı cihazı/arayüzü çalıştırıp sonucu gösterdikten sonra:)* *"Az önce gördüğünüz işlem arka planda 0 bulut bağlantısıyla gerçekleşti."* |

---

## Teknik Sunumlarda 3 Adımlı Hikâye Kurgusu (SCQA)

Barbara Minto'nun **SCQA (Situation – Complication – Question – Answer)** modeli, teknik bir konuyu sıkıcı bir rapordan çıkarıp akıcı bir hikâyeye dönüştürür:

```mermaid
flowchart LR
    S["1. DURUM (Situation)\nHerkesin kabul ettiği mevcut gerçek"] --> C["2. KIRILMA (Complication)\nİşleri bozan yeni problem/kısıt"]
    C --> Q["3. SORU (Question)\nZihinde doğan kritik soru"]
    Q --> A["4. CEVAP (Answer)\nSizin mimariniz ve çözümünüz"]
```

### SCQA Uygulama Örneği (Mühendislik Ekibine Sunum)
- **Durum:** *"Mikroservis sayımız son bir yılda 6'dan 28'e çıktı ve tüm ekip aynı CI/CD kuyruğunu paylaşıyor."*
- **Kırılma:** *"Ancak son çeyrekte tek bir derleme hattındaki bekleme süresi 4 dakikadan 34 dakikaya fırladı; günde toplam 18 mühendis-saat boşa gidiyor."*
- **Soru:** *"Mevcut sunucu bütçesini artırmadan derleme süresini tekrar 5 dakikanın altına nasıl indiririz?"*
- **Cevap:** *"Dağıtık önbellekli modüler pipeline mimarisiyle — şimdi adım adım etkisini görelim."*

---

## Kaçınılması Gereken 4 Kanca Tuzağı

1. **Sahte Özür:** *"Slaytlarım biraz dağınık, vaktim azdı..."* → İlk 5 saniyede güveni (Ethos) yok eder.
2. **İlgisiz Şaka / Sözlük Tanımı:** *"TDK'ya göre ikna şudur..."* → Dinleyiciyi uykuya geçirir.
3. **Kendi Özgeçmişiyle Uzun Giriş:** *"2015'te şuradan mezun oldum, sonra şurada çalıştım..."* → Önce problemi ve değeri verin; kim olduğunuz dinleyici merak ettiğinde zaten değerli olur.
4. **Kanca ile Ana Konunun Kopuk Olması:** Çarpıcı bir açılış cümlesi attıktan sonra sunumun geri kalanında o açılışa hiç dönmemek.
