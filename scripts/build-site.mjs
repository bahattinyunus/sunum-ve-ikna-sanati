import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const WEB = path.join(ROOT, 'web');

const MODULES = [
  {
    id: '01-retorik-ve-ikna',
    number: '01',
    title: 'Retorik ve İkna',
    badge: 'Temel Mimari',
    accent: '#38BDF8',
    summary: 'Aristoteles retoriği, ilk 15 sn kanca arketipleri, bilişsel ikna psikolojisi, ses/duraksama ve ekip sunumu koreografisi.'
  },
  {
    id: '02-sunum-sablonlari',
    number: '02',
    title: 'Sunum Şablonları',
    badge: 'Hazır İskeletler',
    accent: '#F59E0B',
    summary: 'Teknik proje, girişim pitch deck, BLUF yönetici, akademik jüri, B2B satış ve 3 dakikalık hackathon sprint şablonları.'
  },
  {
    id: '03-gorsel-sadelestirme',
    number: '03',
    title: 'Görsel Sadeleştirme',
    badge: '3 Saniye Kuralı',
    accent: '#34D399',
    summary: 'Slayt tasarım ilkeleri, C4/Mermaid mimari sadeleştirme, veri hikâyeciliği ve canlı demo güvenliği.'
  },
  {
    id: '04-soru-cevap-kalkani',
    number: '04',
    title: 'Soru-Cevap Kalkanı',
    badge: 'İtiraz & Kriz',
    accent: '#FB923C',
    summary: '10 zorlu itiraz arketipi, K-Ç-K-D formülü, Kırmızı Takım hazırlığı, Yedek Slayt ve sahne kriz yönetimi.'
  },
  {
    id: '05-prova-ve-sahne-kontrolu',
    number: '05',
    title: 'Prova ve Sahne Kontrolü',
    badge: 'Operasyon & Rubrik',
    accent: '#A78BFA',
    summary: '100 puanlık rubrik, 7 gün–5 dk geri sayım protokolü, çevrimiçi kamera/ses kurulumu ve YZ destekli hazırlık.'
  },
  {
    id: '06-uygulamali-ornekler',
    number: '06',
    title: 'Uygulamalı Örnekler',
    badge: 'Vaka İncelemeleri',
    accent: '#F472B6',
    summary: 'Önce/Sonra sunum dönüşümleri, C-Level BLUF karar notu ve slayta hazır Marp örnek teknik sunum destesi.'
  },
  {
    id: '07-ikna-kutuphanesi-ve-sozluk',
    number: '07',
    title: 'İkna Kütüphanesi ve Sözlük',
    badge: 'Dil & Etik',
    accent: '#2DD4BF',
    summary: 'Üçlü kural, antitez, anafora, karar önyargıları, etik ikna sınırı ve A–Z sunum terimleri sözlüğü.'
  },
  {
    id: '08-arac-seti-ve-alistirmalar',
    number: '08',
    title: 'Araç Seti ve Alıştırmalar',
    badge: 'Pratik Atölye',
    accent: '#FBBF24',
    summary: '7 günlük sunum sprinti, sahne korkusu ve adrenalin protokolü, 35+ hazır Türkçe geçiş ve köprü cümlesi.'
  }
];

function escapeHtml(str) {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .replace(/<[^>]+>/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

function resolveLink(href, currentModuleId) {
  const [rawTarget, hash] = href.split('#');
  const target = rawTarget.trim();

  if (!target) {
    return { href: `#${hash || ''}`, external: false };
  }
  if (/^(https?:\/\/|mailto:)/i.test(target)) {
    return { href, external: true };
  }

  const baseDir = currentModuleId ? path.posix.join('/', currentModuleId) : '/';
  const normalized = path.posix.normalize(path.posix.join(baseDir, target)).replace(/^\/+/, '');

  if (normalized === 'README.md' || normalized === '') {
    return { href: '#/', external: false };
  }
  if (normalized === 'LICENSE' || normalized === 'CONTRIBUTING.md') {
    return {
      href: `https://github.com/bahattinyunus/sunum-ve-ikna-sanati/blob/main/${normalized}`,
      external: true
    };
  }
  if (normalized.endsWith('.md')) {
    const clean = normalized.slice(0, -3);
    const parts = clean.split('/');
    if (parts.length === 2) {
      const lessonSlug = parts[1] === 'README' ? 'giris' : parts[1];
      return { href: `#/ders/${parts[0]}/${lessonSlug}`, external: false };
    }
  }
  return { href: `./${normalized}`, external: false };
}

function resolveImageSrc(src, currentModuleId) {
  const baseDir = currentModuleId ? path.posix.join('/', currentModuleId) : '/';
  const normalized = path.posix.normalize(path.posix.join(baseDir, src.trim())).replace(/^\/+/, '');
  return `./${normalized}`;
}

function formatInline(text, currentModuleId) {
  const codeTokens = [];
  let out = text.replace(/`([^`]+)`/g, (_, code) => {
    const idx = codeTokens.length;
    codeTokens.push(`<code>${escapeHtml(code)}</code>`);
    return `@@CODE_${idx}@@`;
  });

  // Simple inline LaTeX like $7 \pm 2$
  out = out.replace(/\$([^$]+)\$/g, (_, math) => {
    const clean = math.replace(/\\pm/g, '±').replace(/\\times/g, '×');
    return `<span class="math-inline">${escapeHtml(clean)}</span>`;
  });

  // Images
  out = out.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_, alt, src) => {
    const resolved = resolveImageSrc(src, currentModuleId);
    return `<img src="${escapeHtml(resolved)}" alt="${escapeHtml(alt)}" loading="lazy" />`;
  });

  // Links
  out = out.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) => {
    const { href: resolvedHref, external } = resolveLink(href, currentModuleId);
    const attrs = external ? ' target="_blank" rel="noopener noreferrer"' : '';
    return `<a href="${escapeHtml(resolvedHref)}"${attrs}>${label}</a>`;
  });

  // Escape any remaining angle brackets except tags we just created? Better:
  // Bold & italic
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/\*([^*]+)\*/g, '<em>$1</em>');

  out = out.replace(/@@CODE_(\d+)@@/g, (_, idx) => codeTokens[Number(idx)]);
  return out;
}

function parseTable(lines, startIndex, currentModuleId) {
  const headerCells = lines[startIndex]
    .trim()
    .replace(/^\||\|$/g, '')
    .split('|')
    .map((c) => c.trim());
  const alignCells = lines[startIndex + 1]
    .trim()
    .replace(/^\||\|$/g, '')
    .split('|')
    .map((c) => {
      const t = c.trim();
      if (t.startsWith(':') && t.endsWith(':')) return 'center';
      if (t.endsWith(':')) return 'right';
      return 'left';
    });

  let html = '<div class="table-wrap"><table><thead><tr>';
  headerCells.forEach((cell, i) => {
    html += `<th style="text-align:${alignCells[i] || 'left'}">${formatInline(cell, currentModuleId)}</th>`;
  });
  html += '</tr></thead><tbody>';

  let idx = startIndex + 2;
  while (idx < lines.length && /^\s*\|/.test(lines[idx])) {
    const rowCells = lines[idx]
      .trim()
      .replace(/^\||\|$/g, '')
      .split('|')
      .map((c) => c.trim());
    html += '<tr>';
    headerCells.forEach((_, i) => {
      html += `<td style="text-align:${alignCells[i] || 'left'}">${formatInline(rowCells[i] ?? '', currentModuleId)}</td>`;
    });
    html += '</tr>';
    idx++;
  }
  html += '</tbody></table></div>';
  return { html, nextIndex: idx };
}

function markdownToHtml(md, currentModuleId) {
  // Strip YAML frontmatter if present (e.g. Marp sample deck)
  let source = md.replace(/\r\n/g, '\n');
  let frontmatterHtml = '';
  if (source.startsWith('---\n')) {
    const endFm = source.indexOf('\n---\n', 4);
    if (endFm !== -1) {
      const fmBody = source.slice(4, endFm).trim();
      frontmatterHtml = `<div class="callout-meta"><strong>Sunum Yapılandırması (Marp Frontmatter)</strong><pre><code>${escapeHtml(fmBody)}</code></pre></div>`;
      source = source.slice(endFm + 5);
    }
  }

  // Convert HTML speaker note comments into visible speaker-note blocks for educational value
  source = source.replace(/<!--\s*\n?([\s\S]*?)\n?-->/g, (_, comment) => {
    const trimmed = comment.trim();
    if (!trimmed) return '';
    return `\n> **Konuşmacı Notu:** ${trimmed.replace(/\n+/g, ' ')}\n`;
  });

  const lines = source.split('\n');
  const out = [];
  if (frontmatterHtml) out.push(frontmatterHtml);

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];

    // Fenced code block
    const fenceMatch = line.match(/^```([\w-]*)\s*$/);
    if (fenceMatch) {
      const lang = fenceMatch[1] || 'text';
      const codeLines = [];
      i++;
      while (i < lines.length && !/^```\s*$/.test(lines[i])) {
        codeLines.push(lines[i]);
        i++;
      }
      i++; // skip closing fence
      const rawCode = codeLines.join('\n');
      if (lang === 'mermaid') {
        out.push(`<div class="mermaid-box"><div class="mermaid">${escapeHtml(rawCode)}</div></div>`);
      } else {
        out.push(
          `<div class="code-wrap"><div class="code-head"><span>${escapeHtml(lang)}</span><button type="button" class="copy-btn" data-copy>Kopyala</button></div><pre><code class="language-${escapeHtml(lang)}">${escapeHtml(rawCode)}</code></pre></div>`
        );
      }
      continue;
    }

    // Blank line
    if (/^\s*$/.test(line)) {
      i++;
      continue;
    }

    // Horizontal rule
    if (/^---+\s*$/.test(line)) {
      out.push('<hr />');
      i++;
      continue;
    }

    // Heading
    const headingMatch = line.match(/^(#{1,6})\s+(.*)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const rawText = headingMatch[2].trim();
      const id = slugify(rawText);
      out.push(`<h${level} id="${id}">${formatInline(rawText, currentModuleId)}</h${level}>`);
      i++;
      continue;
    }

    // Table
    if (
      /^\s*\|/.test(line) &&
      i + 1 < lines.length &&
      /^\s*\|[\s:|-]+\|\s*$/.test(lines[i + 1])
    ) {
      const { html, nextIndex } = parseTable(lines, i, currentModuleId);
      out.push(html);
      i = nextIndex;
      continue;
    }

    // Blockquote
    if (/^>\s?/.test(line)) {
      const quoteLines = [];
      while (i < lines.length && (/^>\s?/.test(lines[i]) || (quoteLines.length > 0 && /^\s*$/.test(lines[i]) && i + 1 < lines.length && /^>\s?/.test(lines[i + 1])))) {
        quoteLines.push(lines[i].replace(/^>\s?/, ''));
        i++;
      }
      const inner = quoteLines
        .filter((l) => l.trim() !== '')
        .map((l) => `<p>${formatInline(l, currentModuleId)}</p>`)
        .join('');
      out.push(`<blockquote>${inner}</blockquote>`);
      continue;
    }

    // Unordered list (including task lists)
    if (/^\s*[-*]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
        let itemText = lines[i].replace(/^\s*[-*]\s+/, '');
        let cls = '';
        if (/^\[ \]\s+/.test(itemText)) {
          cls = ' class="task-item"';
          itemText = `<input type="checkbox" class="lesson-check" /> <span>${formatInline(itemText.slice(4), currentModuleId)}</span>`;
        } else if (/^\[x\]\s+/i.test(itemText)) {
          cls = ' class="task-item"';
          itemText = `<input type="checkbox" class="lesson-check" checked /> <span>${formatInline(itemText.slice(4), currentModuleId)}</span>`;
        } else {
          itemText = formatInline(itemText, currentModuleId);
        }
        items.push(`<li${cls}>${itemText}</li>`);
        i++;
      }
      out.push(`<ul>${items.join('')}</ul>`);
      continue;
    }

    // Ordered list
    if (/^\s*\d+\.\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        const itemText = lines[i].replace(/^\s*\d+\.\s+/, '');
        items.push(`<li>${formatInline(itemText, currentModuleId)}</li>`);
        i++;
      }
      out.push(`<ol>${items.join('')}</ol>`);
      continue;
    }

    // Paragraph
    const paraLines = [];
    while (
      i < lines.length &&
      !/^\s*$/.test(lines[i]) &&
      !/^(#{1,6}\s|```|---+\s*$|>\s?|\s*[-*]\s+|\s*\d+\.\s+|\s*\|)/.test(lines[i])
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }
    const paraText = paraLines.join(' ');
    out.push(`<p>${formatInline(paraText, currentModuleId)}</p>`);
  }

  return out.join('\n');
}

function extractTitle(md, fallback) {
  const match = md.match(/^#\s+(.+)$/m);
  return match ? match[1].trim() : fallback;
}

function stripTags(html) {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function build() {
  fs.rmSync(DIST, { recursive: true, force: true });
  fs.mkdirSync(path.join(DIST, 'data'), { recursive: true });

  const curriculum = {
    generatedAt: new Date().toISOString(),
    totalLessons: 0,
    totalMinutes: 0,
    modules: []
  };

  for (const modMeta of MODULES) {
    const modDir = path.join(ROOT, modMeta.id);
    if (!fs.existsSync(modDir)) continue;

    const files = fs
      .readdirSync(modDir)
      .filter((f) => f.endsWith('.md'))
      .sort((a, b) => {
        if (a === 'README.md') return -1;
        if (b === 'README.md') return 1;
        return a.localeCompare(b, 'tr');
      });

    const lessons = [];
    for (const file of files) {
      const raw = fs.readFileSync(path.join(modDir, file), 'utf8');
      const slug = file === 'README.md' ? 'giris' : file.replace(/\.md$/, '');
      const title = extractTitle(raw, slug);
      const html = markdownToHtml(raw, modMeta.id);
      const plain = stripTags(html);
      const words = plain.split(/\s+/).filter(Boolean).length;
      const readMinutes = Math.max(1, Math.round(words / 170));

      lessons.push({
        id: `${modMeta.id}/${slug}`,
        moduleId: modMeta.id,
        slug,
        fileName: file,
        isIntro: file === 'README.md',
        title,
        readMinutes,
        words,
        excerpt: plain.slice(0, 180) + (plain.length > 180 ? '…' : ''),
        searchText: `${title} ${plain}`.toLowerCase(),
        html
      });

      curriculum.totalLessons++;
      curriculum.totalMinutes += readMinutes;
    }

    curriculum.modules.push({
      ...modMeta,
      lessonCount: lessons.length,
      totalMinutes: lessons.reduce((acc, l) => acc + l.readMinutes, 0),
      lessons
    });
  }

  fs.writeFileSync(
    path.join(DIST, 'data', 'curriculum.json'),
    JSON.stringify(curriculum),
    'utf8'
  );

  // Copy assets & web files
  copyDir(path.join(ROOT, 'assets'), path.join(DIST, 'assets'));
  copyDir(WEB, DIST);

  console.log(
    `Build complete: ${curriculum.modules.length} modules, ${curriculum.totalLessons} lessons (${curriculum.totalMinutes} min total) -> dist/`
  );
}

build();
