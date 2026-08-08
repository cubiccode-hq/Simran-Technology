import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import {
  Phone,
  Mail,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  User,
  ChevronDown,
} from 'lucide-react'
import { company, locations } from '@/data/company'
import { products } from '@/data/products'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal, StaggerGroup, StaggerItem } from '@/components/ui/Reveal'
import { Button } from '@/components/ui/Button'
import { cn, telHref, waHref } from '@/lib/utils'

const schema = z.object({
  name: z.string().trim().min(2, 'Please enter your name'),
  email: z.string().trim().email('Enter a valid email address'),
  phone: z
    .string()
    .trim()
    .min(7, 'Enter a valid phone number')
    .regex(/^[\d\s+()-]+$/, 'Digits, spaces and + ( ) - only'),
  company: z.string().trim().optional(),
  product: z.string().optional(),
  message: z.string().trim().min(10, 'Tell us a little more (10 characters minimum)'),
})

type FormValues = z.infer<typeof schema>

const channels = [
  {
    icon: Phone,
    label: 'Phone',
    value: company.phone,
    sub: company.contactPerson,
    href: telHref(company.phoneRaw),
  },
  {
    icon: Mail,
    label: 'Email',
    value: company.email,
    href: `mailto:${company.email}`,
  },
]

function Field({
  label,
  error,
  children,
  hint,
}: {
  label: string
  error?: string
  children: React.ReactNode
  hint?: string
}) {
  return (
    <div className="flex flex-col gap-2">
      <label className="tech-label flex items-baseline gap-1.5 text-ink-500">
        {label}
        {hint && <span className="font-normal tracking-normal text-ink-300 normal-case">{hint}</span>}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, height: 0, y: -4 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -4 }}
            transition={{ duration: 0.22 }}
            className="flex items-center gap-1.5 text-[0.8125rem] font-medium text-red-600"
            role="alert"
          >
            <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

const inputBase = [
  'w-full rounded-xl border bg-white px-4 py-3.5 text-[0.9375rem] text-ink-900 outline-none',
  'transition-[border-color,box-shadow] duration-(--duration-hover)',
  'placeholder:text-ink-400 hover:border-ink-950/25',
  'focus:border-azure-600 focus:ring-3 focus:ring-azure-600/15',
].join(' ')

export function Contact() {
  const reduce = !!useReducedMotion()
  const [sent, setSent] = useState<FormValues | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema), mode: 'onBlur' })

  /**
   * There is no backend in this project, so the enquiry is composed into a
   * pre-filled email to the company's published address — nothing is sent
   * anywhere else, and the user stays in control of the send.
   */
  const onSubmit = async (values: FormValues) => {
    const lines = [
      `Name: ${values.name}`,
      values.company ? `Company: ${values.company}` : null,
      `Phone: ${values.phone}`,
      `Email: ${values.email}`,
      values.product ? `Product of interest: ${values.product}` : null,
      '',
      values.message,
    ].filter(Boolean)

    const subject = encodeURIComponent(
      values.product ? `Enquiry — ${values.product}` : `Enquiry — ${company.name}`,
    )
    const body = encodeURIComponent(lines.join('\n'))
    window.location.href = `mailto:${company.email}?subject=${subject}&body=${body}`

    setSent(values)
    reset()
  }

  return (
    <section id="contact" className="relative bg-paper-50 section-y">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(70%_46%_at_20%_8%,rgba(245,160,45,0.12),transparent_60%)]"
      />

      <div className="container-x">
        <SectionHeading
          kicker="Contact us"
          title="Tell us what you need to lift"
          highlight={['lift']}
          description="Share the capacity, span and duty you are working to, and we will come back with a specification."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-8">
          {/* ---------- Form ---------- */}
          <Reveal kind="up" duration={0.8}>
            <div className="panel relative h-full overflow-hidden p-6 sm:p-9">
              {/* Blue band header, as the manual heads each form block */}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-azure-600 via-azure-500 to-brand-500"
              />

              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="flex min-h-104 flex-col items-center justify-center text-center"
                  >
                    <motion.span
                      initial={reduce ? false : { scale: 0.4, rotate: -20 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.1 }}
                      className="grid size-16 place-items-center rounded-full bg-azure-50 text-azure-600"
                    >
                      <CheckCircle2 className="size-8" aria-hidden="true" />
                    </motion.span>
                    <h3 className="mt-6 text-h3">Your email client is opening</h3>
                    <p className="mt-3 max-w-md leading-relaxed text-ink-600">
                      We have composed your enquiry to{' '}
                      <span className="font-medium text-azure-700">{company.email}</span>. If nothing
                      opened, call {company.contactPerson} directly on {company.phone}.
                    </p>
                    <div className="mt-8 flex flex-wrap justify-center gap-3">
                      <Button variant="outline" size="md" onClick={() => setSent(null)}>
                        Send another enquiry
                      </Button>
                      <a
                        href={waHref(
                          company.phoneRaw,
                          `Hello ${company.name}, I would like an enquiry about your cranes.`,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-12 items-center gap-2 rounded-full bg-[#25D366] px-6 font-medium text-[#05300f] transition-transform duration-(--duration-hover) hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-azure-600"
                      >
                        WhatsApp instead
                      </a>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit(onSubmit)}
                    noValidate
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col gap-5"
                  >
                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field label="Your name" error={errors.name?.message}>
                        <input
                          {...register('name')}
                          type="text"
                          autoComplete="name"
                          placeholder="Full name"
                          aria-invalid={!!errors.name}
                          className={cn(
                            inputBase,
                            errors.name ? 'border-red-500' : 'border-ink-950/12',
                          )}
                        />
                      </Field>

                      <Field label="Company" hint="(optional)" error={errors.company?.message}>
                        <input
                          {...register('company')}
                          type="text"
                          autoComplete="organization"
                          placeholder="Organisation"
                          className={cn(inputBase, 'border-ink-950/12')}
                        />
                      </Field>

                      <Field label="Email" error={errors.email?.message}>
                        <input
                          {...register('email')}
                          type="email"
                          autoComplete="email"
                          placeholder="you@company.com"
                          aria-invalid={!!errors.email}
                          className={cn(
                            inputBase,
                            errors.email ? 'border-red-500' : 'border-ink-950/12',
                          )}
                        />
                      </Field>

                      <Field label="Phone" error={errors.phone?.message}>
                        <input
                          {...register('phone')}
                          type="tel"
                          autoComplete="tel"
                          inputMode="tel"
                          placeholder="+91"
                          aria-invalid={!!errors.phone}
                          className={cn(
                            inputBase,
                            'tabular',
                            errors.phone ? 'border-red-500' : 'border-ink-950/12',
                          )}
                        />
                      </Field>
                    </div>

                    <Field label="Product of interest" hint="(optional)">
                      {/* appearance-none strips the native arrow, so one is drawn back in */}
                      <div className="relative">
                        <select
                          {...register('product')}
                          /* A select's intrinsic width is its widest option, which pushed
                             the whole form column past a 320px viewport. */
                          className={cn(
                            inputBase,
                            'min-w-0 appearance-none border-ink-950/12 pr-11 text-ellipsis',
                          )}
                          defaultValue=""
                        >
                          <option value="">Select a product…</option>
                          {products.map((p) => (
                            <option key={p.id} value={p.name}>
                              {p.name}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-ink-400"
                          aria-hidden="true"
                        />
                      </div>
                    </Field>

                    <Field label="Note" error={errors.message?.message}>
                      <textarea
                        {...register('message')}
                        rows={5}
                        placeholder="Capacity, span, height of lift, duty class and site location…"
                        aria-invalid={!!errors.message}
                        className={cn(
                          inputBase,
                          'resize-y',
                          errors.message ? 'border-red-500' : 'border-ink-950/12',
                        )}
                      />
                    </Field>

                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      loading={isSubmitting}
                      className="mt-1 w-full sm:w-auto sm:self-start"
                      icon={<Send className="size-4" />}
                      iconLeading
                    >
                      {isSubmitting ? 'Preparing…' : 'Send enquiry'}
                    </Button>

                    <p className="text-[0.8125rem] leading-relaxed text-ink-400">
                      Submitting opens your email application with the enquiry pre-filled and addressed
                      to {company.email}. Nothing is transmitted from this page.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>

          {/* ---------- Details ---------- */}
          <div className="flex flex-col gap-6">
            <StaggerGroup gap={0.08} className="grid gap-4">
              {channels.map((c) => (
                <StaggerItem key={c.label} kind="right" distance={24} className="min-w-0">
                  <a
                    href={c.href}
                    className="panel panel-lift group relative flex min-w-0 items-center gap-4 overflow-hidden p-5 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-azure-600"
                  >
                    <span aria-hidden="true" className="edge-wipe rounded-t-card" />
                    <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-azure-600/15 bg-azure-50 text-azure-600 transition-all duration-(--duration-ui) group-hover:scale-105 group-hover:bg-azure-600 group-hover:text-white">
                      <c.icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="tech-label block text-brand-800">{c.label}</span>
                      <span className="mt-1 block truncate text-[0.9375rem] font-semibold text-ink-900 transition-colors group-hover:text-azure-700">
                        {c.value}
                      </span>
                      {c.sub && (
                        <span className="mt-0.5 flex items-center gap-1.5 text-[0.8125rem] text-ink-500">
                          <User className="size-3" aria-hidden="true" />
                          {c.sub}
                        </span>
                      )}
                    </span>
                  </a>
                </StaggerItem>
              ))}
            </StaggerGroup>

            {/* Addresses */}
            <StaggerGroup gap={0.08} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {locations.map((loc) => (
                <StaggerItem key={loc.kind} kind="up">
                  <div className="panel h-full p-6 transition-colors duration-(--duration-ui) hover:border-azure-600/30">
                    <span className="inline-flex items-center gap-2 kicker">
                      <MapPin className="size-3.5" aria-hidden="true" />
                      {loc.kind}
                    </span>
                    <address className="mt-3 text-[0.9375rem] leading-relaxed text-ink-700 not-italic">
                      {loc.lines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        `${loc.oneLine}, Karnataka, India`,
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      /* py/-my keeps the 24px touch target without shifting the layout */
                      className="group mt-4 -my-1 inline-flex items-center gap-1.5 py-1 text-[0.8125rem] font-semibold text-azure-600 transition-colors hover:text-azure-700 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-azure-600"
                    >
                      Open in Maps
                      <span
                        aria-hidden="true"
                        className="transition-transform duration-(--duration-hover) group-hover:translate-x-0.5"
                      >
                        →
                      </span>
                    </a>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>

            {/* Direct call band */}
            <Reveal kind="up" delay={0.1}>
              <a
                href={telHref(company.phoneRaw)}
                className="group relative flex items-center justify-between gap-4 overflow-hidden rounded-2xl bg-brand-500 p-6 text-ink-950 elev-glow transition-transform duration-(--duration-ui) hover:scale-[1.015] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-azure-600"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full skew-x-[-20deg] bg-white/35 transition-transform duration-700 group-hover:translate-x-full"
                />
                <span className="relative">
                  <span className="tech-label block opacity-70">Speak to us directly</span>
                  <span className="mt-1 block font-display text-xl font-bold tabular sm:text-2xl">
                    {company.phone}
                  </span>
                </span>
                <span className="relative grid size-12 shrink-0 place-items-center rounded-full bg-ink-950/12 transition-transform duration-(--duration-ui) group-hover:rotate-12">
                  <Phone className="size-5" aria-hidden="true" />
                </span>
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
