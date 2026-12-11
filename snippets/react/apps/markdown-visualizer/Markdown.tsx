import { useMemo } from "react";
import { parseText } from "./parser.ts";

const CURSOR = '<span class="typing-cursor" aria-hidden="true"></span>';

export function Markdown({
  text,
  showCursor = false,
}: {
  text: string;
  showCursor?: boolean;
}) {
  const html = useMemo(() => parseText(text), [text]);
  const content = showCursor
    ? html.replace(/((?:<\/\w+>\s*)*)$/, `${CURSOR}$1`)
    : html;

  return (
    <div className="markdown" dangerouslySetInnerHTML={{ __html: content }} />
  );
}
