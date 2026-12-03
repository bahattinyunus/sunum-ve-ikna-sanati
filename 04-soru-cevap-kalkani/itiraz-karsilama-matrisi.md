# İtiraz Karşılama Matrisi (10 Zorlu Senaryo)

Sunum sonrası gelen zorlu soruların %80'i aşağıdaki 10 arketipten birine girer. Her biri için **Neden Sorulur?**, **Yapılmaması Gereken Hata** ve doğrudan uyarlayabileceğiniz **Türkçe Cevap Kalıbı** aşağıdadır.

---

### 1. "Bunu zaten dev şirketler (Google/Microsoft/X) veya mevcut rakipler yapıyor, farkınız ne?"
- **Neden Sorulur?** Savunulabilir bir niş veya hendek (moat) olup olmadığını anlamak için.
- **Yapılmaması Gereken Hata:** *"Onlar çok kötü / çok hantal"* demek veya *"Biz daha ucuzuz"* ile yetinmek.
- **Cevap Kalıbı:**
  > *"Haklısınız, [Dev Rakip] genel amaçlı kullanımda çok güçlü. Bizim odaklandığımız [spesifik dikey/kısıt]ta ise onların genel mimarisi [X dakika/TL] ek entegrasyon gerektiriyor. Biz yalnızca bu iş akışını uçtan uca sıfır kurulumla çözdüğümüz için pilotlarda %3 kat daha hızlı devreye alındık."*

### 2. "Bu mimari / iş modeli büyüdüğünde ölçeklenir mi? Maliyeti patlamaz mı?"
- **Neden Sorulur?** Prototip ile gerçek üretim ortamı arasındaki farkı görüp görmediğinizi test etmek için.
- **Yapılmaması Gereken Hata:** *"Sorun olmaz, bulutta ölçeklenir"* gibi yüzeysel bir geçiştirme.
- **Cevap Kalıbı:**
  > *"Çok kritik bir soru. İlk sürümde maliyetin %70'ini [bileşen A] oluşturuyor. Bunun için [önbellekleme / toplu işleme / küçük model yönlendirme] uyguladık ve birim maliyeti [X]'e indirdik. Yedek 14. slaytta 10x ve 100x trafik senaryoları için birim maliyet tablomuz hazır, gösterebilirim."*

### 3. "Güvenlik, veri gizliliği veya KVKK/GDPR risklerini nasıl çözüyorsunuz?"
- **Neden Sorulur?** Kurumsal müşteride veya regüle sektörde projenin hukuka takılıp takılmayacağını görmek için.
- **Yapılmaması Gereken Hata:** *"Zaten HTTPS kullanıyoruz"* demek.
- **Cevap Kalıbı:**
  > *"Kurumsal müşterilerde ilk onay kapısının güvenlik olduğunu biliyoruz. Bu nedenle kişisel verileri (PII) işleme almadan önce kaynakta maskeliyoruz, veriyi yalnızca [bölge/şirket içi] ortamda tutuyoruz ve rol bazlı erişim ile denetim kaydı (audit log) tutuyoruz."*

### 4. "Ekibiniz bu alandan gelmiyor / daha önce bunu ölçeklemediniz, nasıl başaracaksınız?"
- **Neden Sorulur?** İcra kabiliyetine (Ethos) güvenmek için.
- **Yapılmaması Gereken Hata:** Alınganlık göstermek veya özgeçmiş savunmasına girmek.
- **Cevap Kalıbı:**
  > *"Bu soruyu bekliyor ve çok değerli buluyoruz. Doğrudan bu sektörden gelmememiz bize mevcut kalıplara takılmama avantajı verdi; ancak alan bilgisindeki boşluğu kapatmak için son 3 ayda [X sektör uzmanıyla] çalıştık ve [somut çıktı/pilot] ürettik."*

### 5. "Bu metrikler / tahminler fazla iyimser değil mi? Test ortamı gerçekçi miydi?"
- **Neden Sorulur?** Verileri şişirip şişirmediğinizi (cherry-picking) kontrol etmek için.
- **Yapılmaması Gereken Hata:** *"Hayır, verilerimiz kesinlikle doğru"* diye inatlaşmak.
- **Cevap Kalıbı:**
  > *"İyimser görünmesi çok doğal, çünkü bu ilk sonuçları [kapsam/koşul] altında ölçtük. Ancak en kötü durum (worst-case) senaryosunu da test ettik: gürültülü veya eksik veride bile performansımız %[Y] seviyesinin altına düşmüyor. Detaylı hata dağılımını paylaşabilirim."*

### 6. "Bütçemiz ve ekibimizin kapasitesi kısıtlı; bunu neden şu an önceliklendirelim?"
- **Neden Sorulur?** Yatırımın fırsat maliyetini (ROI ve aciliyet) tartmak için.
- **Yapılmaması Gereken Hata:** *"Çünkü bu teknoloji geleceğin trendi"* demek.
- **Cevap Kalıbı:**
  > *"Öncelik sıranızın dolu olduğunu biliyorum. Zaten büyük bir kaynak bağlamanızı istemiyoruz. Önerimiz mevcut ekibinizden yalnızca haftada 4 saat ayırarak 2 haftalık izole bir pilot yapmak; bu pilot mevcut [X kaybını] %25 azaltamazsa projeyi durdururuz."*

### 7. "Mevcut sistemden buraya geçiş maliyeti ve adaptasyon süresi çok yüksek olmaz mı?"
- **Neden Sorulur?** Değişim direncinden ve geçiş sırasındaki iş kesintisinden korkulduğu için.
- **Yapılmaması Gereken Hata:** *"Çok kolay, tek tıkla geçersiniz"* gibi gerçek dışı sözler vermek.
- **Cevap Kalıbı:**
  > *"Geçiş sancısı genelde projelerin önündeki en büyük engel. Bu yüzden 'hepsini söküp yeniden kurma' yerine mevcut sistemin yanına takılan bir köprü (adapter) yaklaşımı tasarladık; ilk 15 gün paralel çalışıp risk sıfırlandığında trafiği geçiriyoruz."*

### 8. Cevabını Gerçekten Bilmediğiniz Çok Niş Bir Teknik/Pazar Sorusu Geldiğinde
- **Neden Sorulur?** Bazen gerçekten merak edilir, bazen de dürüstlüğünüz (Ethos) ölçülür.
- **Yapılmaması Gereken Hata:** **Asla uydurmayın (blöf yapmayın)!** Tek bir yalan tahmin tüm güveni yıkar.
- **Cevap Kalıbı:**
  > *"Bu spesifik uç durumun kesin verisi şu an elimde yok ve sizi yanlış yönlendirecek bir tahminde bulunmak istemem. Ancak mantıksal çerçevesi şu [...]. Toplantıdan hemen sonra kesin ölçümü çıkarıp bugün saat 18:00'e kadar size e-posta ile ileteceğim."*

### 9. Agresif, Şüpheci veya Söz Keserek Meydan Okuyan Bir Dinleyici Geldiğinde
- **Neden Sorulur?** Konuşmacının baskı altında soğukkanlılığını koruyup koruyamadığını test etmek veya kendi statüsünü göstermek için.
- **Yapılmaması Gereken Hata:** Ses tonunu yükseltmek, laf yarıştırmak veya küçümsemek.
- **Cevap Kalıbı:**
  > *"Tamam, cümlemi durdurup doğrudan sizin işaret ettiğiniz noktaya gelelim; çünkü bu çekinceyi netleştirmeden ilerlememiz doğru olmaz. [Sakin, yavaş tempoyla 2 saniye durup] Sizin kaygınız tam olarak [X] noktasında yoğunlaşıyor, değil mi? Şöyle yanıtlayayım..."*

### 10. Konu Dışı veya Süreyi Tüketen Uzun Bir Tartışma Açıldığında
- **Neden Sorulur?** Dinleyici kendi özel gündemine kaymış olabilir.
- **Yapılmaması Gereken Hata:** Diğer tüm dinleyicileri sıkarak 5 dakika boyunca tek kişiyle ikili sohbete girmek.
- **Cevap Kalıbı:**
  > *"Bu konu derinlemesine incelemeyi hak eden çok önemli bir detay. Salondaki diğer başlıkların ve zamanımızın hakkını vermek için bunu not alıyorum; sunum biter bitmez kenarda ikimiz bunu 10 dakika detaylandıralım."* *(Buna "Park Etme / Parking Lot" tekniği denir.)*
