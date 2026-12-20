import { describe, it, expect, vi } from 'vitest'

const getDocument = vi.hoisted(() => vi.fn(() => ({ promise: Promise.resolve({}) })))
vi.mock('pdfjs-dist', () => ({ GlobalWorkerOptions: {}, getDocument }))

import { loadPdf } from '@/lib/pdf'

describe('loadPdf', () => {
	it('opens PDFs with eval turned off (CVE-2024-4367)', async () => {
		await loadPdf(new ArrayBuffer(0))
		expect(getDocument).toHaveBeenCalledWith(expect.objectContaining({ isEvalSupported: false }))
	})
})
