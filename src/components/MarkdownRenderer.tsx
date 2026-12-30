import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface MarkdownRendererProps {
  content: string;
  storageKey?: string;
}

type MdBlock =
  | { type: 'h1' | 'h2' | 'h3' | 'h4'; text: string }
  | { type: 'hr' }
  | { type: 'code'; lang: string; code: string }
  | { type: 'blockquote'; lines: string[] }
  | { type: 'table'; headers: string[]; rows: string[][] }
  | { type: 'ul'; items: { text: string; checkbox?: boolean; checked?: boolean; idx: number }[] }
  | { type: 'ol'; items: string[] }
  | { type: 'p'; text: string };

function parseMarkdownBlocks(md: string): MdBlock[] {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  const blocks: MdBlock[] = [];
  let i = 0;
  let checkboxCounter = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Fenced code block
    if (trimmed.startsWith('```')) {
      const lang = trimmed.slice(3).trim() || 'text';
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      if (i < lines.length) i++;
      blocks.push({ type: 'code', lang, code: codeLines.join('\n') });
      continue;
    }

    // Horizontal rule
    if (/^[-*_]{3,}$/.test(trimmed)) {
      blocks.push({ type: 'hr' });
      i++;
      continue;
    }

    // Headings
    const headingMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      const level = headingMatch[1].length as 1 | 2 | 3 | 4;
      blocks.push({ type: `h${level}`, text: headingMatch[2].trim() });
      i++;
      continue;
    }

    // Blockquote
    if (trimmed.startsWith('>')) {
      const qLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        qLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      blocks.push({ type: 'blockquote', lines: qLines });
      continue;
    }

    // GFM Table
    if (
      trimmed.includes('|') &&
      i + 1 < lines.length &&
      /^\s*\|?[\s:-]+\|[\s|:-]*$/.test(lines[i + 1].trim())
    ) {
      const parseRow = (rowStr: string) =>
        rowStr
          .trim()
          .replace(/^\|/, '')
          .replace(/\|$/, '')
          .split('|')
          .map((c) => c.trim());

      const headers = parseRow(line);
      i += 2; // skip header & separator
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().includes('|') && !lines[i].trim().startsWith('#')) {
        rows.push(parseRow(lines[i]));
        i++;
      }
      blocks.push({ type: 'table', headers, rows });
      continue;
    }

    // Unordered list (including task checkboxes)
    if (/^[-*+]\s+/.test(trimmed)) {
      const items: { text: string; checkbox?: boolean; checked?: boolean; idx: number }[] = [];
      while (i < lines.length && /^[-*+]\s+/.test(lines[i].trim())) {
        const raw = lines[i].trim().replace(/^[-*+]\s+/, '');
        const cbMatch = raw.match(/^\[([ xX])\]\s+(.+)$/);
        if (cbMatch) {
          items.push({
            text: cbMatch[2],
            checkbox: true,
            checked: cbMatch[1].toLowerCase() === 'x',
            idx: checkboxCounter++,
          });
        } else {
          items.push({ text: raw, idx: -1 });
        }
        i++;
      }
      blocks.push({ type: 'ul', items });
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ''));
        i++;
      }
      blocks.push({ type: 'ol', items });
      continue;
    }

    // Paragraph (combine adjacent plain lines)
    const pLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !lines[i].trim().startsWith('#') &&
      !lines[i].trim().startsWith('```') &&
      !lines[i].trim().startsWith('>') &&
      !/^[-*+]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim()) &&
      !/^[-*_]{3,}$/.test(lines[i].trim())
    ) {
      pLines.push(lines[i].trim());
      i++;
    }
    if (pLines.length > 0) {
      blocks.push({ type: 'p', text: pLines.join(' ') });
    }
  }

  return blocks;
}

function renderInline(text: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  const regex = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g;
  let lastIdx = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIdx) {
      nodes.push(text.slice(lastIdx, match.index));
    }
    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      nodes.push(
        <strong key={keyIdx++} className="font-semibold text-[#251B63]">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith('`') && token.endsWith('`')) {
      nodes.push(
        <code
          key={keyIdx++}
          className="font-code text-[0.86em] px-1.5 py-0.5 rounded bg-[#EEF2FF] text-[#251B63] border border-[#0030FF]/15"
        >
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith('*') && token.endsWith('*')) {
      nodes.push(
        <em key={keyIdx++} className="italic text-slate-700">
          {token.slice(1, -1)}
        </em>
      );
    }
    lastIdx = regex.lastIndex;
  }

  if (lastIdx < text.length) {
    nodes.push(text.slice(lastIdx));
  }
  return nodes;
}

function CodeBlock({ lang, code }: { lang: string; code: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };

  return (
    <div className="my-4 rounded-lg border border-slate-200/90 bg-[#F7F8FC] overflow-hidden">
      <div className="flex items-center justify-between px-3.5 py-2 bg-[#EEF2FF]/70 border-b border-slate-200/80">
        <span className="font-code text-[11px] uppercase tracking-wider text-[#0030FF] font-medium">{lang}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 text-xs text-slate-600 hover:text-[#0030FF] transition-colors cursor-pointer"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-[#0030FF]" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? '已复制' : '复制命令'}</span>
        </button>
      </div>
      <pre className="p-4 overflow-x-auto text-[13px] leading-relaxed text-[#251B63] font-code">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content, storageKey }) => {
  const blocks = parseMarkdownBlocks(content);
  const [checkedMap, setCheckedMap] = useState<Record<number, boolean>>(() => {
    if (!storageKey) return {};
    try {
      const saved = localStorage.getItem(`md_checks_${storageKey}`);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const toggleCheck = (idx: number, defaultVal: boolean) => {
    setCheckedMap((prev) => {
      const next = { ...prev, [idx]: !(prev[idx] ?? defaultVal) };
      if (storageKey) {
        try {
          localStorage.setItem(`md_checks_${storageKey}`, JSON.stringify(next));
        } catch {
          // ignore storage quota errors
        }
      }
      return next;
    });
  };

  return (
    <div className="space-y-4 text-[14.5px] leading-[1.75] text-slate-700">
      {blocks.map((block, bIdx) => {
        switch (block.type) {
          case 'h1':
            return (
              <h1
                key={bIdx}
                className="font-editorial text-2xl font-bold text-[#251B63] tracking-tight pb-3 border-b border-slate-200 mt-1"
              >
                {renderInline(block.text)}
              </h1>
            );
          case 'h2':
            return (
              <h2
                key={bIdx}
                className="font-editorial text-lg font-bold text-[#251B63] pt-4 pb-1.5 border-b border-slate-100"
              >
                {renderInline(block.text)}
              </h2>
            );
          case 'h3':
            return (
              <h3 key={bIdx} className="text-[15.5px] font-semibold text-[#251B63] pt-2">
                {renderInline(block.text)}
              </h3>
            );
          case 'h4':
            return (
              <h4 key={bIdx} className="text-sm font-semibold text-[#251B63] pt-1">
                {renderInline(block.text)}
              </h4>
            );
          case 'hr':
            return <hr key={bIdx} className="border-t border-slate-200 my-5" />;
          case 'blockquote':
            return (
              <div
                key={bIdx}
                className="rounded-lg border border-[#0030FF]/15 border-l-3 border-l-[#0030FF] bg-[#F7F8FC] px-4 py-3 text-[13.5px] leading-relaxed text-slate-700 space-y-1"
              >
                {block.lines.map((line, lIdx) => (
                  <p key={lIdx}>{renderInline(line)}</p>
                ))}
              </div>
            );
          case 'code':
            return <CodeBlock key={bIdx} lang={block.lang} code={block.code} />;
          case 'table':
            return (
              <div key={bIdx} className="my-4 overflow-x-auto rounded-lg border border-slate-200">
                <table className="w-full text-left border-collapse text-[13px]">
                  <thead>
                    <tr className="bg-[#F7F8FC] border-b border-slate-200">
                      {block.headers.map((h, hIdx) => (
                        <th key={hIdx} className="px-3.5 py-2.5 font-semibold text-[#251B63] whitespace-nowrap">
                          {renderInline(h)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 bg-white">
                    {block.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-slate-50/60">
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="px-3.5 py-2.5 text-slate-700 align-top">
                            {renderInline(cell)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case 'ul':
            return (
              <ul key={bIdx} className="space-y-2 pl-1">
                {block.items.map((item, iIdx) => {
                  if (item.checkbox) {
                    const isChecked = checkedMap[item.idx] ?? Boolean(item.checked);
                    return (
                      <li key={iIdx} className="flex items-start gap-2.5">
                        <button
                          type="button"
                          onClick={() => toggleCheck(item.idx, Boolean(item.checked))}
                          aria-label="切换验收核查项"
                          className={`mt-1 w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                            isChecked
                              ? 'bg-[#0030FF] border-[#0030FF] text-white'
                              : 'bg-white border-slate-300 hover:border-[#0030FF]/50'
                          }`}
                        >
                          {isChecked && <Check className="w-3 h-3" strokeWidth={2.5} />}
                        </button>
                        <span className={isChecked ? 'line-through text-slate-400' : 'text-slate-700'}>
                          {renderInline(item.text)}
                        </span>
                      </li>
                    );
                  }
                  return (
                    <li key={iIdx} className="flex items-start gap-2.5">
                      <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[#0030FF]/60 shrink-0" />
                      <span>{renderInline(item.text)}</span>
                    </li>
                  );
                })}
              </ul>
            );
          case 'ol':
            return (
              <ol key={bIdx} className="space-y-2 list-decimal list-outside pl-5 marker:text-slate-500 marker:font-medium">
                {block.items.map((item, iIdx) => (
                  <li key={iIdx} className="pl-1">
                    {renderInline(item)}
                  </li>
                ))}
              </ol>
            );
          case 'p':
          default:
            return (
              <p key={bIdx} className="text-slate-700">
                {renderInline(block.text)}
              </p>
            );
        }
      })}
    </div>
  );
};
