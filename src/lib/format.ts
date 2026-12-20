import { marked } from 'marked'
import DOMPurify from 'dompurify'

marked.setOptions({ breaks: true, gfm: true })

// Replies can be steered by text inside a PDF, so only plain markdown output is
// allowed. Anything that loads a URL by itself (images, media, CSS) would let a
// malicious document send chat or document text to another server.
const SANITIZE_OPTIONS = {
	ALLOWED_TAGS: [
		'a', 'blockquote', 'br', 'button', 'code', 'del', 'div', 'em', 'h1', 'h2', 'h3', 'h4',
		'h5', 'h6', 'hr', 'input', 'li', 'ol', 'p', 'pre', 'span', 'strong', 'sub', 'sup',
		'table', 'tbody', 'td', 'th', 'thead', 'tr', 'ul',
	],
	ALLOWED_ATTR: ['align', 'checked', 'class', 'disabled', 'href', 'start', 'title', 'type'],
}

/** Wrap every <table> in a horizontally-scrollable container so wide tables
 *  scroll inside the chat bubble instead of overflowing the panel. */
function wrapTables(html: string): string {
	return html.replace(
		/<table(\s[^>]*)?>([\s\S]*?)<\/table>/g,
		(_m, attrs = '', inner) => `<div class="md-table-scroll"><table${attrs}>${inner}</table></div>`,
	)
}

export function formatMessage(text: string | null | undefined): string {
	if (!text) return ''
	const html = marked.parse(text, { async: false }) as string
	const wrapped = wrapTables(html)
	return DOMPurify.sanitize(wrapped, SANITIZE_OPTIONS)
}
