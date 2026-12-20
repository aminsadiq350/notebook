export function geminiUrl(model: string): string {
	return `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
		model,
	)}:streamGenerateContent?alt=sse`
}

/** The key goes in a header because URLs end up in logs and browser tooling. */
export function geminiHeaders(apiKey: string): HeadersInit {
	return { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey }
}
