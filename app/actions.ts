'use server'

export type InquiryState = {
  status: 'idle' | 'error' | 'received'
  message?: string
  errors?: Record<string, string>
}

const MAX_FILE_BYTES = 10 * 1024 * 1024
const MAX_FILES = 5
const ALLOWED_EXT = ['pdf', 'dwg', 'dxf', 'step', 'stp', 'png', 'jpg', 'jpeg', 'xlsx', 'xls', 'doc', 'docx']
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function field(formData: FormData, name: string, max: number) {
  const value = formData.get(name)
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

export async function submitInquiry(_prev: InquiryState, formData: FormData): Promise<InquiryState> {
  const kind = field(formData, 'kind', 20) === 'quote' ? 'quote' : 'contact'
  const name = field(formData, 'name', 120)
  const email = field(formData, 'email', 200)
  const company = field(formData, 'company', 160)
  const message = field(formData, 'message', 5000)

  const errors: Record<string, string> = {}
  if (name.length < 2) errors.name = 'Please enter your name.'
  if (!EMAIL_RE.test(email)) errors.email = 'Please enter a valid email address.'
  if (kind === 'quote' && company.length < 2) errors.company = 'Please enter your company name.'
  if (message.length < 10) errors.message = 'Please add a few details (at least 10 characters).'

  const files = formData.getAll('files').filter((f): f is File => f instanceof File && f.size > 0)
  if (files.length > MAX_FILES) errors.files = `Attach up to ${MAX_FILES} files.`
  for (const f of files) {
    const ext = f.name.split('.').pop()?.toLowerCase() ?? ''
    if (!ALLOWED_EXT.includes(ext)) errors.files = `${f.name}: unsupported file type.`
    else if (f.size > MAX_FILE_BYTES) errors.files = `${f.name}: exceeds 10 MB.`
  }

  if (Object.keys(errors).length) {
    return { status: 'error', errors, message: 'Please correct the highlighted fields.' }
  }

  // No email or storage service is configured yet, so validated enquiries are not delivered anywhere.
  // Connect an email provider (e.g. Resend) or a database here to deliver submissions.
  return {
    status: 'received',
    message:
      'Your enquiry passed validation. Online submission is not yet connected to an email service — please also email us directly so our team receives it.',
  }
}
