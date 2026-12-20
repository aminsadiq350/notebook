import { describe, it, expect } from 'vitest'
import { geminiHeaders, geminiUrl } from '@/lib/llm/gemini'

describe('gemini request', () => {
	it('sends the API key in a header, never in the URL', () => {
		expect(geminiUrl('gemini-2.5-flash')).not.toContain('key=')
		expect(geminiHeaders('my-key')).toMatchObject({ 'x-goog-api-key': 'my-key' })
	})
})
