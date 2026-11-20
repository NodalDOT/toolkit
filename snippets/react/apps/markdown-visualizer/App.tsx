import { useMemo } from 'react'
import {MOCK_DATA} from './data.ts'
import { parseText } from './parser.ts'
function escapeHTMLAmpersand(text?: string): string {
    return text?.replace(/&/g, '&amp;') ?? ''
}
function sanitize(markdown: string) {
    const parser = new DOMParser();
    try {
        const result = parser.parseFromString(
            `<section>${escapeHTMLAmpersand(markdown)}</section>`,
            'text/html'
        )
        const error = result.querySelector('parseerror');
        if (error) {
            return markdown ?? ''
        } else {
            return result.firstElementChild?.textContent ?? ''
        }
    } catch {
        return markdown;
    }
}
interface MarkdownProps {
  text: string;
}

const Markdown = ({ text }:MarkdownProps) => {
  const html = useMemo(() => parseText(sanitize(text)), [text])
  return <>
    <div className='markdown' dangerouslySetInnerHTML={{__html : html}}/>
  </>
}


export const App = () => {
  return <p>
    <main className="snippet">
      <Markdown text={MOCK_DATA} />
    </main>
  </p>
}
