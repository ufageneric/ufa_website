import katex from "katex";
import Image from "next/image";
import type { Block } from "../../data/research";

const MATH = /\\\((.+?)\\\)|\$([^$]*[\\^_][^$]*)\$/g;

function unescape(text: string) {
  return text.replace(/&gt;/g, ">").replace(/&lt;/g, "<").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
}

function withMath(html: string) {
  return html.replace(MATH, (_, paren: string | undefined, dollar: string | undefined) =>
    katex.renderToString(unescape(paren ?? dollar ?? ""), { throwOnError: false }),
  );
}

function plain(html: string) {
  return unescape(html.replace(/<[^>]+>/g, "")).trim();
}

export function headingId(html: string) {
  return plain(html)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function outline(blocks: Block[]) {
  return blocks.flatMap((block) =>
    block.t === "h2" ? [{ id: headingId(block.html), label: plain(block.html) }] : [],
  );
}

function Html({ as: Tag = "p", html, className }: { as?: "p" | "h2" | "h3" | "li" | "span" | "td" | "th"; html: string; className?: string }) {
  return <Tag className={className} dangerouslySetInnerHTML={{ __html: withMath(html) }} />;
}

type Group =
  | { kind: "block"; block: Block; compact: boolean }
  | { kind: "list"; ordered: boolean; items: string[]; compact: boolean }
  | { kind: "abstract"; blocks: Block[] };

const backMatter = ["Footnotes", "References"];

function group(blocks: Block[]) {
  const groups: Group[] = [];
  let section = "";
  for (const block of blocks) {
    if (block.t === "h2") section = plain(block.html);
    const compact = backMatter.includes(section) && block.t !== "h2";
    const last = groups.at(-1);
    if (section === "Abstract" && block.t !== "h2") {
      if (last?.kind === "abstract") last.blocks.push(block);
      else groups.push({ kind: "abstract", blocks: [block] });
      continue;
    }
    if (block.t === "li") {
      const ordered = block.list === "ol";
      if (last?.kind === "list" && last.ordered === ordered) last.items.push(block.html);
      else groups.push({ kind: "list", ordered, items: [block.html], compact });
      continue;
    }
    groups.push({ kind: "block", block, compact });
  }
  return groups;
}

const prose = "text-[1.0625rem] leading-8 text-foreground/85";
const small = "text-sm leading-7 text-muted";

function renderBlock(block: Block, compact: boolean, key: number) {
  const text = compact ? small : prose;
  switch (block.t) {
    case "h2":
      return (
        <h2
          key={key}
          id={headingId(block.html)}
          className="mt-20 scroll-mt-28 border-t border-line pt-10 font-serif text-3xl leading-tight tracking-[0.004em] first:mt-0 sm:text-[2.1rem] first:border-0 first:pt-0"
          dangerouslySetInnerHTML={{ __html: withMath(block.html) }}
        />
      );
    case "h3":
      return <Html key={key} as="h3" html={block.html} className="mt-12 font-serif text-[1.45rem] leading-snug" />;
    case "fig":
      return <Html key={key} html={block.html} className="eyebrow mt-14 uppercase text-muted" />;
    case "caption":
      return <Html key={key} html={block.html} className="mt-4 text-sm leading-6 text-muted" />;
    case "source":
      return <Html key={key} html={block.html} className="mt-14 border-t border-line pt-6 text-sm italic leading-7 text-muted" />;
    case "quote":
      return (
        <blockquote key={key} className="my-10 border-l-2 border-accent pl-6 font-serif text-2xl leading-snug">
          <Html as="span" html={block.html} />
        </blockquote>
      );
    case "eq":
      return (
        <div key={key} className="my-8 flex items-center gap-6 border-y border-line py-5">
          <div
            className="min-w-0 flex-1 overflow-x-auto text-center"
            dangerouslySetInnerHTML={{
              __html: katex.renderToString(block.tex, { displayMode: true, throwOnError: false }),
            }}
          />
          <span className="shrink-0 font-mono text-xs text-muted">({block.n})</span>
        </div>
      );
    case "img":
      return (
        <figure key={key} className="mt-6 border border-line bg-white p-3 sm:p-5">
          <Image
            src={block.src}
            width={block.width}
            height={block.height}
            alt={block.alt}
            sizes="(min-width: 1024px) 720px, 100vw"
            className="h-auto w-full"
          />
        </figure>
      );
    case "table":
      return (
        <div key={key} className="my-10 overflow-x-auto border-y border-foreground">
          <table className="w-full min-w-[34rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-line">
                {block.rows[0].map((cell, index) => (
                  <Html key={index} as="th" html={cell} className="px-3 py-3 text-left font-normal text-muted" />
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.slice(1).map((row, rowIndex) => (
                <tr key={rowIndex} className="border-b border-line last:border-0">
                  {row.map((cell, index) => (
                    <Html key={index} as="td" html={cell} className="px-3 py-3 font-mono text-[13px]" />
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    default:
      return <Html key={key} html={block.html} className={`${text} mt-6`} />;
  }
}

export function ArticleBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="article-body">
      {group(blocks).map((entry, index) => {
        if (entry.kind === "abstract") {
          return (
            <div key={index} className="mt-8 border-l-2 border-accent bg-card p-7 sm:p-9">
              {entry.blocks.map((block, blockIndex) =>
                block.t === "p" ? (
                  <Html
                    key={blockIndex}
                    html={block.html}
                    className={blockIndex === 0 ? "text-[1.0625rem] leading-8" : "mt-4 text-sm leading-7 text-muted"}
                  />
                ) : (
                  renderBlock(block, false, blockIndex)
                ),
              )}
            </div>
          );
        }
        if (entry.kind === "list") {
          const List = entry.ordered ? "ol" : "ul";
          return (
            <List key={index} className={`mt-6 space-y-4 ${entry.compact ? small : prose}`}>
              {entry.items.map((item, itemIndex) => (
                <li key={itemIndex} className="relative pl-6">
                  <span aria-hidden="true" className="absolute left-0 top-[0.8em] h-px w-3 bg-accent" />
                  <Html as="span" html={item} />
                </li>
              ))}
            </List>
          );
        }
        return renderBlock(entry.block, entry.compact, index);
      })}
    </div>
  );
}
