'use client'

import { useId, useRef, useState } from 'react'
import { CheckCircle2, FileText, Info, Upload, X } from 'lucide-react'
import { validateInquiry, type InquiryState } from '@/app/actions'
import { company } from '@/lib/site'
import { products } from '@/lib/products'
import { cn } from '@/lib/utils'
import { buttonClass } from './button-link'

const initial: InquiryState = { status: 'idle' }
const inputClass =
  'h-12 w-full rounded-sm border border-input bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/30 aria-invalid:border-destructive'

function Field({
  label,
  name,
  error,
  required,
  children,
  className,
}: {
  label: string
  name: string
  error?: string
  required?: boolean
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <label htmlFor={name} className="text-xs font-semibold uppercase tracking-[0.14em] text-navy">
        {label}
        {required && <span className="text-primary"> *</span>}
      </label>
      {children}
      {error && (
        <p id={`${name}-error`} className="text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}

export function InquiryForm({
  kind = 'quote',
  defaultProduct,
  defaultCategory,
}: {
  kind?: 'quote' | 'contact'
  defaultProduct?: string
  defaultCategory?: 'core' | 'springs'
}) {
  const [state, setState] = useState<InquiryState>(initial)
  const [mailtoHref, setMailtoHref] = useState<string | null>(null)
  const [files, setFiles] = useState<File[]>([])
  const [dragging, setDragging] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const uid = useId()
  const e = state.errors ?? {}

  const syncInput = (next: File[]) => {
    setFiles(next)
    if (inputRef.current) {
      const dt = new DataTransfer()
      next.forEach((f) => dt.items.add(f))
      inputRef.current.files = dt.files
    }
  }

  const addFiles = (list: FileList | null) => {
    if (!list) return
    syncInput([...files, ...Array.from(list)].slice(0, 5))
  }

  const id = (n: string) => `${uid}-${n}`

  return (
    <form
      className="flex flex-col gap-6"
      noValidate
      onSubmit={(ev) => {
        ev.preventDefault()
        const data = new FormData(ev.currentTarget)
        const result = validateInquiry(data)
        setState(result)
        if (result.status === 'received') {
          const subject = encodeURIComponent(
            kind === 'quote'
              ? `Quote Request — ${String(data.get('product') || 'Techarsh Products')} (${String(data.get('company') || data.get('name'))})`
              : `Website Enquiry — ${String(data.get('name'))}`,
          )
          const body = encodeURIComponent(
            [
              `Name: ${data.get('name')}`,
              `Email: ${data.get('email')}`,
              data.get('company') ? `Company: ${data.get('company')}` : '',
              data.get('country') ? `Country: ${data.get('country')}` : '',
              data.get('product') ? `Product: ${data.get('product')}` : '',
              data.get('quantity') ? `Quantity: ${data.get('quantity')}` : '',
              files.length ? `Attachments to include: ${files.map((f) => f.name).join(', ')}` : '',
              '',
              String(data.get('message') || ''),
            ]
              .filter(Boolean)
              .join('\n'),
          )
          setMailtoHref(`mailto:${company.salesEmail}?subject=${subject}&body=${body}`)
        } else {
          setMailtoHref(null)
        }
      }}
    >
      <input type="hidden" name="kind" value={kind} />
      <div className="grid gap-6 md:grid-cols-2">
        <Field label="Full name" name={id('name')} error={e.name} required>
          <input id={id('name')} name="name" autoComplete="name" className={inputClass} aria-invalid={!!e.name} aria-describedby={e.name ? `${id('name')}-error` : undefined} />
        </Field>
        <Field label="Business email" name={id('email')} error={e.email} required>
          <input id={id('email')} name="email" type="email" autoComplete="email" className={inputClass} aria-invalid={!!e.email} aria-describedby={e.email ? `${id('email')}-error` : undefined} />
        </Field>
        <Field label="Company" name={id('company')} error={e.company} required={kind === 'quote'}>
          <input id={id('company')} name="company" autoComplete="organization" className={inputClass} aria-invalid={!!e.company} />
        </Field>
        <Field label="Country" name={id('country')}>
          <input id={id('country')} name="country" autoComplete="country-name" className={inputClass} />
        </Field>
        {kind === 'quote' && (
          <>
            <Field label="Product" name={id('product')}>
              <select id={id('product')} name="product" defaultValue={defaultProduct ?? ''} className={inputClass}>
                <option value="">Select a product</option>
                {products.map((p) => (
                  <option key={p.slug} value={p.slug}>
                    {p.name}
                  </option>
                ))}
                <option value="custom">Custom manufacturing</option>
              </select>
            </Field>
            <Field label="Estimated quantity" name={id('quantity')}>
              <input id={id('quantity')} name="quantity" inputMode="numeric" className={inputClass} placeholder="e.g. 40 units" />
            </Field>
          </>
        )}
      </div>

      <Field label={kind === 'quote' ? 'Technical requirements' : 'Message'} name={id('message')} error={e.message} required>
        <textarea
          id={id('message')}
          name="message"
          rows={5}
          className={cn(inputClass, 'h-auto py-3 leading-relaxed')}
          placeholder={
            kind === 'quote'
              ? defaultCategory === 'springs'
                ? 'Spring type, wire diameter, outer diameter, free length / leg angle, material, quantity, delivery location…'
                : 'Panel width, centre distance, number of fins, test pressure, finish, delivery location…'
              : 'How can we help?'
          }
          aria-invalid={!!e.message}
        />
      </Field>

      {kind === 'quote' && (
        <div className="flex flex-col gap-2">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-navy">Drawings & specifications</span>
          <label
            htmlFor={id('files')}
            onDragOver={(ev) => {
              ev.preventDefault()
              setDragging(true)
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(ev) => {
              ev.preventDefault()
              setDragging(false)
              addFiles(ev.dataTransfer.files)
            }}
            className={cn(
              'flex cursor-pointer flex-col items-center gap-3 border border-dashed border-input bg-secondary px-6 py-10 text-center transition-colors',
              dragging && 'border-primary bg-background',
            )}
          >
            <Upload className="size-6 text-primary" aria-hidden />
            <span className="text-sm font-medium text-navy">Drop files here or click to browse</span>
            <span className="text-xs text-muted-foreground">PDF, DWG, DXF, STEP, images or Office files — up to 5 files, 10 MB each</span>
          </label>
          <input
            ref={inputRef}
            id={id('files')}
            name="files"
            type="file"
            multiple
            accept=".pdf,.dwg,.dxf,.step,.stp,.png,.jpg,.jpeg,.xlsx,.xls,.doc,.docx"
            className="sr-only"
            onChange={(ev) => addFiles(ev.target.files)}
          />
          {files.length > 0 && (
            <ul className="flex flex-col divide-y divide-border border border-border">
              {files.map((f, i) => (
                <li key={f.name + i} className="flex items-center gap-3 px-4 py-3 text-sm">
                  <FileText className="size-4 shrink-0 text-primary" aria-hidden />
                  <span className="flex-1 truncate text-navy">{f.name}</span>
                  <span className="text-xs text-muted-foreground">{(f.size / 1024 / 1024).toFixed(1)} MB</span>
                  <button
                    type="button"
                    aria-label={`Remove ${f.name}`}
                    className="grid size-8 place-items-center text-muted-foreground hover:text-navy"
                    onClick={() => syncInput(files.filter((_, j) => j !== i))}
                  >
                    <X className="size-4" aria-hidden />
                  </button>
                </li>
              ))}
            </ul>
          )}
          {e.files && <p className="text-xs text-destructive">{e.files}</p>}
        </div>
      )}

      <p className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
        <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden />
        <span>
          Online delivery of this form is not yet connected. You can also email{' '}
          <a href={`mailto:${company.salesEmail}`} className="font-medium text-primary underline-offset-2 hover:underline">
            {company.salesEmail}
          </a>
          .
        </span>
      </p>

      <div aria-live="polite">
        {state.status === 'received' && (
          <div className="flex flex-col gap-3 border border-primary/30 bg-secondary p-4 text-sm text-navy">
            <p className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
              <span>{state.message}</span>
            </p>
            {mailtoHref && (
              <a href={mailtoHref} className={buttonClass('navy', 'self-start')}>
                Send via Email
              </a>
            )}
          </div>
        )}
        {state.status === 'error' && <p className="text-sm text-destructive">{state.message}</p>}
      </div>

      <button type="submit" className={buttonClass('primary', 'self-start')}>
        {kind === 'quote' ? 'Submit Request' : 'Send Message'}
      </button>
    </form>
  )
}
