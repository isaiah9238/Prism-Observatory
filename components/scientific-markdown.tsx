'use client';

import React from 'react';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

interface ScientificMarkdownProps {
  content: string;
  compact?: boolean;
}

export function ScientificMarkdown({content, compact = false}: ScientificMarkdownProps) {
  if (!content) return null;

  return (
    <div
      className={
        compact
          ? 'text-sm leading-relaxed text-slate-700 dark:text-slate-300 space-y-2'
          : 'text-[15px] leading-[1.7] text-slate-800 dark:text-slate-200 space-y-4 font-serif'
      }
    >
      <Markdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[[rehypeKatex, {output: 'mathml', strict: false}]]}
        components={{
          h1: ({children}) => (
            <h1 className="font-sans text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 pt-4 pb-1 border-b border-slate-200 dark:border-slate-800">
              {children}
            </h1>
          ),
          h2: ({children}) => (
            <h2 className="font-sans text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 pt-5 pb-1.5 border-b border-slate-200/80 dark:border-slate-800/80">
              {children}
            </h2>
          ),
          h3: ({children}) => (
            <h3 className="font-sans text-base font-semibold text-slate-900 dark:text-slate-100 pt-3">
              {children}
            </h3>
          ),
          p: ({children}) => <p className="leading-[1.72] max-w-[76ch]">{children}</p>,
          ul: ({children}) => (
            <ul className="list-disc pl-5 space-y-1.5 max-w-[76ch]">{children}</ul>
          ),
          ol: ({children}) => (
            <ol className="list-decimal pl-5 space-y-1.5 max-w-[76ch]">{children}</ol>
          ),
          li: ({children}) => <li className="leading-relaxed">{children}</li>,
          strong: ({children}) => (
            <strong className="font-semibold text-slate-900 dark:text-white">
              {children}
            </strong>
          ),
          hr: () => <hr className="border-slate-200 dark:border-slate-800 my-6" />,
          blockquote: ({children}) => (
            <blockquote className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 p-4 text-sm text-slate-700 dark:text-slate-300 my-4">
              {children}
            </blockquote>
          ),
          code: ({className, children}) => {
            const isBlock = Boolean(className && className.includes('language-'));
            if (isBlock) {
              return (
                <code className="font-mono text-xs leading-relaxed text-slate-800 dark:text-slate-200">
                  {children}
                </code>
              );
            }
            return (
              <code className="font-mono text-[13px] px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800/90 text-cyan-800 dark:text-cyan-300">
                {children}
              </code>
            );
          },
          pre: ({children}) => (
            <pre className="font-mono text-xs leading-relaxed overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0B0F17] p-4 my-4 text-slate-800 dark:text-slate-200">
              {children}
            </pre>
          ),
          table: ({children}) => (
            <div className="overflow-x-auto my-5 rounded-lg border border-slate-200 dark:border-slate-800">
              <table className="w-full border-collapse text-left font-sans text-xs">
                {children}
              </table>
            </div>
          ),
          thead: ({children}) => (
            <thead className="bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-b border-slate-200 dark:border-slate-800">
              {children}
            </thead>
          ),
          th: ({children}) => (
            <th className="px-3.5 py-2.5 font-semibold whitespace-nowrap">{children}</th>
          ),
          td: ({children}) => (
            <td className="px-3.5 py-2.5 border-t border-slate-200/80 dark:border-slate-800/80 align-top leading-relaxed text-slate-700 dark:text-slate-300">
              {children}
            </td>
          ),
          a: ({href, children}) => (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-700 dark:text-cyan-400 underline underline-offset-2 hover:text-cyan-600 dark:hover:text-cyan-300"
            >
              {children}
            </a>
          ),
        }}
      >
        {content}
      </Markdown>
    </div>
  );
}
