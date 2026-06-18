// app/about/page.tsx
export default function AboutPage() {
  return (
    <main className="page-shell">
      <div className="page-inner">
        <div className="mx-auto max-w-3xl px-6 py-10">
          <h1 className="text-2xl md:text-3xl font-semibold">About</h1>
          <p className="mt-4 text-sm text-neutral-400">
            This is your About page. Swap this text for your story, what you care about,
            and how you work.
          </p>
        </div>
      </div>
    </main>
  )
}