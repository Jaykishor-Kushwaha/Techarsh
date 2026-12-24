import { ButtonLink } from '@/components/site/button-link'

export default function NotFound() {
  return (
    <section className="flex min-h-svh items-center bg-navy pt-20">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 lg:px-10">
        <p className="font-mono text-sm font-semibold tracking-widest text-brand-accent">ERROR 404</p>
        <h1 className="max-w-3xl text-balance text-5xl font-extrabold leading-[1.02] text-navy-foreground md:text-7xl">
          This page is out of specification.
        </h1>
        <p className="max-w-xl text-lg leading-relaxed text-navy-foreground/70">
          The page you are looking for has moved or does not exist.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/">Back to Home</ButtonLink>
          <ButtonLink href="/products" variant="outlineLight">View Products</ButtonLink>
        </div>
      </div>
    </section>
  )
}
