
type TextPatternReplacer = ((content: string, ...groupMatch: string[]) => string) | string
type TextPatternTuple = [RegExp, TextPatternReplacer]



const LINK: TextPatternTuple = [/(^|[^!])\[([^[]+)\]\(([^)]+)\)/g, '$1<a href="$3">$2</a>']


const HEADING_H6: TextPatternTuple = [/^#{6}\s?([^\n]+)/gm, '<p>$1</p>']


const HEADING_H5: TextPatternTuple = [/^#{5}\s?([^\n]+)/gm, '<h5>$1</h5>']

const HEADING_H4: TextPatternTuple = [/^#{4}\s?([^\n]+)/gm, '<h4>$1</h4>']

const HEADING_H3: TextPatternTuple = [/^#{3}\s?([^\n]+)/gm, '<h3>$1</h3>']

const HEADING_H2:TextPatternTuple = [/^#{2}\s?([^\n]+)/gm, '<h2>$1</h2>']

const HEADING_H1: TextPatternTuple = [/^#{1}\s?([^\n]+)/gm, '<h1>$1</h1>']

const PARAGRAPH: TextPatternTuple = [
    /^(?!#)(?!.*<\/?(ul|ol|img|h1|h2|p|table|tr|th|td|pre|code)>)(.*\S.*)$/gm,
    '<p>$&</p>',
]

const BOLD: TextPatternTuple = [/\*\*(.+?)\*\*/g, '<b>$1</b>']
const ITALIC: TextPatternTuple = [/\*(.+?)\*/g, '<i>$1</i>']

const STRIKETHROUGH: TextPatternTuple = [/~~\s?([^\n]+?)~~/g, '<s>$1</s>']

const UNORDERED_LIST: TextPatternTuple = [
    /(?:^|\r?\n)(?![^\r\n]*<[^>]*>)([ \t]*[-+][ \t].*(?:\r?\n[ \t]*[-+][ \t].*)*)/g,
    (_: string, list: string) => {
        const items = list.split(/\r?\n/).map(
            line => `<li>${line.replace(/^[ \t]*[-+][ \t]+/, '')}</li>`
        ).join('');
        return `\n<ul>${items}</ul>`
    },
]


const ORDERED_LIST: TextPatternTuple = [
    /(?:^|\n)(?![^\n]*<[^>]*>)(\s*[0-9]+\.\s.*)+/g,
    (fullMatch: string) => {
        const items = fullMatch
            .trim()
            .split('\n')
            .reduce((acc, next) => acc + '<li>' + next.substring(next.indexOf('.') + 2) + '</li>', '')
        return `\n<ol>${items}</ol>`
    },
]


const TABLE: TextPatternTuple = [
    /^(\|.+\|\r?\n)(\|[-:| ]+\|\r?\n)((?:\|.*\|\r?\n?)*)/gm,
    (_: string, header: string, __: string, rows: string) => {
        const filterEmpty = (str: string) => Boolean(str.trim())
        const xmlHeaders: string = header
            .split('|')
            .filter(filterEmpty)
            .map(h => `<th>${h.trim()}</th>`)
            .join('');
        const xmlRows: string = rows
            .split('\n')
            .filter(Boolean)
            .map((row) => {
                const cells = row.split('|')
                    .filter(filterEmpty)
                    .map(c => `<td>${c.trim()}</td>`)
                    .join('');
                return `<tr>${cells}</tr>`
            }).join('');
        return `<table><thead><tr>${xmlHeaders}</tr></thead><tbody>${xmlRows}</tbody></table>\n`;
    },
]


class TextPattern {
    constructor(
        public regexp: RegExp,
        public replacer: TextPatternReplacer
    ) {
    }

    apply(source: string) {
        return typeof this.replacer === "string"
            ? source.replace(this.regexp, this.replacer)
            : source.replace(this.regexp, this.replacer);
    }
}

class TextRule {
    constructor(
        public name: string,
        public patterns: TextPattern[]
    ) {
    }

    apply(source: string) {
        let result = source;
        for (const pattern of this.patterns) {
            result = pattern.apply(result);
        }
        return result;
    }
}


export const RICH_TEXT_RULES: Array<TextRule> = [
    new TextRule(
        'links',
        [new TextPattern(...LINK)]
    ),
    new TextRule(
        'Headings',
        [
            new TextPattern(...HEADING_H6),
            new TextPattern(...HEADING_H5),
            new TextPattern(...HEADING_H4),
            new TextPattern(...HEADING_H3),
            new TextPattern(...HEADING_H2),
            new TextPattern(...HEADING_H1)
        ]
    ),
    new TextRule(
        'table',
        [new TextPattern(...TABLE)]
    ),
    new TextRule(
        'lists',
        [
            new TextPattern(...UNORDERED_LIST),
            new TextPattern(...ORDERED_LIST),
        ]
    ),
    new TextRule(
        'paragraphs',
        [
            new TextPattern(...PARAGRAPH),
        ]
    ),
    new TextRule(
        'formatting',
        [
            new TextPattern(...BOLD),
            new TextPattern(...STRIKETHROUGH),
            new TextPattern(...ITALIC),
        ]
    ),
]

export function parseText(source: string, rules: TextRule[] = RICH_TEXT_RULES) {
    return rules
        .reduce((text, next) => next.apply(text), source);
}
