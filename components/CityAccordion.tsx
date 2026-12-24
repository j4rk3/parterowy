import type { CityLayout } from '@/lib/cities'

type Item = { title: string; content: string | string[] } // string[] = lista punktów

const summaryBase =
  'flex cursor-pointer list-none items-center gap-4 text-left text-sm font-medium [&::-webkit-details-marker]:hidden'

function Plus({ className = '' }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`ml-auto shrink-0 transition-transform duration-200 group-open:rotate-45 ${className}`}
    >
      +
    </span>
  )
}

function Chevron() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="ml-auto h-5 w-5 shrink-0 text-gray-500 transition-transform duration-200 group-open:rotate-180"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}

function Content({ content, className }: { content: Item['content']; className: string }) {
  if (typeof content === 'string') return <p className={className}>{content}</p>
  return (
    <div className={className}>
      <ul className="list-disc space-y-2 pl-5">
        {content.map((text) => (
          <li key={text}>{text}</li>
        ))}
      </ul>
    </div>
  )
}

// Rozwijane teksty na stronach miast, w czterech wyglądach.
// <details> działa bez JavaScriptu, a ukryty tekst jest w HTML, więc widzi go też Google.
export default function CityAccordion({
  items,
  variant,
  open = false,
}: {
  items: Item[]
  variant: CityLayout
  /** Od razu rozwinięte */
  open?: boolean
}) {
  if (variant === 'karty') {
    return (
      <div className="space-y-3">
        {items.map((item) => (
          <details key={item.title} open={open} className="group rounded-2xl bg-gray-100 open:bg-gray-50">
            <summary className={`${summaryBase} px-5 py-4 text-gray-900`}>
              {item.title}
              <Chevron />
            </summary>
            <Content content={item.content} className="px-5 pb-5 text-sm leading-relaxed text-gray-600" />
          </details>
        ))}
      </div>
    )
  }

  if (variant === 'ciemny') {
    return (
      <div className="divide-y divide-white/15 border-y border-white/15">
        {items.map((item) => (
          <details key={item.title} open={open} className="group">
            <summary className={`${summaryBase} py-5 text-white`}>
              {item.title}
              <Plus className="text-xl text-white/60" />
            </summary>
            <Content content={item.content} className="pb-6 text-sm leading-relaxed text-white/70" />
          </details>
        ))}
      </div>
    )
  }

  if (variant === 'siatka') {
    return (
      <div className="space-y-4">
        {items.map((item) => (
          <details
            key={item.title}
            open={open}
            className="group border-l-4 border-gray-200 pl-5 transition-colors open:border-gray-900"
          >
            <summary className={`${summaryBase} py-3 text-gray-900`}>
              {item.title}
              <span
                aria-hidden="true"
                className="ml-auto flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gray-300 text-gray-600 transition-transform duration-200 group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <Content content={item.content} className="pb-3 text-sm leading-relaxed text-gray-600" />
          </details>
        ))}
      </div>
    )
  }

  return (
    <div>
      {items.map((item) => (
        <details key={item.title} open={open} className="group border-b border-gray-200">
          <summary className={`${summaryBase} py-4 text-gray-900`}>
            {item.title}
            <Plus className="text-gray-400" />
          </summary>
          <Content content={item.content} className="pb-4 text-sm leading-relaxed text-gray-500" />
        </details>
      ))}
    </div>
  )
}
