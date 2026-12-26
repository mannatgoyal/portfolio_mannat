import React from "react";

/**
 * Renders inline `code` spans and **bold** emphasis cleanly so Markdown
 * punctuation is never displayed literally.
 */
function renderCodeRuns(segment: string, keyPrefix: string) {
  const parts = segment.split(/(`[^`]+`)/g);
  return parts.map((part, idx) =>
    part.startsWith("`") && part.endsWith("`") && part.length >= 2 ? (
      <code
        key={`${keyPrefix}-${idx}`}
        className="font-mono-tabular text-[0.92em] bg-[#efece4] text-[#16161a] px-1 py-[1px] rounded border border-[#ddd6ca]"
      >
        {part.slice(1, -1)}
      </code>
    ) : (
      <React.Fragment key={`${keyPrefix}-${idx}`}>{part}</React.Fragment>
    ),
  );
}

export function RichText({ text }: { text: string }) {
  if (!text || (!text.includes("`") && !text.includes("**"))) {
    return <>{text}</>;
  }

  const boldParts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {boldParts.map((part, idx) =>
        part.startsWith("**") && part.endsWith("**") && part.length >= 4 ? (
          <strong key={`b-${idx}`} className="font-semibold text-[#16161a]">
            {renderCodeRuns(part.slice(2, -2), `b-${idx}`)}
          </strong>
        ) : (
          <React.Fragment key={`t-${idx}`}>
            {renderCodeRuns(part, `t-${idx}`)}
          </React.Fragment>
        ),
      )}
    </>
  );
}
