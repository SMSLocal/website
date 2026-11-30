import { Children, isValidElement, type ReactNode } from "react"
import { BlogFaqAccordion } from "@/components/blog/blog-faq-accordion"

type FaqEntry = { q: ReactNode; a: ReactNode }
type ItemProps = { q: ReactNode; children: ReactNode }

/**
 * Marker for a single FAQ entry when using the inline child API:
 *
 *   <BlogFaq>
 *     <BlogFaqItem q="Question?">Answer with <A href="…">a link</A>.</BlogFaqItem>
 *   </BlogFaq>
 *
 * It never renders on its own — BlogFaq reads its props.
 */
export function BlogFaqItem(_props: ItemProps): null {
  return null
}

/** The words a reader sees inside a question or answer, as plain text. */
function plainText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node)
  if (Array.isArray(node)) return node.map(plainText).join("")
  if (isValidElement<{ children?: ReactNode }>(node)) return plainText(node.props.children)
  return ""
}

const clean = (node: ReactNode) => plainText(node).replace(/\s+/g, " ").trim()

/**
 * Accordion FAQ for blog posts — same open/close interaction as the home
 * page's FaqSection (components/landing/faq-section.tsx), sized to sit
 * inside the article column. Accepts either an `items` array or a set of
 * <BlogFaqItem> children.
 *
 * This is the only FAQ list an article has: the FAQPage structured data for
 * search engines is built from the same entries, so the two cannot differ.
 * Do not add a second FAQ list anywhere else.
 */
export function BlogFaq({ items, children }: { items?: FaqEntry[]; children?: ReactNode }) {
  const entries: FaqEntry[] =
    items ??
    Children.toArray(children)
      .filter(isValidElement)
      .map((c) => {
        const p = (c as React.ReactElement<ItemProps>).props
        return { q: p.q, a: p.children }
      })

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: entries.map((e) => ({
      "@type": "Question",
      name: clean(e.q),
      acceptedAnswer: { "@type": "Answer", text: clean(e.a) },
    })),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <BlogFaqAccordion entries={entries} />
    </>
  )
}
