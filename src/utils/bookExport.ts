import JSZip from 'jszip';
import { jsPDF } from 'jspdf';
import { toJpeg } from 'html-to-image';
import { BOOK_FUSED_CHAPTERS } from '../data/bookFusedChapters';
import {
  BASE_BUILDING_IMAGE,
  ROBOT_VISUAL_ASSETS,
  ZONE_GALLERY_KEYS,
} from '../data/robotAssets';
import { ZONE_COVER_IMAGES, ZONE_PRINT_COVER_IMAGES } from '../components/BookCoverArt';
import { RealSceneLab, ZoneBook } from '../types/curriculum';

export const BACK_COVER_BRIEFS: Record<string, string> = {
  'zone-01-datacapture':
    '聚焦数采实训区核心任务，贯通“本体认知—遥操采集—质检标注—数据集交付”全流程，面向多形态异构本体培养可复现、可追溯的具身智能数据工程实战能力。',
  'zone-02-deployment':
    '聚焦部署实训区工程主线，打通“ROS 2 通信—视觉与导航—仿真预检—端侧策略部署与监控”全链路，培养跨形态机器人软件开发与现场系统交付能力。',
  'zone-03-maintenance':
    '聚焦设备运维区核心技能，系统覆盖“安全准入—结构拆装—零点与手眼标定—健康诊断与故障复原”，筑牢具身智能机器人硬件维护与规范运维能力基座。',
  'zone-04-cityservice':
    '聚焦城市服务与地下综合管廊真实工况，覆盖“狭窄通道巡检—渗水裂缝感知—断电柜体操作—复巡工单闭环”，培养市政巡检与城市应急作业实战能力。',
  'zone-05-power':
    '聚焦变电站与配电室能源电力工况，贯通“自主多点巡视—热成像测温与表计识读—断电柜门协同—告警复核”，培养电力具身智能巡检与安全运维能力。',
  'zone-06-logistics':
    '聚焦仓储物流与分拣配送场景，融合“自主建图导航—视觉位姿识别—双臂动态抓放—多点调度履约”，培养轮式移动操作与智能物流系统集成实战能力。',
  'zone-07-petrochem':
    '聚焦石油石化高危模拟装置区工况，围绕“防爆巡检—红外与气体异常监测—仪表识读与阀门操作—断网安全退守”，强化复杂化工场景可靠巡检能力。',
  'zone-08-specialops':
    '聚焦空间受限与复杂非结构化特种工况，覆盖“越障机动—多传感器侦察—受限空间载荷协同—应急任务编排”，培养高难度特种作业系统集成能力。',
  'zone-09-manufacturing':
    '聚焦智能制造产线真实工位，贯通“拆码垛与上下料—视觉质检—双臂柔顺装配—产线协同对接”，培养面向工业产线的具身机器人工位部署与调试能力。',
  'zone-10-reception':
    '聚焦展厅迎宾与智慧导览场景，融合“多模态语音交互—知识库问答—自然动作编排—人流避障领航”，培养具身智能交互应用与多机展陈编排实战能力。',
};

export const BASE_HIGHLIGHTS = [
  {
    index: '01',
    title: '“三叉戟”协同聚产',
    desc: '具身研究院、AI创训基地与 OPC 社区联动，贯通“育人—留人—服产—聚产”闭环。',
    accent: 'text-[#0030FF]',
    hex: '#0030FF',
  },
  {
    index: '02',
    title: '“岗课赛证”四位一体',
    desc: '6 类工位轮转、安全项一票否决，对接工信部/人社部双国证与央国企联合认证。',
    accent: 'text-[#0030FF]',
    hex: '#0030FF',
  },
  {
    index: '03',
    title: 'L1–L6 虚实融合育人',
    desc: '8 篇 36 章分阶跃迁，基础/精英/定制分级施教，推行“80%仿真 × 20%真机”教学。',
    accent: 'text-[#FF5A00]',
    hex: '#FF5A00',
  },
  {
    index: '04',
    title: '龙头共建 7 大真景',
    desc: '携手央国企与行业龙头共建 7 大类 11 个真实工况子场景，实现场景共建与就业托底。',
    accent: 'text-[#FF5A00]',
    hex: '#FF5A00',
  },
] as const;

export function downloadBlob(content: string, filename: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  downloadBinaryBlob(blob, filename);
}

export function downloadBinaryBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

function escapeHtml(str: string): string {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

const dataUriCache = new Map<string, string>();

/**
 * 将本地静态图片资源转为离线内嵌 Data URI（Word / WPS / PDF 均可 100% 离线直接显示）
 * 自动合成纯白纸底并按指定最大宽度高清输出，内置内存缓存加速十册批量打包。
 */
export async function imageUrlToDataUri(
  url: string,
  maxWidth = 1100,
  quality = 0.92
): Promise<string | null> {
  const cacheKey = `${url}|${maxWidth}|${quality}`;
  const cached = dataUriCache.get(cacheKey);
  if (cached) return cached;

  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const blob = await res.blob();

    const result = await new Promise<string | null>((resolve) => {
      const objectUrl = URL.createObjectURL(blob);
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        try {
          const scale = img.naturalWidth > maxWidth ? maxWidth / img.naturalWidth : 1;
          const w = Math.max(1, Math.round(img.naturalWidth * scale));
          const h = Math.max(1, Math.round(img.naturalHeight * scale));
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            URL.revokeObjectURL(objectUrl);
            resolve(null);
            return;
          }
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);
          const dataUrl = canvas.toDataURL('image/jpeg', quality);
          URL.revokeObjectURL(objectUrl);
          resolve(dataUrl);
        } catch {
          URL.revokeObjectURL(objectUrl);
          const reader = new FileReader();
          reader.onloadend = () => resolve(typeof reader.result === 'string' ? reader.result : null);
          reader.onerror = () => resolve(null);
          reader.readAsDataURL(blob);
        }
      };
      img.onerror = () => {
        URL.revokeObjectURL(objectUrl);
        const reader = new FileReader();
        reader.onloadend = () => resolve(typeof reader.result === 'string' ? reader.result : null);
        reader.onerror = () => resolve(null);
        reader.readAsDataURL(blob);
      };
      img.src = objectUrl;
    });

    if (result) dataUriCache.set(cacheKey, result);
    return result;
  } catch {
    return null;
  }
}

const rawPngBytesCache = new Map<string, Uint8Array>();

function isValidPngSignature(bytes: Uint8Array): boolean {
  return (
    bytes.length > 24 &&
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a
  );
}

/**
 * 拉取并校验 350 DPI 原尺寸无损 PNG 封面原始字节（2549×3583 px，含 350 DPI pHYs 元数据），
 * 逐张校验 PNG 文件头，避免代理返回 HTML 导致压缩包或书稿嵌入损坏。
 */
export async function fetchVerifiedPrintCoverPngBytes(url: string): Promise<Uint8Array> {
  const cached = rawPngBytesCache.get(url);
  if (cached) return cached;

  const res = await fetch(url, { cache: 'no-cache' });
  if (!res.ok) {
    throw new Error(`高清封面读取失败（HTTP ${res.status}）：${url}`);
  }
  const buffer = await res.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  if (!isValidPngSignature(bytes)) {
    throw new Error(`封面文件校验未通过（非有效 PNG 数据）：${url}`);
  }
  rawPngBytesCache.set(url, bytes);
  return bytes;
}

/** 将原始无损 PNG 字节转为标准 Base64 Data URI（保留完整 2549×3583 350DPI 清晰度） */
function pngBytesToDataUri(bytes: Uint8Array): string {
  const chunkSize = 0x8000;
  let binary = '';
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const sub = bytes.subarray(i, Math.min(i + chunkSize, bytes.length));
    binary += String.fromCharCode(...sub);
  }
  return `data:image/png;base64,${btoa(binary)}`;
}

async function fetchLosslessPrintCoverDataUri(url: string): Promise<string | null> {
  const cacheKey = `raw-png-uri|${url}`;
  const cached = dataUriCache.get(cacheKey);
  if (cached) return cached;
  try {
    const bytes = await fetchVerifiedPrintCoverPngBytes(url);
    const uri = pngBytesToDataUri(bytes);
    dataUriCache.set(cacheKey, uri);
    return uri;
  } catch {
    return imageUrlToDataUri(url, 2549, 0.96);
  }
}

/**
 * 封底实景建筑图：直接保留 100% 纯净原图（2688×1512，16:9 黄金建筑比例），
 * 不做任何渐变遮罩或羽化压暗，确保屏幕预览、PDF 与 Word 封底效果完全统一。
 */
async function fetchOriginalBackCoverBuildingImage(url: string): Promise<string | null> {
  return imageUrlToDataUri(url, 1800, 0.94);
}

/** 品牌三色细渐变装饰条（Word 离线内嵌，避免 Word 不支持 CSS linear-gradient） */
function createBrandGradientBarDataUri(): string {
  const cacheKey = 'brand-gradient-bar';
  const cached = dataUriCache.get(cacheKey);
  if (cached) return cached;

  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 48;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 1200, 0);
    grad.addColorStop(0, '#0030FF');
    grad.addColorStop(0.55, '#6832FF');
    grad.addColorStop(1, '#FF5A00');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1200, 48);
  }
  const url = canvas.toDataURL('image/png');
  dataUriCache.set(cacheKey, url);
  return url;
}


function renderHtmlTable(headers: string[], rows: string[][], caption?: string): string {
  return `
    ${caption ? `<p class="tbl-cap">${escapeHtml(caption)}</p>` : ''}
    <table class="data-tbl">
      <thead>
        <tr>${headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr>
      </thead>
      <tbody>
        ${rows
          .map(
            (row) =>
              `<tr>${row
                .map((cell, idx) => `<td class="${idx === 0 ? 'col-key' : ''}">${escapeHtml(cell)}</td>`)
                .join('')}</tr>`
          )
          .join('')}
      </tbody>
    </table>
  `;
}

function renderWordLabSection(lab: RealSceneLab, tagLabel: string): string {
  return `
    <p class="kicker-orange">${escapeHtml(tagLabel)} · ${escapeHtml(lab.id)}（${escapeHtml(lab.duration)}）</p>
    <h2 class="sec-h2">${escapeHtml(lab.title)}</h2>
    <div class="info-box">
      <p><strong>实验目标：</strong>${escapeHtml(lab.objective)}</p>
      <p><strong>实训载体与工位：</strong>${escapeHtml(lab.hardware)}</p>
      <p><strong>软件与工具栈：</strong>${escapeHtml(lab.software)}</p>
    </div>
    <div class="warn-box">
      <p><strong>【上机前安全核验】</strong></p>
      <ul>${lab.safetyChecks.map((c) => `<li>${escapeHtml(c)}</li>`).join('')}</ul>
    </div>
    <h3 class="sec-h3">标准操作步骤</h3>
    <ol class="step-ol">
      ${lab.steps
        .map(
          (s) =>
            `<li><strong>${escapeHtml(s.step)}：</strong>${escapeHtml(s.detail)}${
              s.command ? `<pre class="code-box">${escapeHtml(s.command)}</pre>` : ''
            }</li>`
        )
        .join('')}
    </ol>
    <table class="two-col-tbl">
      <tr>
        <td width="50%" valign="top">
          <p class="box-title">提交成果物</p>
          <ul>${lab.deliverables.map((d) => `<li>${escapeHtml(d)}</li>`).join('')}</ul>
        </td>
        <td width="50%" valign="top">
          <p class="box-title blue">验收达标判据</p>
          <ul>${lab.acceptanceCriteria.map((a) => `<li>${escapeHtml(a)}</li>`).join('')}</ul>
        </td>
      </tr>
    </table>
  `;
}

/**
 * 生成印制级 20 页 B5（185×260mm）骑马钉标准 Word 书稿 HTML（.doc）
 * 1:1 复刻电子样书三节版式（满版 350DPI 封面 + 含页眉页脚内页 P.02–P.19 + 满版封底 P.20），
 * 可直接发往打印社制版打样，或在 Word / WPS 中精修。
 */
export async function buildBookWordHtml(
  book: ZoneBook,
  options?: { losslessCover?: boolean }
): Promise<string> {
  const fused = BOOK_FUSED_CHAPTERS[book.id];
  const printCoverUrl =
    ZONE_PRINT_COVER_IMAGES[book.id] ??
    ZONE_COVER_IMAGES[book.id] ??
    ZONE_COVER_IMAGES['zone-01-datacapture'];
  const galleryItems = (ZONE_GALLERY_KEYS[book.id] ?? [])
    .slice(0, 4)
    .map((item) => {
      const asset = ROBOT_VISUAL_ASSETS[item.assetKey];
      return asset ? { ...asset, functionalRole: item.functionalRole } : null;
    })
    .filter((v): v is NonNullable<typeof v> => v !== null);

  const useLosslessCover = options?.losslessCover ?? true;
  const [coverDataUri, buildingDataUri, ...robotDataUris] = await Promise.all([
    useLosslessCover
      ? fetchLosslessPrintCoverDataUri(printCoverUrl)
      : imageUrlToDataUri(printCoverUrl, 2549, 0.96),
    fetchOriginalBackCoverBuildingImage(BASE_BUILDING_IMAGE),
    ...galleryItems.map((g) => imageUrlToDataUri(g.imageUrl, 1100, 0.93)),
  ]);
  const brandBarUri = createBrandGradientBarDataUri();

  const lab1 = book.practicalSample.labs[0];
  const lab2 = book.practicalSample.labs[1] ?? book.practicalSample.labs[0];
  const backBrief = BACK_COVER_BRIEFS[book.id] ?? book.summary;
  const pageBreak = `<br clear="all" style="page-break-before:always;mso-break-type:page-break;" />`;
  const runningHeaderHtml = `${escapeHtml(book.seriesVolume)} ｜ ${escapeHtml(book.bookTitle)}`;

  const innerPageHeader = (pageNo: string, sectionLabel: string) => `
    <table class="run-hdr" width="100%">
      <tr>
        <td align="left" class="hdr-left">${runningHeaderHtml}</td>
        <td align="right" class="hdr-right">${escapeHtml(sectionLabel)} &nbsp;·&nbsp; ${escapeHtml(pageNo)}</td>
      </tr>
    </table>
  `;

  const innerPageFooter = (pageNo: string) => `
    <table class="run-ftr" width="100%">
      <tr>
        <td align="left" class="ftr-left">雄安人工智能实训基地 · 具身智能机器人实训系列教材</td>
        <td align="right" class="ftr-right">${escapeHtml(pageNo)}</td>
      </tr>
    </table>
  `;

  // Build 2x2 robot photo grid for P.07
  const robotGridRows = [0, 2]
    .map((startIdx) => {
      const pair = [0, 1].map((offset) => {
        const idx = startIdx + offset;
        const robot = galleryItems[idx];
        const uri = robotDataUris[idx];
        if (!robot) return '<td width="50%"></td>';
        return `
          <td width="50%" valign="top" class="robot-card-td">
            <div class="robot-card">
              <div class="robot-img-wrap">
                ${
                  uri
                    ? `<img src="${uri}" width="215" style="max-width:215px;max-height:135px;object-fit:contain;" alt="${escapeHtml(robot.brand + ' ' + robot.model)}" />`
                    : `<p style="color:#64748b;">[${escapeHtml(robot.brand + ' ' + robot.model)}]</p>`
                }
              </div>
              <p class="robot-name"><strong>${escapeHtml(robot.brand)} ${escapeHtml(robot.model)}</strong> <span class="morph-tag">${escapeHtml(robot.morphology)}</span></p>
              <p class="robot-role">${escapeHtml(robot.functionalRole)}</p>
            </div>
          </td>
        `;
      });
      return `<tr>${pair.join('')}</tr>`;
    })
    .join('');

  // Build structure table rows for P.03
  const structureRowsHtml = fused
    ? fused.frontMatter.parts
        .map(
          (part) => `
          <tr class="part-row"><td colspan="2"><strong>${escapeHtml(part.partLabel)} &nbsp; ${escapeHtml(part.partTitle)}</strong></td></tr>
          ${part.chapters
            .map(
              (c) =>
                `<tr><td width="34%" class="col-key">${escapeHtml(c.num)} &nbsp; ${escapeHtml(c.title)}</td><td>${escapeHtml(c.summary)}</td></tr>`
            )
            .join('')}
        `
        )
        .join('')
    : '';

  const html = `<html xmlns:o="urn:schemas-microsoft-com:office:office"
xmlns:w="urn:schemas-microsoft-com:office:word"
xmlns="http://www.w3.org/TR/REC-html40" lang="zh-CN">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(book.bookTitle)}（B5 骑马钉印刷版）</title>
  <!--[if gte mso 9]>
  <xml>
    <w:WordDocument>
      <w:View>Print</w:View>
      <w:Zoom>100</w:Zoom>
      <w:DoNotOptimizeForBrowser/>
    </w:WordDocument>
  </xml>
  <![endif]-->
  <style>
    @page SectionCover {
      size: 185mm 260mm;
      margin: 0mm 0mm 0mm 0mm;
    }
    @page SectionBody {
      size: 185mm 260mm;
      margin: 11mm 11.5mm 11mm 13mm;
    }
    @page SectionBack {
      size: 185mm 260mm;
      margin: 0mm 0mm 0mm 0mm;
    }
    div.SectionCover { page: SectionCover; }
    div.SectionBody { page: SectionBody; }
    div.SectionBack { page: SectionBack; }
    body {
      margin: 0;
      padding: 0;
      font-family: "Microsoft YaHei", "Noto Sans SC", "PingFang SC", SimHei, sans-serif;
      color: #1E243B;
      font-size: 8.6pt;
      line-height: 1.45;
      background: #FFFFFF;
    }
    p { margin: 2pt 0 3pt 0; text-align: justify; }
    ul, ol { margin: 2pt 0 3.5pt 0; padding-left: 14pt; }
    li { margin-bottom: 1.5pt; }
    .run-hdr { border-bottom: 0.75pt solid #CBD5E1; margin-bottom: 5pt; padding-bottom: 2.5pt; }
    .hdr-left { font-size: 7.3pt; color: #64748B; text-align: left; }
    .hdr-right { font-size: 7.3pt; color: #0030FF; font-weight: bold; text-align: right; }
    .run-ftr { border-top: 0.5pt solid #E2E8F0; margin-top: 5.5pt; padding-top: 2pt; }
    .ftr-left { font-size: 6.9pt; color: #94A3B8; text-align: left; }
    .ftr-right { font-size: 7.1pt; color: #64748B; font-weight: bold; text-align: right; }
    .kicker { font-size: 7.4pt; font-weight: bold; color: #0030FF; letter-spacing: 0.8pt; text-transform: uppercase; margin: 0 0 1.5pt 0; }
    .kicker-orange { font-size: 7.4pt; font-weight: bold; color: #FF5A00; letter-spacing: 0.6pt; margin: 0 0 1.5pt 0; }
    .book-h1 { font-family: "Noto Serif SC", "Songti SC", "STSong", SimSun, "Microsoft YaHei", serif; font-size: 16.5pt; color: #251B63; margin: 2pt 0 2pt 0; font-weight: bold; }
    .sec-h2 { font-family: "Noto Serif SC", "Songti SC", "STSong", SimSun, "Microsoft YaHei", serif; font-size: 12.6pt; color: #251B63; border-bottom: 1.2pt solid #0030FF; padding-bottom: 2pt; margin: 1.5pt 0 4.5pt 0; font-weight: bold; }
    .sec-h3 { font-size: 9.6pt; color: #251B63; margin: 4.5pt 0 2pt 0; font-weight: bold; }
    .sub-en { font-size: 7.9pt; color: #64748B; margin: 0 0 4.5pt 0; }
    .info-box { background: #F8FAFF; border: 0.75pt solid #CBD5E1; padding: 4.2pt 7pt; margin: 3pt 0; page-break-inside: avoid; }
    .lead-box { background: #F8FAFF; border-left: 3pt solid #0030FF; padding: 4.2pt 7pt; margin: 3pt 0; page-break-inside: avoid; }
    .warn-box { background: #FFF7ED; border-left: 3pt solid #FF5A00; padding: 4.2pt 7pt; margin: 3pt 0; page-break-inside: avoid; }
    .notice-box { background: #EEF2FF; border-left: 3pt solid #0030FF; padding: 3.8pt 7pt; margin: 3pt 0; font-size: 8.1pt; page-break-inside: avoid; }
    .code-box { background: #0F172A; color: #E2E8F0; border: 0.75pt solid #1E293B; padding: 4.5pt 7pt; font-family: Consolas, "Courier New", monospace; font-size: 7.3pt; line-height: 1.38; white-space: pre-wrap; margin: 3pt 0; page-break-inside: avoid; }
    .tbl-cap { font-size: 8pt; font-weight: bold; color: #251B63; text-align: center; margin: 3.5pt 0 2pt 0; }
    table.data-tbl { width: 100%; border-collapse: collapse; margin: 2pt 0 4pt 0; font-size: 7.7pt; page-break-inside: avoid; }
    table.data-tbl th { background: #251B63; color: #FFFFFF; padding: 2.8pt 4.5pt; text-align: left; border: 0.6pt solid #251B63; font-weight: bold; }
    table.data-tbl td { border: 0.6pt solid #CBD5E1; padding: 2.2pt 4.5pt; vertical-align: top; line-height: 1.35; }
    table.data-tbl tr.part-row td { background: #EEF2FF; color: #251B63; font-weight: bold; }
    table.dense-tbl { width: 100%; border-collapse: collapse; margin: 2pt 0 3.5pt 0; font-size: 7pt; }
    table.dense-tbl th { background: #251B63; color: #FFFFFF; padding: 2pt 4pt; text-align: left; border: 0.6pt solid #251B63; font-weight: bold; }
    table.dense-tbl td { border: 0.5pt solid #CBD5E1; padding: 1.45pt 4pt; vertical-align: top; line-height: 1.25; }
    table.dense-tbl tr.part-row td { background: #EEF2FF; color: #251B63; font-weight: bold; padding: 1.65pt 4pt; }
    .col-key { font-weight: bold; color: #251B63; }
    table.meta-tbl { width: 100%; border-collapse: collapse; margin: 3.5pt 0; font-size: 8.3pt; }
    table.meta-tbl td { border-bottom: 0.6pt solid #E2E8F0; padding: 2.8pt 3pt; vertical-align: top; }
    table.toc-tbl { width: 100%; border-collapse: collapse; font-size: 8.2pt; margin-top: 2pt; }
    table.toc-tbl td { padding: 1.85pt 2pt; border-bottom: 0.4pt dotted #CBD5E1; }
    table.toc-tbl .toc-pg { text-align: right; color: #0030FF; font-weight: bold; width: 38pt; }
    table.robot-grid { width: 100%; border-collapse: separate; border-spacing: 5pt; page-break-inside: avoid; }
    .robot-card-td { border: 0.75pt solid #CBD5E1; background: #FFFFFF; padding: 4.5pt; }
    .robot-img-wrap { text-align: center; height: 128px; vertical-align: middle; background: #FFFFFF; }
    .robot-name { font-size: 8.7pt; color: #251B63; margin: 2.5pt 0 1.5pt 0; }
    .morph-tag { display: inline-block; white-space: nowrap; font-size: 7.1pt; color: #0030FF; background: #EEF2FF; padding: 1pt 5pt; }
    .robot-role { font-size: 7.7pt; color: #475569; margin: 0; line-height: 1.36; }
    table.two-col-tbl { width: 100%; border-collapse: separate; border-spacing: 4pt; margin-top: 2.5pt; page-break-inside: avoid; }
    table.two-col-tbl td { border: 0.75pt solid #CBD5E1; padding: 4.2pt 6pt; font-size: 7.9pt; line-height: 1.38; }
    .box-title { font-weight: bold; color: #251B63; margin: 0 0 1.8pt 0; }
    .box-title.blue { color: #0030FF; }
    .step-ol li { margin-bottom: 1.6pt; font-size: 8.2pt; line-height: 1.4; }
    .exp { color: #0030FF; font-size: 7.8pt; }
    .flow-tbl { width: 100%; border-collapse: separate; border-spacing: 2pt 0; margin: 4pt 0; page-break-inside: avoid; }
    .flow-tbl td.flow-node { border: 0.85pt solid #0030FF; background: #F8FAFF; padding: 4pt 3.5pt; text-align: center; font-size: 7.7pt; font-weight: bold; color: #251B63; }
    .flow-tbl td.flow-arrow { border: 0; background: transparent; padding: 0 1pt; text-align: center; font-size: 9pt; font-weight: bold; color: #0030FF; width: 10pt; vertical-align: middle; }
    .back-pillar { border: 0.75pt solid #CBD5E1; background: #FFFFFF; padding: 5pt 6.5pt; }
  </style>
</head>
<body>

  <!-- ==================== P.01 封面（满版 B5 185×260mm） ==================== -->
  <div class="SectionCover" style="width:185mm;height:260mm;margin:0;padding:0;text-align:center;">
    ${
      coverDataUri
        ? `<img src="${coverDataUri}" width="699" height="982" style="width:185mm;height:260mm;display:block;border:0;" alt="${escapeHtml(book.bookTitle)} 封面" />`
        : `<div style="padding:36mm 18mm;text-align:left;"><p class="kicker">${escapeHtml(book.seriesVolume)}</p><h1 class="book-h1">${escapeHtml(book.bookTitle)}</h1><p>${escapeHtml(book.englishSubtitle)}</p></div>`
    }
  </div>

  <br clear="all" style="page-break-before:always;mso-break-type:section-break;" />

  <!-- ==================== P.02 – P.19 正文内页（B5 185×260mm 标准页边距） ==================== -->
  <div class="SectionBody">

    <!-- P.02 扉页与本册概览 -->
    ${innerPageHeader('P.02', '扉页与本册概览')}
    <p class="kicker">${escapeHtml(book.seriesVolume)}</p>
    <h1 class="book-h1">${escapeHtml(book.bookTitle)}</h1>
    <p class="sub-en">${escapeHtml(book.englishSubtitle)}</p>
    <table class="meta-tbl">
      <tr><td width="24%" class="col-key">对应分区</td><td>${escapeHtml(fused?.frontMatter.zoneLabel ?? book.zoneName)}</td></tr>
      <tr><td class="col-key">适用对象</td><td>${escapeHtml(fused?.frontMatter.targetAudience ?? book.targetClasses.join('、'))}</td></tr>
      <tr><td class="col-key">对应代表硬件</td><td>${escapeHtml(fused?.frontMatter.hardwareList ?? '')}</td></tr>
      <tr><td class="col-key">核心能力阶梯</td><td><strong style="color:#0030FF;">${escapeHtml(book.capabilityRange)}</strong></td></tr>
      <tr><td class="col-key">对应产业岗位</td><td>${escapeHtml(book.assessmentAndSafety.careerRoles.join(' / '))}</td></tr>
      <tr><td class="col-key">软件环境基线</td><td>${escapeHtml(fused?.frontMatter.envBaseline ?? book.functionalOverview.softwareBaseline.join(' / '))}</td></tr>
    </table>
    <div class="info-box">
      <p class="box-title">本册定位与编撰主线（${escapeHtml(fused?.partCountText ?? '')}）</p>
      <p>${escapeHtml(fused?.frontMatter.overviewParagraph ?? book.summary)}</p>
    </div>
    <h3 class="sec-h3">核心能力目标</h3>
    <ul>
      ${(fused?.frontMatter.abilityGoals ?? book.functionalOverview.teachingGoals)
        .map((g) => `<li>${escapeHtml(g)}</li>`)
        .join('')}
    </ul>
    <div class="lead-box">
      <p><strong>建议学习路径：</strong>${escapeHtml((fused?.frontMatter.learningPath ?? book.functionalOverview.workflowLoop).join('  →  '))}</p>
    </div>
    <table class="two-col-tbl">
      <tr>
        <td width="50%" valign="top">
          <p class="box-title">适配班型与配套章节</p>
          <p><strong>班型：</strong>${escapeHtml(book.targetClasses.join(' · '))}</p>
          <p><strong>覆盖：</strong>${escapeHtml(book.coreChapters)}</p>
        </td>
        <td width="50%" valign="top">
          <p class="box-title blue">使用说明与安全准入</p>
          <p>全书按“区域认知 → 场景引入与流程 → 上电回读 → 真机双实验”编排，上机须严格执行双人监护与安全红线一票否决。</p>
        </td>
      </tr>
    </table>

    ${innerPageFooter('P.02')}
    ${pageBreak}

    <!-- P.03 全书结构总览表（紧凑排布，19 章稳妥容纳于单页） -->
    ${innerPageHeader('P.03', '全书结构总览')}
    <p class="kicker">BOOK STRUCTURE OVERVIEW</p>
    <h2 class="sec-h2">全书篇章结构与主要内容</h2>
    <p class="tbl-cap">表 0-1 本册各篇章与主要内容（${escapeHtml(fused?.partCountText ?? '')}，本册完整呈现区域概述、第 1–2 章成稿样章与实践样章）</p>
    <table class="dense-tbl">
      <thead><tr><th width="34%">篇 / 章</th><th>主要内容</th></tr></thead>
      <tbody>${structureRowsHtml}</tbody>
    </table>

    ${innerPageFooter('P.03')}
    ${pageBreak}

    <!-- P.04 全书目录 -->
    ${innerPageHeader('P.04', '全书目录')}
    <p class="kicker">CONTENTS</p>
    <h2 class="sec-h2">目 录</h2>
    <table class="toc-tbl">
      <tr><td><strong>扉页、本册概览与全书结构总览</strong></td><td class="toc-pg">P.02</td></tr>
      <tr><td><strong>区域概述 · 功能定位、流程图与 2×2 代表载体图谱</strong></td><td class="toc-pg">P.05</td></tr>
      ${
        fused
          ? `
        <tr><td><strong>${escapeHtml(fused.ch1.num)} &nbsp; ${escapeHtml(fused.ch1.title)}（成稿样章）</strong></td><td class="toc-pg">P.08</td></tr>
        <tr><td style="padding-left:14pt;">${escapeHtml(fused.ch1.sec11Title)} ／ ${escapeHtml(fused.ch1.sec12Title)}</td><td class="toc-pg">P.08</td></tr>
        <tr><td style="padding-left:14pt;">${escapeHtml(fused.ch1.sec13Title)}</td><td class="toc-pg">P.09</td></tr>
        <tr><td style="padding-left:14pt;">${escapeHtml(fused.ch1.sec14Title)} ／ ${escapeHtml(fused.ch1.sec15Title)}</td><td class="toc-pg">P.10</td></tr>
        <tr><td style="padding-left:14pt;">${escapeHtml(fused.ch1.sec16Title)}（环境、步骤、代码与常见排错）</td><td class="toc-pg">P.11</td></tr>
        <tr><td style="padding-left:14pt;">1.7 检查点与评价 ／ 1.8 本章小结 ／ 1.9 练习与思考</td><td class="toc-pg">P.13</td></tr>
        <tr><td><strong>${escapeHtml(fused.ch2.num)} &nbsp; ${escapeHtml(fused.ch2.title)}（成稿样章）</strong></td><td class="toc-pg">P.14</td></tr>
        <tr><td style="padding-left:14pt;">2.1 设备构成与任务分工 ／ 2.2 典型应用场景与任务链</td><td class="toc-pg">P.14</td></tr>
        <tr><td style="padding-left:14pt;">2.3 上电、连接与状态读取（七步规程与状态检查判据）</td><td class="toc-pg">P.15</td></tr>
        <tr><td style="padding-left:14pt;">2.4 检查点与常见问题 ／ 2.5 本章小结 ／ 2.6 练习与思考</td><td class="toc-pg">P.16</td></tr>
      `
          : ''
      }
      <tr><td><strong>实践样章 · 真实场景综合实训（一）：${escapeHtml(lab1.title)}</strong></td><td class="toc-pg">P.17</td></tr>
      <tr><td><strong>实践样章 · 真实场景综合实训（二）：${escapeHtml(lab2.title)}</strong></td><td class="toc-pg">P.18</td></tr>
      <tr><td><strong>区域安全操作红线、过程化考核权重与岗位映射</strong></td><td class="toc-pg">P.19</td></tr>
      <tr><td><strong>封底 · 雄安人工智能实训基地四大核心特色</strong></td><td class="toc-pg">P.20</td></tr>
    </table>
    <h3 class="sec-h3">全书配套课程体系映射章节</h3>
    <table class="data-tbl">
      <thead><tr><th width="16%">章节</th><th width="42%">章标题与核心知识节</th><th>配套实训任务</th></tr></thead>
      <tbody>
        ${book.toc
          .map(
            (ch) =>
              `<tr><td class="col-key">${escapeHtml(ch.chapterNum)}</td><td><strong>${escapeHtml(ch.title)}</strong><br/>${escapeHtml(ch.sections.join('；'))}</td><td>${escapeHtml(ch.labs.join('；') || '—')}</td></tr>`
          )
          .join('')}
      </tbody>
    </table>

    ${innerPageFooter('P.04')}
    ${pageBreak}

    <!-- P.05 区域概述 · 功能定位与培养目标 -->
    ${innerPageHeader('P.05', '区域概述 · 功能定位')}
    <p class="kicker">ZONE OVERVIEW · 01</p>
    <h2 class="sec-h2">区域功能定位与培养目标</h2>
    <h3 class="sec-h3">区域核心功能定位</h3>
    <p>${escapeHtml(book.functionalOverview.positioning)}</p>
    <div class="info-box">
      <p class="box-title">核心能力培养目标</p>
      <ol>${book.functionalOverview.teachingGoals.map((g) => `<li>${escapeHtml(g)}</li>`).join('')}</ol>
    </div>
    <h3 class="sec-h3">典型真实实训场景（6 项核心工况）</h3>
    <table class="two-col-tbl">
      ${[0, 2, 4]
        .map((rowStart) => {
          const left = book.functionalOverview.realWorldScenarios[rowStart];
          const right = book.functionalOverview.realWorldScenarios[rowStart + 1];
          return `<tr>
            <td width="50%" valign="top">${left ? `<strong style="color:#FF5A00;">0${rowStart + 1}</strong>&nbsp; ${escapeHtml(left)}` : ''}</td>
            <td width="50%" valign="top">${right ? `<strong style="color:#FF5A00;">0${rowStart + 2}</strong>&nbsp; ${escapeHtml(right)}` : ''}</td>
          </tr>`;
        })
        .join('')}
    </table>

    ${innerPageFooter('P.05')}
    ${pageBreak}

    <!-- P.06 区域概述 · 全链路功能流程图与软件底座 -->
    ${innerPageHeader('P.06', '区域概述 · 功能流程与底座')}
    <p class="kicker">FUNCTIONAL WORKFLOW · 02</p>
    <h2 class="sec-h2">区域全链路功能闭环与软件底座</h2>
    <p>本区域采用“环境认知与安全准入 → 多传感与系统集成 → 仿真验证与真机闭环 → 过程化验收交付”标准实训工程流，不绑定固定设备台数，聚焦标准化功能与接口。</p>
    <table class="flow-tbl">
      <tr>
        ${book.functionalOverview.workflowLoop
          .map(
            (step, i) =>
              `<td class="flow-node"><span style="color:#0030FF;">0${i + 1}</span><br/>${escapeHtml(step)}</td>`
          )
          .join('<td class="flow-arrow">→</td>')}
      </tr>
    </table>
    <div class="lead-box">
      <p><strong>端到端业务与实训闭环：</strong>${escapeHtml(book.functionalOverview.workflowLoop.join('  →  '))}</p>
    </div>
    <h3 class="sec-h3">软件平台与工程工具基线</h3>
    <ul>
      ${book.functionalOverview.softwareBaseline.map((sw) => `<li>${escapeHtml(sw)}</li>`).join('')}
    </ul>
    <h3 class="sec-h3">区域代表载体职能与接口速览</h3>
    <table class="data-tbl">
      <thead><tr><th width="26%">代表载体</th><th width="20%">形态分类</th><th>在区域任务中的核心职能</th></tr></thead>
      <tbody>
        ${galleryItems
          .map(
            (r) =>
              `<tr><td class="col-key">${escapeHtml(r.brand)} ${escapeHtml(r.model)}</td><td>${escapeHtml(r.morphology)}</td><td>${escapeHtml(r.functionalRole)}</td></tr>`
          )
          .join('')}
      </tbody>
    </table>
    <h3 class="sec-h3">区域能力对接产业岗位</h3>
    <p>${escapeHtml(book.assessmentAndSafety.careerRoles.join('  ｜  '))}</p>

    ${innerPageFooter('P.06')}
    ${pageBreak}

    <!-- P.07 区域代表载体与功能图谱（2x2 含 4 张实拍图） -->
    ${innerPageHeader('P.07', '代表实训载体图谱')}
    <p class="kicker">ADAPTED PLATFORMS · 03</p>
    <h2 class="sec-h2">区域代表载体与功能图谱</h2>
    <p>以下 2×2 图谱展示本区域四类代表实训载体形态与承训职能（纯白影棚实拍，不限定具体配置台数，全面支持基地扩容与跨品牌替换）。</p>
    <table class="robot-grid">${robotGridRows}</table>
    <table class="two-col-tbl">
      <tr>
        <td width="50%" valign="top">
          <p class="box-title">统一接口抽象原则</p>
          <p>业务算法与上层任务编排面向标准 ROS 2 话题与技能接口开发，同构型异品牌载体通过驱动适配层平滑替换。</p>
        </td>
        <td width="50%" valign="top">
          <p class="box-title blue">安全与限位隔离原则</p>
          <p>跨载体迁移前须重新核对关节限位、末端负载、通信网段与急停互锁，严禁将单机参数直接复制到其他机型。</p>
        </td>
      </tr>
    </table>
    <div class="notice-box">
      <p><strong>【注意】</strong>教材仅描述代表载体在实训任务中的功能角色与能力边界；具体机型参数、到货状态与限位指标一律以现场设备清单与随机《用户手册》为准。</p>
    </div>

    ${
      fused
        ? `
    ${innerPageFooter('P.07')}
    ${pageBreak}

    <!-- P.08 第 1 章 · 导语、三维目标与真实需求 -->
    ${innerPageHeader('P.08', `${fused.ch1.num} · ${fused.ch1.title}`)}
    <p class="kicker">CHAPTER 01 · THEORY &amp; SCENARIO</p>
    <h2 class="sec-h2">${escapeHtml(fused.ch1.num)} &nbsp; ${escapeHtml(fused.ch1.title)}</h2>
    <div class="lead-box">
      <p><strong style="color:#FF5A00;">【本章导语】</strong>${escapeHtml(fused.ch1.lead)}</p>
    </div>
    <div class="info-box">
      <p><strong>知识目标：</strong>${escapeHtml(fused.ch1.knowledgeGoal)}</p>
      <p><strong>技能目标：</strong>${escapeHtml(fused.ch1.skillGoal)}</p>
      <p><strong>素养目标：</strong>${escapeHtml(fused.ch1.literacyGoal)}</p>
      <p style="color:#475569;font-size:8.6pt;"><strong>关键词：</strong>${escapeHtml(fused.ch1.keywords.join('；'))}</p>
    </div>
    <h3 class="sec-h3">${escapeHtml(fused.ch1.sec11Title)}</h3>
    ${fused.ch1.sec11Paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
    <h3 class="sec-h3">${escapeHtml(fused.ch1.sec12Title)}</h3>
    ${fused.ch1.sec12Paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
    <table class="flow-tbl">
      <tr>
        ${fused.ch1.sec12Diagram.nodes
          .map(
            (n) =>
              `<td class="flow-node"><strong style="color:#0030FF;">${escapeHtml(n.step)} ${escapeHtml(n.title)}</strong><br/><span style="font-weight:normal;font-size:7.6pt;color:#475569;">${escapeHtml(n.detail)}</span>${
                n.risk
                  ? `<br/><span style="font-weight:bold;font-size:7.3pt;color:#C2410C;">▸ ${escapeHtml(n.risk)}</span>`
                  : ''
              }</td>`
          )
          .join('<td class="flow-arrow">→</td>')}
      </tr>
    </table>
    <p class="tbl-cap">${escapeHtml(fused.ch1.sec12Diagram.figureLabel)}（${escapeHtml(fused.ch1.sec12Diagram.footerNote)}）</p>

    ${innerPageFooter('P.08')}
    ${pageBreak}

    <!-- P.09 第 1 章 · 核心理论与架构对比 -->
    ${innerPageHeader('P.09', `${fused.ch1.num} · 核心理论精讲`)}
    <h3 class="sec-h3">${escapeHtml(fused.ch1.sec13Title)}</h3>
    ${fused.ch1.sec13Paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
    ${renderHtmlTable(fused.ch1.sec13Table.headers, fused.ch1.sec13Table.rows, fused.ch1.sec13Table.caption)}
    ${fused.ch1.sec13Takeaway ? `<div class="notice-box"><p><strong>【工程要点】</strong>${escapeHtml(fused.ch1.sec13Takeaway)}</p></div>` : ''}
    ${
      book.theorySample.sections[0]?.keyFormulaOrFlow
        ? `<pre class="code-box">${escapeHtml(book.theorySample.sections[0].keyFormulaOrFlow)}</pre>`
        : ''
    }

    ${innerPageFooter('P.09')}
    ${pageBreak}

    <!-- P.10 第 1 章 · 能力边界与工程规范 -->
    ${innerPageHeader('P.10', `${fused.ch1.num} · 能力边界与规范`)}
    <h3 class="sec-h3">${escapeHtml(fused.ch1.sec14Title)}</h3>
    ${fused.ch1.sec14Paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
    ${renderHtmlTable(fused.ch1.sec14Table.headers, fused.ch1.sec14Table.rows, fused.ch1.sec14Table.caption)}
    <div class="warn-box">
      <p><strong style="color:#C2410C;">【警告】</strong>${escapeHtml(fused.ch1.warningCallout)}</p>
    </div>
    <h3 class="sec-h3">${escapeHtml(fused.ch1.sec15Title)}</h3>
    ${fused.ch1.sec15Paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
    ${fused.ch1.sec15Table ? renderHtmlTable(fused.ch1.sec15Table.headers, fused.ch1.sec15Table.rows, fused.ch1.sec15Table.caption) : ''}
    ${fused.ch1.noticeCallout ? `<div class="notice-box"><p><strong>【注意】</strong>${escapeHtml(fused.ch1.noticeCallout)}</p></div>` : ''}

    ${innerPageFooter('P.10')}
    ${pageBreak}

    <!-- P.11 第 1 章 · 实操任务与环境代码 -->
    ${innerPageHeader('P.11', `${fused.ch1.num} · 实操任务（上）`)}
    <h3 class="sec-h3">${escapeHtml(fused.ch1.sec16Title)}</h3>
    <p>${escapeHtml(fused.ch1.sec16TaskSummary)}</p>
    ${renderHtmlTable(
      ['硬件工位', '软件环境', '实训资源'],
      [[fused.ch1.envTable.hardware.join('；'), fused.ch1.envTable.software.join('；'), fused.ch1.envTable.resources.join('；')]],
      '表 1-实验环境与资源配置'
    )}
    <h3 class="sec-h3">操作步骤（1–4）</h3>
    <ol class="step-ol">
      ${fused.ch1.steps
        .slice(0, 4)
        .map(
          (st) =>
            `<li><strong>${escapeHtml(st.stepNum)}：</strong>${escapeHtml(st.action)} <span class="exp">→ 预期结果：${escapeHtml(st.expected)}</span></li>`
        )
        .join('')}
    </ol>
    ${
      fused.ch1.codeSnippet
        ? `<p class="box-title">${escapeHtml(fused.ch1.codeSnippet.title)}</p><pre class="code-box">${escapeHtml(fused.ch1.codeSnippet.code)}</pre>`
        : ''
    }

    ${innerPageFooter('P.11')}
    ${pageBreak}

    <!-- P.12 第 1 章 · 实操步骤（下）与常见排错 -->
    ${innerPageHeader('P.12', `${fused.ch1.num} · 实操与排错`)}
    <h3 class="sec-h3">操作步骤（5–8）</h3>
    <ol class="step-ol" start="5">
      ${fused.ch1.steps
        .slice(4)
        .map(
          (st) =>
            `<li><strong>${escapeHtml(st.stepNum)}：</strong>${escapeHtml(st.action)} <span class="exp">→ 预期结果：${escapeHtml(st.expected)}</span></li>`
        )
        .join('')}
    </ol>
    ${renderHtmlTable(fused.ch1.troubleshootTable.headers, fused.ch1.troubleshootTable.rows, fused.ch1.troubleshootTable.caption)}
    ${renderHtmlTable(
      ['观测阶段', '关键状态读数 / 偏差', '时间戳', '异常现象与处置结论'],
      [
        ['上电自检后', '电量 / 限位 / 通信：', '__:__:__', '□ 正常　□ 异常（记编号）'],
        ['小幅动作中', '动作前后对照值：', '__:__:__', '□ 使能响应正常　□ 已停止'],
        ['复位断电后', '收纳姿态与文件归档：', '__:__:__', '操作人：____　监护人：____'],
      ],
      '表 1-实操状态观测与异常留痕简表（学员上机填写）'
    )}

    ${innerPageFooter('P.12')}
    ${pageBreak}

    <!-- P.13 第 1 章 · 检查点、小结、思考题与过程签认 -->
    ${innerPageHeader('P.13', `${fused.ch1.num} · 检查点与复盘`)}
    <h3 class="sec-h3">1.7 检查点与评价</h3>
    <ul>${fused.ch1.checkpoints.map((c) => `<li>${escapeHtml(c)}</li>`).join('')}</ul>
    <h3 class="sec-h3">1.8 本章小结</h3>
    <div class="info-box"><p>${escapeHtml(fused.ch1.summary)}</p></div>
    <h3 class="sec-h3">1.9 练习与思考</h3>
    <ol>${fused.ch1.exercises.map((q) => `<li>${escapeHtml(q)}</li>`).join('')}</ol>
    <div class="info-box">
      <p class="box-title">本章实操复核与过程签认（可复现 · 可追溯）</p>
      <p>□ 安全区与急停核验通过　　□ 状态回读记录完整归档　　□ 复位断电无报警码残留</p>
    </div>
    <h3 class="sec-h3">延伸阅读</h3>
    <ul>${fused.ch1.furtherReading.map((r) => `<li>${escapeHtml(r)}</li>`).join('')}</ul>

    ${innerPageFooter('P.13')}
    ${pageBreak}

    <!-- P.14 第 2 章 · 设备构成与任务链 -->
    ${innerPageHeader('P.14', `${fused.ch2.num} · ${fused.ch2.title}`)}
    <p class="kicker">CHAPTER 02 · SYSTEM &amp; WORKFLOW</p>
    <h2 class="sec-h2">${escapeHtml(fused.ch2.num)} &nbsp; ${escapeHtml(fused.ch2.title)}</h2>
    <div class="lead-box">
      <p><strong style="color:#FF5A00;">【本章导语】</strong>${escapeHtml(fused.ch2.lead)}</p>
    </div>
    <div class="info-box">
      <p><strong>知识目标：</strong>${escapeHtml(fused.ch2.knowledgeGoal)}</p>
      <p><strong>技能目标：</strong>${escapeHtml(fused.ch2.skillGoal)}</p>
      <p><strong>素养目标：</strong>${escapeHtml(fused.ch2.literacyGoal)}</p>
    </div>
    <h3 class="sec-h3">2.1 设备构成与任务分工</h3>
    ${renderHtmlTable(fused.ch2.deviceRolesTable.headers, fused.ch2.deviceRolesTable.rows, fused.ch2.deviceRolesTable.caption)}
    <p>${escapeHtml(fused.ch2.deviceChangeNote)}</p>
    <h3 class="sec-h3">2.2 典型应用场景与任务链</h3>
    ${fused.ch2.taskChainParagraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
    <div class="notice-box"><p><strong>【注意】</strong>${escapeHtml(fused.ch2.taskChainNotice)}</p></div>

    ${innerPageFooter('P.14')}
    ${pageBreak}

    <!-- P.15 第 2 章 · 上电连接与状态读取 -->
    ${innerPageHeader('P.15', `${fused.ch2.num} · 上电与状态回读`)}
    <h3 class="sec-h3">2.3 上电、连接与状态读取（七步标准规程）</h3>
    <ol class="step-ol">
      ${fused.ch2.startupSteps
        .map(
          (st) =>
            `<li><strong>${escapeHtml(st.stepNum)}：</strong>${escapeHtml(st.action)} <span class="exp">→ 预期结果：${escapeHtml(st.expected)}</span></li>`
        )
        .join('')}
    </ol>
    <p class="box-title">${escapeHtml(fused.ch2.codeSnippet.title)}</p>
    <pre class="code-box">${escapeHtml(fused.ch2.codeSnippet.code)}</pre>
    ${renderHtmlTable(fused.ch2.stateCheckTable.headers, fused.ch2.stateCheckTable.rows, fused.ch2.stateCheckTable.caption)}

    ${innerPageFooter('P.15')}
    ${pageBreak}

    <!-- P.16 第 2 章 · 排错处置与章节复盘 -->
    ${innerPageHeader('P.16', `${fused.ch2.num} · 排错与复盘`)}
    <h3 class="sec-h3">2.4 检查点与常见问题</h3>
    <ul>${fused.ch2.checkpoints.map((c) => `<li>${escapeHtml(c)}</li>`).join('')}</ul>
    ${renderHtmlTable(fused.ch2.commonErrorsTable.headers, fused.ch2.commonErrorsTable.rows, fused.ch2.commonErrorsTable.caption)}
    <h3 class="sec-h3">2.5 本章小结</h3>
    <div class="info-box"><p>${escapeHtml(fused.ch2.summary)}</p></div>
    <h3 class="sec-h3">2.6 练习与思考</h3>
    <ol>${fused.ch2.exercises.map((q) => `<li>${escapeHtml(q)}</li>`).join('')}</ol>
    <p style="font-size:8.6pt;color:#475569;"><strong>延伸阅读：</strong>${escapeHtml(fused.ch2.furtherReading.join(' ； '))}</p>
    `
        : ''
    }

    ${innerPageFooter('P.16')}
    ${pageBreak}

    <!-- P.17 实践样章 · 真实场景综合实训（一） -->
    ${innerPageHeader('P.17', '实践样章 · 真实场景实验一')}
    ${renderWordLabSection(lab1, book.practicalSample.chapterLabel)}

    ${innerPageFooter('P.17')}
    ${pageBreak}

    <!-- P.18 实践样章 · 真实场景综合实训（二） -->
    ${innerPageHeader('P.18', '实践样章 · 真实场景实验二')}
    ${renderWordLabSection(lab2, '实践样章 · 进阶实训任务')}

    ${innerPageFooter('P.18')}
    ${pageBreak}

    <!-- P.19 安全操作红线与能力评估 -->
    ${innerPageHeader('P.19', '安全红线与过程化考核')}
    <p class="kicker-orange">SAFETY &amp; ASSESSMENT</p>
    <h2 class="sec-h2">区域安全操作红线与过程化考核体系</h2>
    <div class="warn-box">
      <p><strong style="color:#C2410C;">区域实训刚性安全红线（触碰即终止考核）</strong></p>
      <ol>${book.assessmentAndSafety.safetyRedlines.map((r) => `<li>${escapeHtml(r)}</li>`).join('')}</ol>
    </div>
    <h3 class="sec-h3">本区域过程化考核权重与判据</h3>
    ${renderHtmlTable(
      ['考核维度', '权重', '核心达标判据'],
      book.assessmentAndSafety.scoringDimensions.map((d) => [d.name, d.weight, d.criteria])
    )}
    <div class="info-box">
      <p class="box-title">对应产业核心技术岗位</p>
      <p>${escapeHtml(book.assessmentAndSafety.careerRoles.join('  ｜  '))}</p>
    </div>
    ${renderHtmlTable(
      ['核验环节', '验收要点', '判定 / 签认'],
      [
        ['安全准入核验', '急停有效、双人监护到位、无触碰安全红线记录', '□ 通过　□ 一票否决'],
        ['过程记录留痕', '状态检查表、日志与实验交付物完整且可复现', '得分：______ 分'],
        ['综合准出签认', '学员：_________　指导教师：_________', '日期：____年__月__日'],
      ],
      '表 3-1 本区域实训过程化考核与准出签认单'
    )}

    ${innerPageFooter('P.19')}

  </div>

  <br clear="all" style="page-break-before:always;mso-break-type:section-break;" />

  <!-- ==================== P.20 封底（满版 B5 185×260mm · 与 PDF 预览 1:1 统一） ==================== -->
  <div class="SectionBack" style="width:185mm;margin:0;padding:0;background:#FFFFFF;">
    <img src="${brandBarUri}" width="699" height="21" style="width:185mm;height:5.5mm;display:block;border:0;" alt="" />

    <div style="padding:7.5mm 12.5mm 5mm 12.5mm;">
      <table width="100%" style="margin-bottom:3.5pt;">
        <tr>
          <td align="left" style="font-size:8.6pt;font-weight:bold;color:#0030FF;">${escapeHtml(book.seriesVolume)}</td>
          <td align="right" style="font-size:8.6pt;color:#64748B;">${escapeHtml(book.shortName)}</td>
        </tr>
      </table>
      <h1 class="book-h1" style="margin-top:2.5pt;font-size:17.5pt;">${escapeHtml(book.bookTitle)}</h1>
      <p style="font-size:9.3pt;color:#334155;line-height:1.68;margin:4pt 0 10pt 0;">${escapeHtml(backBrief)}</p>

      <table width="100%" style="border-bottom:0.85pt solid #CBD5E1;margin-bottom:6pt;padding-bottom:3pt;">
        <tr>
          <td align="left" style="font-size:10pt;font-weight:bold;color:#251B63;">雄安人工智能实训基地 · 四大核心特色</td>
          <td align="right" style="font-size:8pt;color:#64748B;">雄安示范 · 产教融合</td>
        </tr>
      </table>
      <table width="100%" style="border-collapse:separate;border-spacing:5pt;margin-bottom:2pt;">
        <tr>
          <td width="50%" valign="top" class="back-pillar" style="background:#FAFBFD;padding:6pt 7.5pt;">
            <p style="margin:0 0 2.5pt 0;font-weight:bold;font-size:9pt;color:#251B63;"><span style="color:#0030FF;">01</span> ${escapeHtml(BASE_HIGHLIGHTS[0].title)}</p>
            <p style="margin:0;font-size:8.3pt;color:#475569;line-height:1.52;">${escapeHtml(BASE_HIGHLIGHTS[0].desc)}</p>
          </td>
          <td width="50%" valign="top" class="back-pillar" style="background:#FAFBFD;padding:6pt 7.5pt;">
            <p style="margin:0 0 2.5pt 0;font-weight:bold;font-size:9pt;color:#251B63;"><span style="color:#0030FF;">02</span> ${escapeHtml(BASE_HIGHLIGHTS[1].title)}</p>
            <p style="margin:0;font-size:8.3pt;color:#475569;line-height:1.52;">${escapeHtml(BASE_HIGHLIGHTS[1].desc)}</p>
          </td>
        </tr>
        <tr>
          <td width="50%" valign="top" class="back-pillar" style="background:#FAFBFD;padding:6pt 7.5pt;">
            <p style="margin:0 0 2.5pt 0;font-weight:bold;font-size:9pt;color:#251B63;"><span style="color:#FF5A00;">03</span> ${escapeHtml(BASE_HIGHLIGHTS[2].title)}</p>
            <p style="margin:0;font-size:8.3pt;color:#475569;line-height:1.52;">${escapeHtml(BASE_HIGHLIGHTS[2].desc)}</p>
          </td>
          <td width="50%" valign="top" class="back-pillar" style="background:#FAFBFD;padding:6pt 7.5pt;">
            <p style="margin:0 0 2.5pt 0;font-weight:bold;font-size:9pt;color:#251B63;"><span style="color:#FF5A00;">04</span> ${escapeHtml(BASE_HIGHLIGHTS[3].title)}</p>
            <p style="margin:0;font-size:8.3pt;color:#475569;line-height:1.52;">${escapeHtml(BASE_HIGHLIGHTS[3].desc)}</p>
          </td>
        </tr>
      </table>
    </div>

    ${
      buildingDataUri
        ? `<div style="width:185mm;margin:0;padding:0;border-top:0.75pt solid #CBD5E1;border-bottom:0.75pt solid #CBD5E1;background:#FFFFFF;">
             <img src="${buildingDataUri}" width="699" style="width:185mm;height:auto;display:block;border:0;" alt="雄安人工智能实训基地实景" />
           </div>`
        : ''
    }

    <div style="padding:3.5mm 12.5mm 6.5mm 12.5mm;background:#FAFBFD;">
      <table width="100%">
        <tr>
          <td align="left">
            <p style="margin:0;font-size:10.8pt;font-weight:bold;color:#251B63;">雄安人工智能实训基地</p>
            <p style="margin:1.5pt 0 0 0;font-size:8pt;color:#64748B;">具身智能机器人实训系列教材</p>
          </td>
          <td align="right">
            <p style="margin:0;font-size:8.8pt;font-weight:bold;color:#251B63;">${escapeHtml(book.shortName)}</p>
            <p style="margin:1.5pt 0 0 0;font-size:8pt;color:#64748B;">理论与真实场景实践配套用书</p>
          </td>
        </tr>
      </table>
    </div>

    <img src="${brandBarUri}" width="699" height="21" style="width:185mm;height:5.5mm;display:block;border:0;" alt="" />
  </div>
</body>
</html>`;

  return '\ufeff' + html;
}

export async function exportBookToWord(book: ZoneBook): Promise<void> {
  const html = await buildBookWordHtml(book, { losslessCover: true });
  downloadBlob(
    html,
    `${book.index}_${book.bookTitle}_B5骑马钉印刷版(20页含350DPI封面).doc`,
    'application/msword;charset=utf-8'
  );
}

/**
 * 浏览器本地校验并无损打包十册 350 DPI（2549×3583 px）印刷级 PNG 封面压缩包
 * 逐张拉取原始 PNG 字节并验证 PNG 文件头，彻底规避大文件代理截断导致的本地解压报错。
 */
export async function exportAllPrintCoversZip(
  books: ZoneBook[],
  onProgress?: (current: number, total: number, detail: string) => void
): Promise<void> {
  const zip = new JSZip();
  const folder = zip.folder('雄安实训基地十册教材-350DPI印刷封面') ?? zip;

  const fileManifest: string[] = [];

  for (let i = 0; i < books.length; i++) {
    const b = books[i];
    const url = ZONE_PRINT_COVER_IMAGES[b.id];
    onProgress?.(i + 1, books.length, `正在校验并写入第 ${b.index}/10 张 350DPI 封面《${b.shortName}》…`);
    const bytes = await fetchVerifiedPrintCoverPngBytes(url);
    const filename = `${b.index}-${b.bookTitle}-B5-350DPI.png`;
    folder.file(filename, bytes, { binary: true, compression: 'STORE' });
    fileManifest.push(`  - ${filename}（2549×3583 px · 350 DPI · ${(bytes.length / 1048576).toFixed(2)} MB）`);
  }

  const readme = [
    '雄安人工智能实训基地 · 具身智能机器人实训系列教材（十册）',
    'B5 印刷级高清封面文件包 · 打印社制版说明',
    '================================================================',
    '1. 成品尺寸：标准 B5 成品规格 185mm × 260mm（对应骑马钉 20 页实训指导手册）。',
    '2. 分辨率规格：350 DPI（像素尺寸 2549 × 3583 px，已写入 PNG pHYs 物理分辨率 13780 px/m）。',
    '3. 色彩与格式：24 位无损 PNG（sRGB），已针对中文标题字迹与线条插画完成去噪与印刷锐化还原。',
    '4. 印刷建议：封面推荐 200g–250g 哑粉纸覆哑膜；印前按印厂 RIP 流程转为 CMYK 即可直接制版。',
    '',
    '文件清单：',
    ...fileManifest,
  ].join('\r\n');

  folder.file('打印社制版说明.txt', '\ufeff' + readme);

  onProgress?.(books.length, books.length, '正在生成标准 ZIP 封面压缩包…');
  const blob = await zip.generateAsync({
    type: 'blob',
    compression: 'STORE',
  });
  downloadBinaryBlob(blob, '雄安人工智能实训基地-十册教材B5封面-350DPI印刷版.zip');
}

/**
 * 一键打包十册 B5 骑马钉印刷版 Word（.doc）为 ZIP 压缩包（全量内嵌 350DPI 无损高清封面）
 */
export async function exportAllBooksWordZip(
  books: ZoneBook[],
  onProgress?: (current: number, total: number, label: string) => void
): Promise<void> {
  const zip = new JSZip();
  const folder = zip.folder('雄安实训基地十册教材-B5Word印刷版') ?? zip;

  const readme = [
    '雄安人工智能实训基地 · 具身智能机器人实训系列教材（十册）',
    'B5 骑马钉印刷版 Word（.doc）全套交付包 · 打印社拼版说明',
    '================================================================',
    '1. 开本规格：标准 B5 成品尺寸 185mm × 260mm，每册严格 20 页偶数印张（5 折双钉骑马钉）。',
    '2. 版式分区：每册 Word 均按三节独立分节——',
    '   - 第 1 节（P.01 封面）：0mm 满版无边距，已内嵌 2549×3583 px（350 DPI）无损高清封面图；',
    '   - 第 2 节（P.02–P.19 内页）：上 10mm / 下 9.5mm / 订口左 13mm / 切口右 11.5mm；',
    '   - 第 3 节（P.20 封底）：0mm 满版无边距，含四大核心特色、16:9 原图比例实景建筑图与机构落款。',
    '3. 打开与制版建议：请使用 Microsoft Word 或 WPS Office 打开核对字体（微软雅黑 / 思源宋体），',
    '   可直接发往打印社印制或微调。',
    '',
    '文件清单：',
    ...books.map((b) => `  - ${b.index}_${b.bookTitle}_B5骑马钉印刷版(20页含350DPI封面).doc`),
  ].join('\r\n');

  folder.file('打印社Word拼版与制版说明.txt', '\ufeff' + readme);

  for (let i = 0; i < books.length; i++) {
    const b = books[i];
    onProgress?.(i + 1, books.length, `正在生成第 ${b.index}/10 册《${b.shortName}》含 350DPI 封面 Word…`);
    await new Promise((r) => setTimeout(r, 20));
    const docHtml = await buildBookWordHtml(b, { losslessCover: true });
    folder.file(`${b.index}_${b.bookTitle}_B5骑马钉印刷版(20页含350DPI封面).doc`, docHtml);
  }

  onProgress?.(books.length, books.length, '正在压缩打包十册 Word 印刷版 (.zip)…');
  const blob = await zip.generateAsync({
    type: 'blob',
    compression: 'DEFLATE',
    compressionOptions: { level: 5 },
  });
  downloadBinaryBlob(blob, '雄安实训基地十册教材-B5Word印刷版合集.zip');
}

/**
 * 将精确渲染的 20 页 B5 DOM（820×1152 px，精确 185:260 比例，与整书纵览 1:1 一致）合成为标准 B5 (185×260mm) 印刷级 PDF。
 * 其中 P.01 封面直接无损嵌入原始 2549×3583 px（350 DPI）高清 PNG 封面；
 * P.02–P.20 完整保留网页色彩、底色与排版，且自带防溢出等比适配，杜绝滚动条与底行裁切。
 */
export async function buildBookPdfBytesFromPages(
  book: ZoneBook,
  pageElements: HTMLElement[],
  options?: {
    pixelRatio?: number;
    onPageProgress?: (pageIdx: number, totalPages: number) => void;
  }
): Promise<ArrayBuffer> {
  const pixelRatio = options?.pixelRatio ?? 2.4;
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: [185, 260],
    compress: true,
  });

  // Page 1 (P.01): Embed original lossless 2549×3583 (350 DPI) PNG cover directly at 185×260mm
  options?.onPageProgress?.(1, pageElements.length);
  const printCoverUrl =
    ZONE_PRINT_COVER_IMAGES[book.id] ??
    ZONE_COVER_IMAGES[book.id] ??
    ZONE_COVER_IMAGES['zone-01-datacapture'];
  let coverEmbedded = false;
  try {
    const rawPngBytes = await fetchVerifiedPrintCoverPngBytes(printCoverUrl);
    pdf.addImage(rawPngBytes, 'PNG', 0, 0, 185, 260, undefined, 'FAST');
    coverEmbedded = true;
  } catch {
    const coverJpeg = await imageUrlToDataUri(printCoverUrl, 2549, 0.96);
    if (coverJpeg) {
      pdf.addImage(coverJpeg, 'JPEG', 0, 0, 185, 260, undefined, 'FAST');
      coverEmbedded = true;
    }
  }
  if (!coverEmbedded && pageElements[0]) {
    const fallbackCover = await captureB5PageToJpeg(pageElements[0], pixelRatio);
    pdf.addImage(fallbackCover, 'JPEG', 0, 0, 185, 260, undefined, 'FAST');
  }

  // Pages 2..20 (P.02–P.19 Inner + P.20 Back Cover)
  for (let i = 1; i < pageElements.length; i++) {
    options?.onPageProgress?.(i + 1, pageElements.length);
    pdf.addPage([185, 260], 'portrait');
    const pageJpeg = await captureB5PageToJpeg(pageElements[i], pixelRatio);
    pdf.addImage(pageJpeg, 'JPEG', 0, 0, 185, 260, undefined, 'FAST');
  }

  return pdf.output('arraybuffer');
}

const CAPTURE_B5_WIDTH = 680;
const CAPTURE_B5_HEIGHT = 956; // Exact 185:260 B5 ratio (680 * 260 / 185 = 955.68, textbook ~10pt print scale)

async function captureB5PageToJpeg(el: HTMLElement, pixelRatio: number): Promise<string> {
  const contentEl = el.querySelector<HTMLElement>('.b5-capture-content');
  const flowEl = el.querySelector<HTMLElement>('.b5-capture-flow');

  const prevTransform = flowEl?.style.transform ?? '';
  const prevOrigin = flowEl?.style.transformOrigin ?? '';
  const prevWidth = flowEl?.style.width ?? '';
  const prevPadTop = flowEl?.style.paddingTop ?? '';
  const modifiedChildren: Array<{ node: HTMLElement; prevMarginTop: string }> = [];

  // Bidirectional B5 page balancer:
  // 1) If a dense page exceeds the B5 inner content slot -> proportional shrink-to-fit with expanded virtual width (zero clipping).
  // 2) If a lighter page leaves spare whitespace at bottom -> smoothly distribute balanced editorial spacing across section gaps (zero blank void).
  if (contentEl && flowEl) {
    const style = window.getComputedStyle(contentEl);
    const padTop = parseFloat(style.paddingTop) || 0;
    const padBottom = parseFloat(style.paddingBottom) || 0;
    const availH = contentEl.clientHeight - padTop - padBottom;
    const naturalH = flowEl.scrollHeight;

    if (availH > 0 && naturalH > availH - 8) {
      let scale = Math.max(0.68, (availH - 14) / naturalH);
      flowEl.style.transformOrigin = 'top left';
      flowEl.style.width = `${100 / scale}%`;
      flowEl.style.transform = `scale(${scale})`;

      // Optional single tightening pass because widening virtual width shortens wrapped lines
      const reflowedH = flowEl.scrollHeight;
      if (reflowedH > 0 && reflowedH * scale < availH - 28) {
        const candidateScale = Math.min(0.99, (scale + Math.min(1, (availH - 14) / reflowedH)) / 2);
        flowEl.style.width = `${100 / candidateScale}%`;
        flowEl.style.transform = `scale(${candidateScale})`;
        if (flowEl.scrollHeight * candidateScale > availH - 12) {
          flowEl.style.width = `${100 / scale}%`;
          flowEl.style.transform = `scale(${scale})`;
        } else {
          scale = candidateScale;
        }
      }
    } else if (availH > 0 && naturalH < availH - 18) {
      const spare = availH - naturalH;
      const rootSection = flowEl.firstElementChild as HTMLElement | null;
      const sectionBlocks = rootSection
        ? (Array.from(rootSection.children).filter((c) => c instanceof HTMLElement) as HTMLElement[])
        : [];

      if (sectionBlocks.length >= 2) {
        const gapCount = sectionBlocks.length - 1;
        // Distribute spare vertical space evenly across inter-section gaps (capped at +26px/gap so blocks never feel disconnected)
        const extraPerGap = Math.min(26, Math.floor((spare * 0.88) / gapCount));
        if (extraPerGap > 1) {
          for (let i = 1; i < sectionBlocks.length; i++) {
            const node = sectionBlocks[i];
            const currentMt = parseFloat(window.getComputedStyle(node).marginTop) || 0;
            modifiedChildren.push({ node, prevMarginTop: node.style.marginTop });
            node.style.marginTop = `${currentMt + extraPerGap}px`;
          }
        }
        // Gently add small top breathing cushion if a modest remainder still exists
        const remaining = availH - flowEl.scrollHeight;
        if (remaining > 28) {
          flowEl.style.paddingTop = `${Math.min(22, Math.floor(remaining * 0.25))}px`;
        }
      }
    }
  }

  try {
    // Use skipFonts: true alongside deterministic OS-native fonts in .b5-capture-sheet
    // so SVG foreignObject rasterizes with 0px CJK advance-width drift and faster batch export.
    return await toJpeg(el, {
      width: CAPTURE_B5_WIDTH,
      height: CAPTURE_B5_HEIGHT,
      pixelRatio,
      quality: 0.94,
      backgroundColor: '#ffffff',
      skipAutoScale: true,
      skipFonts: true,
      cacheBust: false,
    });
  } finally {
    if (flowEl) {
      flowEl.style.transform = prevTransform;
      flowEl.style.transformOrigin = prevOrigin;
      flowEl.style.width = prevWidth;
      flowEl.style.paddingTop = prevPadTop;
    }
    for (const item of modifiedChildren) {
      item.node.style.marginTop = item.prevMarginTop;
    }
  }
}

export async function exportSingleBookPdf(
  book: ZoneBook,
  pageElements: HTMLElement[],
  onPageProgress?: (pageIdx: number, totalPages: number) => void
): Promise<void> {
  const pdfBuffer = await buildBookPdfBytesFromPages(book, pageElements, {
    pixelRatio: 3.15, // ~294 DPI inner pages at 185×260mm + 350 DPI lossless PNG cover
    onPageProgress,
  });
  downloadBinaryBlob(
    new Blob([pdfBuffer], { type: 'application/pdf' }),
    `${book.index}_${book.bookTitle}_B5骑马钉印刷版(20页含350DPI封面).pdf`
  );
}

/**
 * 一键批量渲染并打包十册 B5 (185×260mm) 印刷级 PDF（每册 20 页，封面直嵌 350DPI 无损 PNG）为 ZIP 压缩包
 */
export async function exportAllBooksPdfZip(
  books: ZoneBook[],
  getBookPageElements: (book: ZoneBook) => Promise<HTMLElement[]>,
  onProgress?: (currentBook: number, totalBooks: number, detail: string) => void
): Promise<void> {
  const zip = new JSZip();
  const folder = zip.folder('雄安实训基地十册教材-B5PDF印刷版') ?? zip;

  const readme = [
    '雄安人工智能实训基地 · 具身智能机器人实训系列教材（十册）',
    'B5 骑马钉印刷版 PDF（每册 20 页）全套交付包 · 打印社拼版说明',
    '================================================================',
    '1. 成品页面尺寸：严格 B5 标准尺寸 185mm × 260mm，每册固定 20 页偶数页码（P.01 封面至 P.20 封底）。',
    '2. 装订工艺：骑马钉双钉装订（5 折 / 10 张双面印张），封面推荐 200g–250g 哑粉纸覆哑膜，内页 105g–128g 哑粉纸。',
    '3. 封面精度：P.01 封面已直接无损嵌入 2549×3583 px（350 DPI）原尺寸 PNG 封面，满足实体书高清印制要求。',
    '',
    '文件清单：',
    ...books.map((b) => `  - ${b.index}_${b.bookTitle}_B5骑马钉印刷版(20页含350DPI封面).pdf`),
  ].join('\r\n');

  folder.file('打印社PDF拼版与制版说明.txt', '\ufeff' + readme);

  for (let i = 0; i < books.length; i++) {
    const b = books[i];
    onProgress?.(i + 1, books.length, `正在加载第 ${b.index}/10 册《${b.shortName}》版面与图片…`);
    const pageEls = await getBookPageElements(b);
    const pdfBytes = await buildBookPdfBytesFromPages(b, pageEls, {
      pixelRatio: 2.55, // High-crispness inner pages + 350 DPI lossless PNG cover
      onPageProgress: (p, total) => {
        onProgress?.(
          i + 1,
          books.length,
          `正在渲染第 ${b.index}/10 册《${b.shortName}》 · 第 ${p}/${total} 页…`
        );
      },
    });
    folder.file(`${b.index}_${b.bookTitle}_B5骑马钉印刷版(20页含350DPI封面).pdf`, pdfBytes, {
      binary: true,
      compression: 'STORE',
    });
    await new Promise((r) => setTimeout(r, 80));
  }

  onProgress?.(books.length, books.length, '正在打包十册 B5 PDF 印刷版压缩包 (.zip)…');
  const blob = await zip.generateAsync({
    type: 'blob',
    compression: 'STORE',
  });
  downloadBinaryBlob(blob, '雄安实训基地十册教材-B5PDF印刷版合集.zip');
}

export function buildBookMarkdown(book: ZoneBook): string {
  const fused = BOOK_FUSED_CHAPTERS[book.id];
  const gallery = (ZONE_GALLERY_KEYS[book.id] ?? [])
    .map((item) => {
      const asset = ROBOT_VISUAL_ASSETS[item.assetKey];
      return asset
        ? `- **${asset.brand} ${asset.model}**（${asset.morphology}）：${item.functionalRole}`
        : null;
    })
    .filter(Boolean)
    .join('\n');

  const lines: string[] = [
    `# ${book.bookTitle}`,
    `> ${book.englishSubtitle}`,
    '',
    `- **丛书卷次**：${book.seriesVolume}`,
    `- **对应分区**：${fused?.frontMatter.zoneLabel ?? book.zoneName}`,
    `- **装帧开本**：B5 骑马钉（185mm × 260mm · 20 页偶数标准印张 · 5 折双钉）`,
    `- **能力培养区间**：${book.capabilityRange}`,
    `- **软件环境基线**：${fused?.frontMatter.envBaseline ?? book.functionalOverview.softwareBaseline.join(' / ')}`,
    '',
    '---',
    '',
    '## 区域概述与代表载体（不设数量上限）',
    book.functionalOverview.positioning,
    '',
    '### 端到端业务闭环',
    book.functionalOverview.workflowLoop.join(' → '),
    '',
    '### 代表实训载体与功能图谱',
    gallery,
    '',
  ];

  if (fused) {
    lines.push(
      `## ${fused.ch1.num} ${fused.ch1.title}`,
      `> **【本章导语】** ${fused.ch1.lead}`,
      '',
      `- **知识目标**：${fused.ch1.knowledgeGoal}`,
      `- **技能目标**：${fused.ch1.skillGoal}`,
      `- **素养目标**：${fused.ch1.literacyGoal}`,
      '',
      `### ${fused.ch1.sec11Title}`,
      ...fused.ch1.sec11Paragraphs,
      '',
      `### ${fused.ch1.sec12Title}`,
      ...fused.ch1.sec12Paragraphs,
      '',
      `### ${fused.ch1.sec13Title}`,
      ...fused.ch1.sec13Paragraphs,
      '',
      `### ${fused.ch1.sec14Title}`,
      ...fused.ch1.sec14Paragraphs,
      `> **【警告】** ${fused.ch1.warningCallout}`,
      '',
      `### ${fused.ch1.sec16Title}`,
      fused.ch1.sec16TaskSummary,
      ...fused.ch1.steps.map((s) => `- **${s.stepNum}**：${s.action}（预期：${s.expected}）`),
      ...(fused.ch1.codeSnippet ? ['```python', fused.ch1.codeSnippet.code, '```'] : []),
      '',
      '### 本章小结与练习',
      fused.ch1.summary,
      ...fused.ch1.exercises.map((q, i) => `${i + 1}. ${q}`),
      '',
      `## ${fused.ch2.num} ${fused.ch2.title}`,
      `> **【本章导语】** ${fused.ch2.lead}`,
      '',
      ...fused.ch2.taskChainParagraphs,
      ...fused.ch2.startupSteps.map((s) => `- **${s.stepNum}**：${s.action}（预期：${s.expected}）`),
      '```python',
      fused.ch2.codeSnippet.code,
      '```',
      '',
      fused.ch2.summary,
      ''
    );
  }

  lines.push(
    `## 实践样章：${book.practicalSample.title}`,
    ...book.practicalSample.labs.flatMap((lab) => [
      `### ${lab.id} · ${lab.title}`,
      `- **实验目标**：${lab.objective}`,
      ...lab.steps.map((s, idx) => `${idx + 1}. **${s.step}**：${s.detail}`),
      '',
    ]),
    '## 安全操作红线与考核体系',
    ...book.assessmentAndSafety.safetyRedlines.map((r) => `- ${r}`)
  );

  return lines.join('\n');
}
