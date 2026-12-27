/* eslint-disable react-refresh/only-export-components */
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type { ArticleHeading } from '@/types/content';

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[`*_~]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

export function extractMarkdownHeadings(markdown: string): ArticleHeading[] {
  const headings: ArticleHeading[] = [];
  const lines = markdown.split(/\r?\n/);
  let inCodeFence = false;

  for (const line of lines) {
    if (line.trim().startsWith('```')) {
      inCodeFence = !inCodeFence;
      continue;
    }
    if (inCodeFence) continue;

    const h2 = line.match(/^##\s+(.+)$/);
    if (h2) {
      const text = h2[1].trim().replace(/[`*]/g, '');
      headings.push({ id: slugifyHeading(text), text, level: 2 });
      continue;
    }
    const h3 = line.match(/^###\s+(.+)$/);
    if (h3) {
      const text = h3[1].trim().replace(/[`*]/g, '');
      headings.push({ id: slugifyHeading(text), text, level: 3 });
    }
  }

  return headings;
}

function isSafeHref(href: string): boolean {
  const trimmed = href.trim();
  return (
    trimmed.startsWith('/') ||
    trimmed.startsWith('#') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('mailto:')
  );
}

function resolveAssetSrc(src: string): string {
  const trimmed = src.trim();
  if (trimmed.startsWith('https://') || trimmed.startsWith('http://')) {
    return trimmed;
  }
  const clean = trimmed.replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${clean}`;
}

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const tokens: ReactNode[] = [];
  const pattern =
    /(`[^`]+`)|(\*\*[^*]+\*\*)|(\*[^*]+\*)|(\[([^\]]+)\]\(([^)]+)\))/g;

  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let tokenIdx = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      tokens.push(text.slice(lastIndex, match.index));
    }

    const key = `${keyPrefix}-in-${tokenIdx++}`;

    if (match[1]) {
      // Inline code
      tokens.push(
        <code
          key={key}
          className="border px-1.5 py-0.5 font-mono text-[0.88em]"
          style={{
            borderColor: 'var(--border-subtle)',
            backgroundColor: 'var(--bg-elevated)',
            color: 'var(--ink-primary)',
          }}
        >
          {match[1].slice(1, -1)}
        </code>,
      );
    } else if (match[2]) {
      // Bold (supports nested links, code, and italic)
      tokens.push(
        <strong
          key={key}
          className="font-semibold"
          style={{ color: 'var(--ink-primary)' }}
        >
          {renderInline(match[2].slice(2, -2), key)}
        </strong>,
      );
    } else if (match[3]) {
      // Italic (supports nested links and code)
      tokens.push(<em key={key}>{renderInline(match[3].slice(1, -1), key)}</em>);
    } else if (match[4]) {
      // Link
      const label = renderInline(match[5], key);
      const href = match[6].trim();
      if (!isSafeHref(href)) {
        tokens.push(label);
      } else if (href.startsWith('/')) {
        tokens.push(
          <Link
            key={key}
            to={href}
            className="font-medium underline underline-offset-4 transition-opacity hover:opacity-80"
            style={{ color: 'var(--accent-solar)' }}
          >
            {label}
          </Link>,
        );
      } else {
        const external = href.startsWith('http://') || href.startsWith('https://');
        tokens.push(
          <a
            key={key}
            href={href}
            target={external ? '_blank' : undefined}
            rel={external ? 'noopener noreferrer' : undefined}
            className="font-medium underline underline-offset-4 transition-opacity hover:opacity-80"
            style={{ color: 'var(--accent-solar)' }}
          >
            {label}
          </a>,
        );
      }
    }

    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) {
    tokens.push(text.slice(lastIndex));
  }

  return tokens;
}

interface MarkdownContentProps {
  content: string;
}

/**
 * Zero-dependency, XSS-safe Markdown renderer producing semantic React elements
 * (never uses dangerouslySetInnerHTML). Supports headings, paragraphs, lists,
 * blockquotes, code blocks, images with captions, GFM tables, and safe links.
 */
export function MarkdownContent({ content }: MarkdownContentProps) {
  const lines = content.split(/\r?\n/);
  const blocks: ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    // 1. Fenced Code Block
    if (trimmed.startsWith('```')) {
      const lang = trimmed.slice(3).trim();
      const codeLines: string[] = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i += 1;
      }
      i += 1; // consume closing fence

      blocks.push(
        <div
          key={`code-${i}`}
          className="my-6 overflow-hidden border"
          style={{
            borderColor: 'var(--border-default)',
            backgroundColor: 'var(--bg-inset)',
          }}
        >
          {lang && (
            <div
              className="border-b px-4 py-2 font-mono text-[10.5px] uppercase tracking-[0.14em]"
              style={{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--ink-muted)',
              }}
            >
              {lang}
            </div>
          )}
          <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-[1.65]">
            <code style={{ color: 'var(--ink-primary)' }}>
              {codeLines.join('\n')}
            </code>
          </pre>
        </div>,
      );
      continue;
    }

    // 2. Headings (##, ###, ####)
    const hMatch = line.match(/^(#{2,4})\s+(.+)$/);
    if (hMatch) {
      const level = hMatch[1].length;
      const rawText = hMatch[2].trim();
      const cleanId = slugifyHeading(rawText);

      if (level === 2) {
        blocks.push(
          <h2
            key={`h2-${i}`}
            id={cleanId}
            className="mt-11 mb-4 scroll-mt-24 font-[var(--font-display)] text-2xl font-bold tracking-[-0.03em] sm:text-[28px]"
            style={{ color: 'var(--ink-primary)' }}
          >
            {renderInline(rawText, `h2-${i}`)}
          </h2>,
        );
      } else if (level === 3) {
        blocks.push(
          <h3
            key={`h3-${i}`}
            id={cleanId}
            className="mt-8 mb-3 scroll-mt-24 font-[var(--font-display)] text-xl font-bold tracking-[-0.02em]"
            style={{ color: 'var(--ink-primary)' }}
          >
            {renderInline(rawText, `h3-${i}`)}
          </h3>,
        );
      } else {
        blocks.push(
          <h4
            key={`h4-${i}`}
            id={cleanId}
            className="mt-6 mb-2 scroll-mt-24 font-[var(--font-display)] text-lg font-bold"
            style={{ color: 'var(--ink-primary)' }}
          >
            {renderInline(rawText, `h4-${i}`)}
          </h4>,
        );
      }
      i += 1;
      continue;
    }

    // 3. Standalone Image with optional Caption: ![alt](src "caption")
    const imgMatch = trimmed.match(
      /^!\[([^\]]*)\]\(([^\s)"]+)(?:\s+"([^"]+)")?\)$/,
    );
    if (imgMatch) {
      const [, alt, rawSrc, caption] = imgMatch;
      blocks.push(
        <figure key={`img-${i}`} className="my-7">
          <img
            src={resolveAssetSrc(rawSrc)}
            alt={alt}
            loading="lazy"
            decoding="async"
            className="w-full border object-cover"
            style={{ borderColor: 'var(--border-default)' }}
          />
          {caption && (
            <figcaption
              className="mt-2.5 text-[13px] leading-[1.55]"
              style={{ color: 'var(--ink-muted)' }}
            >
              {caption}
            </figcaption>
          )}
        </figure>,
      );
      i += 1;
      continue;
    }

    // 4. GFM Table
    if (
      trimmed.startsWith('|') &&
      i + 1 < lines.length &&
      /^\s*\|?[\s:-]+\|[\s|:-]*$/.test(lines[i + 1])
    ) {
      const parseRow = (row: string) =>
        row
          .trim()
          .replace(/^\|/, '')
          .replace(/\|$/, '')
          .split('|')
          .map((cell) => cell.trim());

      const headers = parseRow(lines[i]);
      i += 2; // skip header & separator
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(parseRow(lines[i]));
        i += 1;
      }

      blocks.push(
        <div
          key={`tbl-${i}`}
          className="my-6 overflow-x-auto border"
          style={{ borderColor: 'var(--border-default)' }}
        >
          <table className="w-full border-collapse text-left text-[14px]">
            <thead
              style={{
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--ink-primary)',
              }}
            >
              <tr>
                {headers.map((h, hIdx) => (
                  <th
                    key={hIdx}
                    className="border-b px-4 py-3 font-semibold"
                    style={{ borderColor: 'var(--border-default)' }}
                  >
                    {renderInline(h, `th-${i}-${hIdx}`)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rIdx) => (
                <tr
                  key={rIdx}
                  className="border-b last:border-b-0"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className="px-4 py-3 align-top"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      {renderInline(cell, `td-${i}-${rIdx}-${cIdx}`)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    }

    // 5. Blockquote
    if (trimmed.startsWith('>')) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i += 1;
      }
      blocks.push(
        <blockquote
          key={`bq-${i}`}
          className="my-6 border-l-2 py-1 pl-5 text-[15.5px] italic leading-[1.75]"
          style={{
            borderColor: 'var(--accent-solar)',
            color: 'var(--ink-secondary)',
          }}
        >
          {renderInline(quoteLines.join(' '), `bq-${i}`)}
        </blockquote>,
      );
      continue;
    }

    // 6. Unordered List
    if (/^[-*]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ''));
        i += 1;
      }
      blocks.push(
        <ul
          key={`ul-${i}`}
          className="my-5 space-y-2.5 pl-5 list-disc"
          style={{ color: 'var(--ink-secondary)' }}
        >
          {items.map((item, idx) => (
            <li key={idx} className="text-[15.5px] leading-[1.72] pl-1">
              {renderInline(item, `ul-${i}-${idx}`)}
            </li>
          ))}
        </ul>,
      );
      continue;
    }

    // 7. Ordered List
    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ''));
        i += 1;
      }
      blocks.push(
        <ol
          key={`ol-${i}`}
          className="my-5 space-y-2.5 pl-5 list-decimal"
          style={{ color: 'var(--ink-secondary)' }}
        >
          {items.map((item, idx) => (
            <li key={idx} className="text-[15.5px] leading-[1.72] pl-1">
              {renderInline(item, `ol-${i}-${idx}`)}
            </li>
          ))}
        </ol>,
      );
      continue;
    }

    // 8. Paragraph
    const paraLines: string[] = [trimmed];
    i += 1;
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !lines[i].trim().startsWith('#') &&
      !lines[i].trim().startsWith('```') &&
      !lines[i].trim().startsWith('>') &&
      !lines[i].trim().startsWith('|') &&
      !lines[i].trim().startsWith('![') &&
      !/^[-*]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim());
      i += 1;
    }

    blocks.push(
      <p
        key={`p-${i}`}
        className="my-5 text-[16px] leading-[1.8]"
        style={{ color: 'var(--ink-secondary)' }}
      >
        {renderInline(paraLines.join(' '), `p-${i}`)}
      </p>,
    );
  }

  return <div>{blocks}</div>;
}
