const STORAGE_DONE = 'sis_completed_lessons_v1';
const STORAGE_THEME = 'sis_theme_v1';
const STORAGE_RUBRIC = 'sis_rubric_v1';

let curriculum = null;
let flatLessons = [];
let mermaidModule = null;
let timerInterval = null;

const RUBRIC_CRITERIA = [
  { id: 'hook', label: '1. İlk 15 Sn Kanca (Hook)', tip: '01 — Hikâye Anlatımı ve 7 Kanca rehberinden bir açılış kalıbı seçin.' },
  { id: 'tension', label: '2. Problem ve Gerilim', tip: 'Çözülmeme maliyetini somut zaman, para veya riskle ölçün.' },
  { id: 'clarity', label: '3. Çözüm Netliği', tip: 'Feynman tekniğiyle jargonsuz tek cümlelik kırılma noktasını yazın.' },
  { id: 'logos', label: '4. Kanıt ve Veri (Logos)', tip: 'Her iddiayı İddia → Kanıt → Etki zincirine ve metriğe bağlayın.' },
  { id: 'ethos', label: '5. Güven ve Sınırlar (Ethos)', tip: 'Sistemin bilinen sınırını jüri sormadan dürüstçe çerçeveleyin.' },
  { id: 'visual', label: '6. Görsel Sadelik (%35+ Boşluk)', tip: 'Paragrafları konuşmacı notuna taşıyıp her slaytta tek fikir bırakın.' },
  { id: 'time', label: '7. Zaman Bütçesi (%85 Hedefi)', tip: 'Provada süreyi %85 seviyesine indirmek için destek slaytları Appendix’e alın.' },
  { id: 'delivery', label: '8. Ses, Tempo ve 2 Sn Duraksama', tip: 'Kritik sayılardan önce 2 sn duraksama koyup dolgu kelimelerini silin.' },
  { id: 'qa', label: '9. Soru-Cevap Kalkanı (K-Ç-K-D)', tip: 'En zor 5 soruyu Kırmızı Takım formuyla hazırlayıp Appendix ekleyin.' },
  { id: 'cta', label: '10. Eylem Çağrısı (CTA)', tip: '"Teşekkürler, sorular?" yerine tarih ve sorumlu içeren tek karar cümlesi yazın.' }
];

const AUDIENCE_PROFILES = [
  {
    id: 'tech',
    name: 'Teknik Jüri / Mühendislik',
    logos: 55,
    ethos: 30,
    pathos: 15,
    question: '“Mimari sağlam mı, darboğazları ve sınırları gerçekten biliyorlar mı?”',
    advice: 'C4 Seviye 2 diyagram (5–7 düğüm), canlı demo + Plan B ve p95/p99 test metriklerine odaklanın.',
    link: '#/ders/02-sunum-sablonlari/teknik-proje-sunumu'
  },
  {
    id: 'clevel',
    name: 'Üst Yönetim (C-Level)',
    logos: 45,
    ethos: 30,
    pathos: 25,
    question: '“Risk/maliyet dengesi nedir, stratejik hedefimizi nasıl hızlandırır?”',
    advice: 'BLUF uygulayın: ilk 60 saniyede önerilen kararı, ROI etkisini ve 3 seçenekli matrisi gösterin.',
    link: '#/ders/02-sunum-sablonlari/strateji-ve-yonetici-sunumu'
  },
  {
    id: 'investor',
    name: 'Yatırımcı / Girişim Jürisi',
    logos: 35,
    ethos: 35,
    pathos: 30,
    question: '“Pazar büyük mü, bu ekip teslim edebilir mi, büyüme hikâyesi ikna edici mi?”',
    advice: 'Bottom-Up TAM/SAM/SOM hesabı, erken çekiş (traction) ve ekibin problemle uyuşma kanıtını vurgulayın.',
    link: '#/ders/02-sunum-sablonlari/girisim-pitch-deck'
  },
  {
    id: 'b2b',
    name: 'B2B Müşteri / Alıcı',
    logos: 40,
    ethos: 25,
    pathos: 35,
    question: '“Mevcut pahalı problemimi ne kadar sürede ve hangi ROI ile çözüyor?”',
    advice: 'Özellik listesi okumayın; kayıp maliyeti + 3 odaklı demo akışı + risksiz 14 günlük pilot önerin.',
    link: '#/ders/02-sunum-sablonlari/musteri-ve-satis-sunumu'
  },
  {
    id: 'general',
    name: 'Genel İzleyici / Ekip Motivasyonu',
    logos: 20,
    ethos: 25,
    pathos: 55,
    question: '“Bu değişim benim işimi veya hayatımı neden ve nasıl iyileştirecek?”',
    advice: 'Sparkline gerilimi (Mevcut Durum vs. İdeal Gelecek), güçlü metaforlar ve Zirve-Son kuralını kullanın.',
    link: '#/ders/01-retorik-ve-ikna/logos-ethos-pathos'
  }
];

const OBJECTION_CARDS = [
  {
    q: '“Bunu zaten büyük teknoloji devleri yapıyor, sizin farkınız ne?”',
    why: 'Savunulabilir bir niş veya odak avantajınız olup olmadığını test eder.',
    answer: 'Kabul Et: “Genel amaçlı kullanımda dev rakipler çok güçlü.” → Çerçevele: “Ancak bu spesifik dikeyde onların genel yapısı X gün ek entegrasyon istiyor.” → Kanıtla: “Biz yalnızca bu akışı sıfır kurulumla çözdüğümüz için pilotlarda 3 kat hızlı devreye alındık.” → Doğrula: “Odak farkımız netleşti mi?”'
  },
  {
    q: '“Bu sistem 10x trafikte ölçeklenir mi? Bulut maliyeti kârı eritmez mi?”',
    why: 'Prototip ile gerçek üretim ortamı arasındaki mühendislik farkını ölçer.',
    answer: 'Kabul Et: “Birim maliyet sürdürülebilirliği ilk baktığımız riskti.” → Çerçevele: “İlk sürümde maliyetin %70’i A katmanından geliyor.” → Kanıtla: “TTL önbellek ve toplu işleme ile 10x yükte ek maliyeti aylık 180 $’da tuttuk; Yedek 14. slaytta tablo hazır.” → Doğrula: “Ölçek projeksiyonu sorunuzu karşıladı mı?”'
  },
  {
    q: '“Veri gizliliği ve KVKK/GDPR uyumluluğunu nasıl sağlıyorsunuz?”',
    why: 'Kurumsal satışta projenin hukuk/IT vetosuna takılıp takılmayacağını görür.',
    answer: 'Kabul Et: “İlk onay kapısının güvenlik olduğunu biliyoruz.” → Kanıtla: “Kişisel verileri işleme almadan önce kaynakta maskeliyoruz, yerel bölgede saklıyoruz ve tam denetim kaydı (audit log) tutuyoruz.” → Doğrula: “Güvenlik ekibiniz için mimari eki paylaşmamı ister misiniz?”'
  },
  {
    q: '“Bu spesifik teknik uç durumun kesin performans verisi nedir?” (Cevabı bilmiyorsanız)',
    why: 'Dürüstlüğünüzü (Ethos) ve baskı altında blöf yapıp yapmadığınızı test eder.',
    answer: '“Bu spesifik uç durumun kesin ölçümü şu an elimde yok ve sizi yanıltacak bir tahminde bulunmak istemem. Mantıksal beklentimiz X yönünde; toplantıdan hemen sonra testi çalıştırıp bugün 18:00’e kadar kesin sonucu ileteceğim.”'
  },
  {
    q: '“Ekibinizin bütçesi ve zamanı kısıtlı, bunu neden şimdi önceliklendirelim?”',
    why: 'Yatırımın fırsat maliyetini ve geçiş sürtünmesini tartar.',
    answer: 'Kabul Et: “Ekip kapasitenizin dolu olduğunu biliyoruz.” → Çerçevele & Kanıtla: “Büyük geçiş önermiyoruz; haftada yalnızca 4 saatlik katkıyla 2 haftalık gölge pilot yapalım. Yanıt süresi %25 düşmezse sıfır maliyetle durduruyoruz.”'
  }
];

const QUIZ_QUESTIONS = [
  {
    q: 'Bir teknik sunumun ilk 15 saniyesinde dinleyicinin dikkatini kilitlemek için en zayıf açılış hangisidir?',
    opts: [
      'Ölçülebilir bir maliyet veya zaman kaybı istatistiğiyle başlamak',
      '“Merhaba, ben Ali. Bugün size X teknolojisini kullanarak yaptığımız projeyi anlatacağım” demek',
      'Yaşanmış gerçek bir mikro kriz anını 2 cümlede canlandırmak',
      'Dinleyicinin gizli endişesini hedefleyen keskin bir soru sormak'
    ],
    ans: 1,
    exp: 'Klasik “Merhaba, bugün size X anlatacağım” girişi beyni pasif moda geçirir. İlk 15 saniyede 7 Kanca arketipinden biri kullanılmalıdır.'
  },
  {
    q: 'Üst düzey yöneticilere (C-Level) yapılan sunumlarda uygulanan BLUF ilkesinin anlamı nedir?',
    opts: [
      'Teknik detayları uzun uzun anlatıp tavsiye kararını son slayta saklamak',
      'Önerilen kararı, beklenen etkiyi ve istenen onayı daha ilk içerik slaytında söylemek',
      'En az 25 slaytla tüm kaynak kodlarını göstermek',
      'Sadece duygusal hikâyelere odaklanıp finansal verileri gizlemek'
    ],
    ans: 1,
    exp: 'BLUF (Bottom Line Up Front), yöneticinin ilk 60 saniyede kararı görmesini sağlar; gerekçeler ve seçenek matrisi hemen ardından gelir.'
  },
  {
    q: 'Karmaşık bir mikroservis mimarisini sunum slaydına koyarken önerilen maksimum düğüm (kutu) sayısı kaçtır?',
    opts: ['20–25 düğüm', '15–18 düğüm', '5–7 düğüm', 'Tek kutu dışında hiçbir kutu konmamalı'],
    ans: 2,
    exp: 'İnsan çalışma belleği (Miller Yasası) sınırlıdır. Tek karede 5–7 düğüm sınırı ve soldan sağa akış 3 saniyede kavranmayı sağlar.'
  },
  {
    q: 'Canlı demo sahnede donar ve 10 saniye içinde açılmazsa ne yapılmalıdır?',
    opts: [
      '2 dakika boyunca terminali açıp canlı debug yapmaya çalışmak',
      'Sürekli özür dileyip salonun internetini suçlamak',
      'Özür dilemeden gömülü Plan B (yüksek çözünürlüklü ekran kaydı) videosuna geçmek',
      'Sunumu o anda yarıda kesip soru-cevaba geçmek'
    ],
    ans: 2,
    exp: '10 Saniye Kuralı: İkinci denemede de açılmazsa zamanı korumak için önceden hazırlanmış Plan B videosuna geçilir.'
  },
  {
    q: 'Provada 10 dakikalık bir sunum için hedeflenmesi gereken ideal bitiş süresi nedir?',
    opts: ['Tam 10 dakika 30 saniye', '8,5 dakika (%85 süre bütçesi)', '4 dakika', '12 dakika'],
    ans: 1,
    exp: 'Sürenin %85’inde bitirmek (10 dk için ~8,5 dk), sahnedeki heyecan, demo gecikmeleri ve geçişler için %15 sigorta payı bırakır.'
  },
  {
    q: 'Sert bir jüri itirazı geldiğinde uygulanması gereken K-Ç-K-D sırası hangisidir?',
    opts: [
      'Karşı Çık → Çarpıt → Kapat → Dağıt',
      'Kabul Et → Çerçevele → Kanıtla → Doğrula',
      'Kaçın → Çevir → Konuş → Devam Et',
      'Kız → Çekiş → Kısalt → Durdur'
    ],
    ans: 1,
    exp: 'Önce sorunun haklı payını kabul etmek gerilimi düşürür; ardından endişeyi çerçeveleyip veri/Yedek Slayt ile kanıtlanır ve doğrulanır.'
  },
  {
    q: 'Zirve-Son Kuralı (Peak-End Rule) gereği sunumu asla hangi cümleyle bitirmemelisiniz?',
    opts: [
      'Tarih ve sorumlu içeren tek cümlelik Eylem Çağrısı (CTA) ile',
      'Pilot kurulum için somut onay talebiyle',
      '“Sorularınız var mı? Teşekkürler” diyerek sönük biçimde',
      'Soru-cevap bittikten sonra kapanış mesajını tekrarlayarak'
    ],
    ans: 2,
    exp: 'Dinleyici sunumun son 30 saniyesini hatırlar. Önce soruları alın, en sonda ise net CTA cümlesiyle kapanışı mühürleyin.'
  },
  {
    q: 'Bir sunumun kendi içindeki 100 Puanlık Rubrik testinde kritik jüri önüne çıkmadan önceki minimum baraj puanı kaçtır?',
    opts: ['45 puan', '55 puan', '75 puan', '100 puan'],
    ans: 2,
    exp: '75 puanın altındaki sunumlar doğrudan sahneye çıkarılmaz; en zayıf 2 kriter düzeltilir veya akış yeniden kurgulanır.'
  },
  {
    q: 'Girişim Pitch Deck’te yatırımcıyı ikna eden pazar büyüklüğü (SAM/SOM) hesabı nasıl yapılmalıdır?',
    opts: [
      '“Küresel pazar 500 milyar $, %1’ini alsak yeter” (Top-Down)',
      '“Gerçek ulaşılabilir müşteri sayısı × Yıllık sözleşme bedeli” (Bottom-Up)',
      'Hiçbir sayı vermeden “Pazar çok büyük” demek',
      'Sadece sosyal medya takipçi sayısını yazmak'
    ],
    ans: 1,
    exp: 'Bottom-Up hesap, gerçek müşteri segmentine dayandığı için yatırımcı gözünde somut ve savunulabilir tek yöntemdir.'
  },
  {
    q: 'Bilmediğiniz çok niş bir teknik soru geldiğinde Ethos’u (güveni) koruyan doğru tepki nedir?',
    opts: [
      'Akla yakın görünen bir rakam uydurup kendinden emin söylemek',
      'Soruyu soranı teknik bilmemekle suçlamak',
      'Verinin elde olmadığını dürüstçe söyleyip ne zaman kesin yanıtı ileteceğini belirtmek',
      'Konuyu hemen başka bir slayta çevirip soruyu görmezden gelmek'
    ],
    ans: 2,
    exp: 'Tek bir yanlış tahmin (blöf) tüm güveni yıkar; bilmediğini dürüstçe söyleyip takip saati vermek olgunluk ve güven kazandırır.'
  }
];

function getDoneSet() {
  try {
    return new Set(JSON.parse(localStorage.getItem(STORAGE_DONE) || '[]'));
  } catch {
    return new Set();
  }
}

function saveDoneSet(set) {
  localStorage.setItem(STORAGE_DONE, JSON.stringify([...set]));
}

function updateProgressUI() {
  if (!curriculum) return;
  const done = getDoneSet();
  const total = curriculum.totalLessons || 1;
  const count = [...done].filter((id) => flatLessons.some((l) => l.id === id)).length;
  const pct = Math.round((count / total) * 100);
  const txt = document.getElementById('progressText');
  const fill = document.getElementById('progressMiniFill');
  if (txt) txt.textContent = `%${pct}`;
  if (fill) fill.style.width = `${pct}%`;
}

function initTheme() {
  const saved = localStorage.getItem(STORAGE_THEME) || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
  const icon = document.getElementById('themeIcon');
  if (icon) icon.textContent = saved === 'dark' ? '☀' : '☾';

  document.getElementById('themeToggle')?.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem(STORAGE_THEME, next);
    if (icon) icon.textContent = next === 'dark' ? '☀' : '☾';
  });
}

function renderSidebar(activeLessonId = null) {
  const tree = document.getElementById('sidebarTree');
  if (!tree || !curriculum) return;
  const done = getDoneSet();

  tree.innerHTML = curriculum.modules
    .map((mod) => {
      const hasActive = mod.lessons.some((l) => l.id === activeLessonId);
      const isOpen = hasActive || (!activeLessonId && mod.number === '01');
      return `
        <div class="mod-group">
          <button type="button" class="mod-toggle ${isOpen ? 'open' : ''}" data-mod="${mod.id}">
            <span style="display:flex;align-items:center;gap:0.45rem;">
              <span class="mod-num">${mod.number}</span>
              <span>${mod.title}</span>
            </span>
            <span>${isOpen ? '▾' : '▸'}</span>
          </button>
          <div class="mod-lessons ${isOpen ? 'open' : ''}">
            ${mod.lessons
              .map((l) => {
                const isActive = l.id === activeLessonId;
                const isDone = done.has(l.id);
                return `
                  <a href="#/ders/${l.id}" class="lesson-link ${isActive ? 'active' : ''}">
                    <span>${l.isIntro ? 'Modül Girişi' : l.title}</span>
                    ${isDone ? '<span class="done-dot" title="Tamamlandı">✓</span>' : ''}
                  </a>
                `;
              })
              .join('')}
          </div>
        </div>
      `;
    })
    .join('');

  tree.querySelectorAll('.mod-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.nextElementSibling;
      btn.classList.toggle('open');
      next.classList.toggle('open');
    });
  });
}

function setupSearch() {
  const input = document.getElementById('searchInput');
  const box = document.getElementById('searchResults');
  if (!input || !box) return;

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      input.focus();
    }
    if (e.key === 'Escape') {
      box.classList.add('hidden');
    }
  });

  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    if (q.length < 2) {
      box.classList.add('hidden');
      box.innerHTML = '';
      return;
    }
    const hits = flatLessons.filter((l) => l.searchText.includes(q)).slice(0, 8);
    if (hits.length === 0) {
      box.innerHTML = '<div class="search-item"><span>Eşleşen ders bulunamadı.</span></div>';
    } else {
      box.innerHTML = hits
        .map((h) => {
          const mod = curriculum.modules.find((m) => m.id === h.moduleId);
          return `
            <a href="#/ders/${h.id}" class="search-item">
              <small>${mod ? `${mod.number} — ${mod.title}` : h.moduleId}</small>
              <strong>${h.title}</strong>
              <span>${h.excerpt}</span>
            </a>
          `;
        })
        .join('');
    }
    box.classList.remove('hidden');
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-box')) {
      box.classList.add('hidden');
    }
  });
}

function renderHome() {
  const main = document.getElementById('mainContent');
  const done = getDoneSet();
  const completedCount = [...done].filter((id) => flatLessons.some((l) => l.id === id)).length;

  main.innerHTML = `
    <section class="hero-card">
      <img src="./assets/banner-hero.jpg" alt="Sunum ve İkna Sanatı Kapak İllüstrasyonu" class="hero-img" />
      <div class="hero-body">
        <span class="eyebrow">◆ 8 Modül · ${curriculum.totalLessons} Ders · İnteraktif Atölye</span>
        <h1>Sunum ve İkna Sanatı Akademisi</h1>
        <p>
          Teknik derinliği olan projeleri jüriye, yöneticiye, yatırımcıya veya müşteriye net biçimde anlatma;
          karmaşıklığı sadeleştirme ve dinleyiciyi eyleme geçirme disiplini.
        </p>
        <div class="cta-row">
          <a href="#/ders/01-retorik-ve-ikna/giris" class="btn btn-primary">Eğitime Başla →</a>
          <a href="#/araclar" class="btn btn-secondary">100 Puanlık Rubrik &amp; Kronometre</a>
          <a href="#/sinav" class="btn btn-secondary">10 Soruluk Bilgi Sınavı</a>
        </div>
      </div>
    </section>

    <section class="stats-grid">
      <div class="stat-card"><strong>8 Modül</strong><span>Uçtan uca yapılandırılmış müfredat</span></div>
      <div class="stat-card"><strong>${curriculum.totalLessons} Ders</strong><span>Yaklaşık ${curriculum.totalMinutes} dk okuma ve uygulama</span></div>
      <div class="stat-card"><strong>${completedCount} / ${curriculum.totalLessons}</strong><span>Tamamlanan ders ilerlemeniz</span></div>
      <div class="stat-card"><strong>4 Araç + Quiz</strong><span>Rubrik, Kronometre, Pusula, İtiraz &amp; Sınav</span></div>
    </section>

    <div class="section-head">
      <div>
        <h2>Müfredat Modülleri</h2>
        <p>Sırayla takip edebilir veya ihtiyacınız olan sahne senaryosuna doğrudan geçebilirsiniz.</p>
      </div>
    </div>

    <section class="module-grid">
      ${curriculum.modules
        .map((mod) => {
          const modDone = mod.lessons.filter((l) => done.has(l.id)).length;
          return `
            <article class="module-card">
              <div>
                <div class="module-card-top">
                  <span class="mod-num">${mod.number}</span>
                  <span class="module-badge">${mod.badge}</span>
                </div>
                <h3><a href="#/ders/${mod.lessons[0].id}" style="color:var(--text)">${mod.title}</a></h3>
                <p>${mod.summary}</p>
              </div>
              <div class="module-meta">
                <span>${mod.lessonCount} Ders · ~${mod.totalMinutes} dk</span>
                <span style="color:var(--emerald);font-weight:700">${modDone}/${mod.lessonCount} Tamamlandı</span>
              </div>
            </article>
          `;
        })
        .join('')}
    </section>

    <div class="section-head">
      <div>
        <h2>Temel Görsel Modeller</h2>
        <p>Eğitim boyunca referans alacağınız retorik, anlatı, sadeleştirme ve sahne kontrol diyagramları.</p>
      </div>
    </div>

    <section class="visual-grid">
      <figure class="visual-card">
        <img src="./assets/aristoteles-retorik.jpg" alt="Logos, Ethos ve Pathos" loading="lazy" />
        <figcaption>1. Aristoteles Retoriği: Logos, Ethos ve Pathos Dengesi</figcaption>
      </figure>
      <figure class="visual-card">
        <img src="./assets/anlati-mimarisi.jpg" alt="5 Aşamalı Anlatı Mimarisi" loading="lazy" />
        <figcaption>2. 5 Aşamalı Anlatı Mimarisi (A Noktasından B Noktasına)</figcaption>
      </figure>
      <figure class="visual-card">
        <img src="./assets/sahne-ve-slayt.svg" alt="Slayt Sadeleştirme Karşılaştırması" loading="lazy" />
        <figcaption>3. Slayt Teleprompter Değildir: Önce / Sonra Sadeleştirme</figcaption>
      </figure>
      <figure class="visual-card">
        <img src="./assets/soru-cevap-kalkani.svg" alt="4 Adımlı İtiraz Kalkanı" loading="lazy" />
        <figcaption>4. Soru-Cevap Kalkanı: Kabul Et → Çerçevele → Kanıtla → Doğrula</figcaption>
      </figure>
    </section>
  `;
}

async function renderMermaidBlocks(container) {
  const nodes = container.querySelectorAll('.mermaid');
  if (nodes.length === 0) return;
  try {
    if (!mermaidModule) {
      const mod = await import('https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs');
      mermaidModule = mod.default;
      mermaidModule.initialize({
        startOnLoad: false,
        theme: document.documentElement.getAttribute('data-theme') === 'light' ? 'default' : 'dark'
      });
    }
    await mermaidModule.run({ nodes });
  } catch {
    // Offline fallback: leave readable source inside box
  }
}

function renderLesson(lessonId) {
  const main = document.getElementById('mainContent');
  const idx = flatLessons.findIndex((l) => l.id === lessonId);
  if (idx === -1) {
    main.innerHTML = `<div class="tool-panel"><h2>Ders bulunamadı</h2><p><a href="#/">Ana sayfaya dön</a></p></div>`;
    return;
  }

  const lesson = flatLessons[idx];
  const mod = curriculum.modules.find((m) => m.id === lesson.moduleId);
  const prev = idx > 0 ? flatLessons[idx - 1] : null;
  const next = idx < flatLessons.length - 1 ? flatLessons[idx + 1] : null;
  const done = getDoneSet();
  const isDone = done.has(lesson.id);

  main.innerHTML = `
    <div class="lesson-header">
      <div class="lesson-crumb">
        <a href="#/">Akademi</a> ›
        <span>${mod ? `${mod.number} — ${mod.title}` : lesson.moduleId}</span> ›
        <span>~${lesson.readMinutes} dk okuma (${lesson.words} kelime)</span>
      </div>
      <div class="lesson-actions-top">
        <span class="eyebrow">${mod ? mod.badge : 'Ders'}</span>
        <button id="toggleDoneBtn" type="button" class="complete-btn ${isDone ? 'done' : ''}">
          ${isDone ? '✓ Ders Tamamlandı' : '○ Tamamlandı Olarak İşaretle'}
        </button>
      </div>
    </div>

    <article class="prose">
      ${lesson.html}
    </article>

    <div class="lesson-nav-bottom">
      ${prev ? `<a href="#/ders/${prev.id}" class="nav-card"><small>← Önceki Ders</small><strong>${prev.title}</strong></a>` : '<div></div>'}
      ${next ? `<a href="#/ders/${next.id}" class="nav-card" style="text-align:right"><small>Sonraki Ders →</small><strong>${next.title}</strong></a>` : '<div></div>'}
    </div>
  `;

  document.getElementById('toggleDoneBtn')?.addEventListener('click', () => {
    const current = getDoneSet();
    if (current.has(lesson.id)) current.delete(lesson.id);
    else current.add(lesson.id);
    saveDoneSet(current);
    updateProgressUI();
    renderSidebar(lesson.id);
    renderLesson(lesson.id);
  });

  main.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const code = btn.closest('.code-wrap')?.querySelector('code')?.textContent || '';
      try {
        await navigator.clipboard.writeText(code);
        btn.textContent = 'Kopyalandı ✓';
        setTimeout(() => (btn.textContent = 'Kopyala'), 1500);
      } catch {
        btn.textContent = 'Seçip Kopyalayın';
      }
    });
  });

  renderMermaidBlocks(main);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderTools() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
  const main = document.getElementById('mainContent');

  main.innerHTML = `
    <div class="section-head" style="margin-top:0">
      <div>
        <span class="eyebrow">İnteraktif Atölye</span>
        <h1 style="margin:0.5rem 0 0.25rem">Sunum Hazırlık ve Prova Araçları</h1>
        <p>Sunumunuzu sahneye çıkmadan önce ölçün, süre bütçesini hesaplayın ve itirazlara karşı test edin.</p>
      </div>
    </div>

    <div class="tool-tabs">
      <button type="button" class="tool-tab active" data-tab="rubric">1. 100 Puanlık Rubrik</button>
      <button type="button" class="tool-tab" data-tab="timer">2. Süre Hesaplayıcı &amp; Kronometre</button>
      <button type="button" class="tool-tab" data-tab="compass">3. Dinleyici İkna Pusulası</button>
      <button type="button" class="tool-tab" data-tab="objections">4. K-Ç-K-D İtiraz Kartları</button>
    </div>

    <div id="tab-rubric" class="tool-panel"></div>
    <div id="tab-timer" class="tool-panel hidden"></div>
    <div id="tab-compass" class="tool-panel hidden"></div>
    <div id="tab-objections" class="tool-panel hidden"></div>
  `;

  main.querySelectorAll('.tool-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      main.querySelectorAll('.tool-tab').forEach((b) => b.classList.remove('active'));
      main.querySelectorAll('.tool-panel').forEach((p) => p.classList.add('hidden'));
      btn.classList.add('active');
      document.getElementById(`tab-${btn.dataset.tab}`)?.classList.remove('hidden');
    });
  });

  initRubricTool();
  initTimerTool();
  initCompassTool();
  initObjectionsTool();
}

function initRubricTool() {
  const host = document.getElementById('tab-rubric');
  let scores = {};
  try {
    scores = JSON.parse(localStorage.getItem(STORAGE_RUBRIC) || '{}');
  } catch {
    scores = {};
  }
  RUBRIC_CRITERIA.forEach((c) => {
    if (typeof scores[c.id] !== 'number') scores[c.id] = 7;
  });

  function paint() {
    const total = RUBRIC_CRITERIA.reduce((sum, c) => sum + scores[c.id], 0);
    let band = { text: '0–69: Akışı Yeniden Kurgula', color: 'var(--red)' };
    if (total >= 85) band = { text: '85–100: Sahneye Hazır', color: 'var(--emerald)' };
    else if (total >= 70) band = { text: '70–84: En Zayıf 2 Kriteri Düzelt', color: 'var(--gold)' };

    const weakest = [...RUBRIC_CRITERIA]
      .sort((a, b) => scores[a.id] - scores[b.id])
      .slice(0, 2);

    host.innerHTML = `
      <div class="score-banner">
        <div>
          <div style="font-size:0.82rem;color:var(--text-muted)">Toplam Sunum Hazırlık Puanı</div>
          <div class="score-num" style="color:${band.color}">${total} / 100</div>
          <strong style="color:${band.color}">${band.text}</strong>
        </div>
        <div style="max-width:460px;font-size:0.86rem;color:var(--text-soft)">
          <strong>Öncelikli İyileştirme Reçetesi:</strong>
          <ul style="margin:0.35rem 0 0;padding-left:1.1rem">
            ${weakest.map((w) => `<li><strong>${w.label} (${scores[w.id]}/10):</strong> ${w.tip}</li>`).join('')}
          </ul>
        </div>
      </div>

      <div>
        ${RUBRIC_CRITERIA.map(
          (c) => `
          <div class="rubric-row">
            <label for="r-${c.id}"><strong>${c.label}</strong></label>
            <input id="r-${c.id}" type="range" min="0" max="10" value="${scores[c.id]}" data-cid="${c.id}" />
            <strong style="text-align:right;color:var(--cyan)">${scores[c.id]}/10</strong>
          </div>`
        ).join('')}
      </div>
    `;

    host.querySelectorAll('input[type="range"]').forEach((inp) => {
      inp.addEventListener('input', () => {
        scores[inp.dataset.cid] = Number(inp.value);
        localStorage.setItem(STORAGE_RUBRIC, JSON.stringify(scores));
        paint();
      });
    });
  }

  paint();
}

function initTimerTool() {
  const host = document.getElementById('tab-timer');
  let minutes = 10;
  let elapsed = 0;
  let running = false;

  function fmt(sec) {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function currentStage(sec, totalSec) {
    const r = totalSec > 0 ? sec / totalSec : 0;
    if (r < 0.1) return '1. Aşama: Kanca (%10)';
    if (r < 0.3) return '2. Aşama: Gerilim (%20)';
    if (r < 0.65) return '3. Aşama: Mimari ve Çözüm (%35)';
    if (r < 0.9) return '4. Aşama: Kanıt ve Etki (%25)';
    if (r <= 1) return '5. Aşama: Eylem Çağrısı — CTA (%10)';
    return 'Süre Aşıldı! Toparlayıp CTA ile kapatın.';
  }

  function render() {
    const totalSec = minutes * 60;
    const bufferSec = Math.round(totalSec * 0.85);
    const stages = [
      ['1. Kanca (Hook)', 0.1],
      ['2. Gerilim (Problem)', 0.2],
      ['3. Mimari ve Çözüm', 0.35],
      ['4. Kanıt ve Etki', 0.25],
      ['5. Eylem Çağrısı (CTA)', 0.1]
    ];

    host.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;gap:0.5rem;align-items:center;margin-bottom:1rem">
        <span style="font-size:0.86rem;font-weight:700">Sunum Süresi:</span>
        ${[3, 5, 10, 15, 20, 45]
          .map(
            (m) =>
              `<button type="button" class="btn btn-secondary" style="padding:0.4rem 0.75rem;${
                minutes === m ? 'border-color:var(--gold);color:var(--gold)' : ''
              }" data-min="${m}">${m} dk</button>`
          )
          .join('')}
        <input id="customMin" type="number" min="1" max="120" value="${minutes}" style="width:76px;padding:0.42rem;border-radius:8px;border:1px solid var(--border);background:var(--bg);color:var(--text)" />
      </div>

      <div class="score-banner">
        <div>
          <div style="font-size:0.82rem;color:var(--text-muted)">Canlı Prova Kronometresi (Hedef %85: ${fmt(bufferSec)})</div>
          <div id="timerClock" class="timer-display">${fmt(elapsed)} <span style="font-size:1rem;color:var(--text-muted)">/ ${fmt(totalSec)}</span></div>
          <div id="timerStage" style="font-weight:700;color:var(--gold)">${currentStage(elapsed, bufferSec)}</div>
        </div>
        <div class="cta-row">
          <button id="tStart" type="button" class="btn btn-primary">${running ? 'Duraklat' : 'Başlat'}</button>
          <button id="tReset" type="button" class="btn btn-secondary">Sıfırla</button>
        </div>
      </div>

      <div class="table-wrap">
        <table style="width:100%;border-collapse:collapse">
          <thead><tr><th style="text-align:left;padding:0.6rem">Aşama</th><th style="text-align:center;padding:0.6rem">Pay</th><th style="text-align:center;padding:0.6rem">Slot Süresi</th><th style="text-align:center;padding:0.6rem">%85 Prova Hedefi</th></tr></thead>
          <tbody>
            ${stages
              .map(
                ([name, ratio]) => `
              <tr>
                <td style="padding:0.6rem;border-top:1px solid var(--border)"><strong>${name}</strong></td>
                <td style="text-align:center;padding:0.6rem;border-top:1px solid var(--border)">%${Math.round(ratio * 100)}</td>
                <td style="text-align:center;padding:0.6rem;border-top:1px solid var(--border)">${fmt(Math.round(totalSec * ratio))}</td>
                <td style="text-align:center;padding:0.6rem;border-top:1px solid var(--border);color:var(--emerald);font-weight:700">${fmt(Math.round(bufferSec * ratio))}</td>
              </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>
    `;

    host.querySelectorAll('[data-min]').forEach((b) => {
      b.addEventListener('click', () => {
        minutes = Number(b.dataset.min);
        render();
      });
    });

    host.querySelector('#customMin')?.addEventListener('change', (e) => {
      const val = Math.max(1, Math.min(120, Number(e.target.value) || 10));
      minutes = val;
      render();
    });

    host.querySelector('#tStart')?.addEventListener('click', () => {
      running = !running;
      if (running) {
        timerInterval = setInterval(() => {
          elapsed++;
          const clk = document.getElementById('timerClock');
          const stg = document.getElementById('timerStage');
          if (clk) clk.innerHTML = `${fmt(elapsed)} <span style="font-size:1rem;color:var(--text-muted)">/ ${fmt(minutes * 60)}</span>`;
          if (stg) stg.textContent = currentStage(elapsed, Math.round(minutes * 60 * 0.85));
        }, 1000);
      } else {
        clearInterval(timerInterval);
        timerInterval = null;
      }
      render();
    });

    host.querySelector('#tReset')?.addEventListener('click', () => {
      running = false;
      clearInterval(timerInterval);
      timerInterval = null;
      elapsed = 0;
      render();
    });
  }

  render();
}

function initCompassTool() {
  const host = document.getElementById('tab-compass');
  let selectedId = AUDIENCE_PROFILES[0].id;

  function render() {
    const p = AUDIENCE_PROFILES.find((x) => x.id === selectedId) || AUDIENCE_PROFILES[0];
    host.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-bottom:1.1rem">
        ${AUDIENCE_PROFILES.map(
          (prof) =>
            `<button type="button" class="btn btn-secondary" style="padding:0.45rem 0.8rem;${
              prof.id === selectedId ? 'border-color:var(--cyan);color:var(--cyan)' : ''
            }" data-pid="${prof.id}">${prof.name}</button>`
        ).join('')}
      </div>

      <div class="score-banner" style="display:block">
        <div style="font-size:0.8rem;color:var(--text-muted)">Birincil Karar Sorusu</div>
        <h3 style="margin:0.25rem 0 0.6rem;color:var(--gold)">${p.question}</h3>
        <p style="margin:0;color:var(--text-soft)">${p.advice} — <a href="${p.link}">İlgili Şablona Git →</a></p>
      </div>

      <div class="compass-bars">
        <div>
          <div style="display:flex;justify-content:space-between;font-size:0.85rem;margin-bottom:4px"><strong>LOGOS (Mantık, Veri &amp; Mimari)</strong><span>%${p.logos}</span></div>
          <div class="bar-track"><div class="bar-fill" style="width:${p.logos}%;background:var(--cyan)"></div></div>
        </div>
        <div>
          <div style="display:flex;justify-content:space-between;font-size:0.85rem;margin-bottom:4px"><strong>ETHOS (Güven, Hazırlık &amp; Sınırlar)</strong><span>%${p.ethos}</span></div>
          <div class="bar-track"><div class="bar-fill" style="width:${p.ethos}%;background:var(--gold)"></div></div>
        </div>
        <div>
          <div style="display:flex;justify-content:space-between;font-size:0.85rem;margin-bottom:4px"><strong>PATHOS (Bağ, Gerilim &amp; Vizyon)</strong><span>%${p.pathos}</span></div>
          <div class="bar-track"><div class="bar-fill" style="width:${p.pathos}%;background:var(--coral)"></div></div>
        </div>
      </div>
    `;

    host.querySelectorAll('[data-pid]').forEach((b) => {
      b.addEventListener('click', () => {
        selectedId = b.dataset.pid;
        render();
      });
    });
  }

  render();
}

function initObjectionsTool() {
  const host = document.getElementById('tab-objections');
  host.innerHTML = OBJECTION_CARDS.map(
    (card, i) => `
      <div class="quiz-q">
        <div style="font-size:0.78rem;color:var(--coral);font-weight:700">İTİRAZ SENARYOSU #${i + 1}</div>
        <h3 style="margin:0.35rem 0">${card.q}</h3>
        <p style="margin:0 0 0.75rem;font-size:0.85rem;color:var(--text-muted)"><strong>Neden sorulur?</strong> ${card.why}</p>
        <button type="button" class="btn btn-secondary" data-reveal="${i}" style="padding:0.42rem 0.8rem;font-size:0.82rem">K-Ç-K-D Örnek Cevabını Göster</button>
        <div id="obj-ans-${i}" class="quiz-explain hidden">${card.answer}</div>
      </div>
    `
  ).join('');

  host.querySelectorAll('[data-reveal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(`obj-ans-${btn.dataset.reveal}`);
      target?.classList.toggle('hidden');
      btn.textContent = target?.classList.contains('hidden') ? 'K-Ç-K-D Örnek Cevabını Göster' : 'Cevabı Gizle';
    });
  });
}

function renderQuiz() {
  const main = document.getElementById('mainContent');
  const answers = {};

  function paint() {
    const answeredCount = Object.keys(answers).length;
    const score = Object.entries(answers).reduce(
      (sum, [qi, oi]) => sum + (QUIZ_QUESTIONS[Number(qi)].ans === oi ? 1 : 0),
      0
    );

    main.innerHTML = `
      <div class="section-head" style="margin-top:0">
        <div>
          <span class="eyebrow">Bilgi ve Refleks Testi</span>
          <h1 style="margin:0.5rem 0 0.25rem">10 Soruluk Sunum &amp; İkna Sınavı</h1>
          <p>Retorik, BLUF, görsel sadeleştirme, kriz yönetimi ve soru-cevap reflekslerinizi ölçün.</p>
        </div>
      </div>

      <div class="score-banner">
        <div>
          <div style="font-size:0.82rem;color:var(--text-muted)">Anlık Sınav Durumu</div>
          <div class="score-num">${score} / ${QUIZ_QUESTIONS.length}</div>
          <span>${answeredCount} / ${QUIZ_QUESTIONS.length} soru yanıtlandı</span>
        </div>
        <button id="resetQuiz" type="button" class="btn btn-secondary">Sınavı Sıfırla</button>
      </div>

      ${QUIZ_QUESTIONS.map((item, qi) => {
        const picked = answers[qi];
        const hasPicked = typeof picked === 'number';
        return `
          <div class="quiz-q">
            <strong>${qi + 1}. ${item.q}</strong>
            <div class="quiz-options">
              ${item.opts
                .map((opt, oi) => {
                  let cls = 'quiz-opt';
                  if (hasPicked) {
                    if (oi === item.ans) cls += ' correct';
                    else if (oi === picked) cls += ' wrong';
                  }
                  return `<button type="button" class="${cls}" data-q="${qi}" data-o="${oi}" ${hasPicked ? 'disabled' : ''}>${opt}</button>`;
                })
                .join('')}
            </div>
            ${hasPicked ? `<div class="quiz-explain"><strong>Açıklama:</strong> ${item.exp}</div>` : ''}
          </div>
        `;
      }).join('')}
    `;

    main.querySelectorAll('.quiz-opt').forEach((btn) => {
      btn.addEventListener('click', () => {
        answers[Number(btn.dataset.q)] = Number(btn.dataset.o);
        paint();
      });
    });

    document.getElementById('resetQuiz')?.addEventListener('click', () => {
      Object.keys(answers).forEach((k) => delete answers[k]);
      paint();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  paint();
}

function setActiveNav(routeKey) {
  document.querySelectorAll('.nav-link').forEach((a) => {
    a.classList.toggle('active', a.dataset.route === routeKey);
  });
}

function handleRoute() {
  if (!curriculum) return;
  const hash = window.location.hash || '#/';
  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('sidebarBackdrop');
  sidebar?.classList.remove('open');
  backdrop?.classList.add('hidden');

  if (hash.startsWith('#/ders/')) {
    const lessonId = hash.replace('#/ders/', '').split('?')[0];
    setActiveNav('ders');
    renderSidebar(lessonId);
    renderLesson(lessonId);
  } else if (hash === '#/araclar') {
    setActiveNav('araclar');
    renderSidebar(null);
    renderTools();
  } else if (hash === '#/sinav') {
    setActiveNav('sinav');
    renderSidebar(null);
    renderQuiz();
  } else {
    setActiveNav('home');
    renderSidebar(null);
    renderHome();
  }
}

async function boot() {
  initTheme();
  setupSearch();

  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('sidebarBackdrop');
  document.getElementById('menuToggle')?.addEventListener('click', () => {
    sidebar?.classList.add('open');
    backdrop?.classList.remove('hidden');
  });
  const closeMenu = () => {
    sidebar?.classList.remove('open');
    backdrop?.classList.add('hidden');
  };
  document.getElementById('sidebarClose')?.addEventListener('click', closeMenu);
  backdrop?.addEventListener('click', closeMenu);

  const res = await fetch('./data/curriculum.json');
  curriculum = await res.json();
  flatLessons = curriculum.modules.flatMap((m) => m.lessons);

  updateProgressUI();
  handleRoute();
  window.addEventListener('hashchange', handleRoute);

  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#/"]');
    if (!link) return;
    const targetHash = link.getAttribute('href');
    if (targetHash && window.location.hash !== targetHash) {
      e.preventDefault();
      window.location.hash = targetHash;
    }
  });
}

boot();
