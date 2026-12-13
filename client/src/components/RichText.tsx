import React from "react";

/**
 * Renders inline backtick-delimited identifiers as styled monospace `<code>` spans
 * so technical symbols and file names never display raw Markdown backtick punctuation.
 */
export function RichText({ text }: { text: string }) {
  if (!text || !text.includes("`")) {
    return <>{text}</>;
  }

  const parts = text.split(/(`[^`]+`)/g);
  return (
    <>
      {parts.map((part, idx) =>
        part.startsWith("`") && part.endsWith("`") && part.length >= 2 ? (
          <code
            key={idx}
            className="font-mono-tabular text-[0.92em] bg-[#efece4] text-[#16161a] px-1 py-[1px] rounded border border-[#ddd6ca]"
          >
            {part.slice(1, -1)}
          </code>
        ) : (
          <React.Fragment key={idx}>{part}</React.Fragment>
        )
      )}
    </>
  );
}
