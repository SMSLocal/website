import {
  A,
  Callout,
  FigureTable,
  H2,
  InlineCode,
  LI,
  Lead,
  OL,
  P,
  Strong,
  UL,
} from "@/components/blog/blog-prose"
import { BlogFaq, BlogFaqItem } from "@/components/blog/blog-faq"
import { BlogInlineCta } from "@/components/blog/blog-cta"

export default function DltTemplateRejectedPost() {
  return (
    <>
      <Lead>
        A DLT template can fail in two places. It can be rejected when you register it, or it can
        be approved and then fail later, when a message you send does not match it. The fixes are
        different. This guide covers both, using TRAI&apos;s own directions, and shows how to
        write a template that passes.
      </Lead>
      <P>
        If you have not registered your business, headers or consent yet, start with our{" "}
        <A href="/blog/dlt-registration-guide/">DLT registration guide</A>. This page is only
        about content templates.
      </P>

      <H2 id="two-kinds-of-template-failure">Two kinds of template failure</H2>
      <FigureTable
        columns={["", "Rejected at registration", "Fails when you send"]}
        rows={[
          [
            <Strong key="w">When</Strong>,
            "You submit a new template on the DLT portal",
            "A message goes out using an approved template",
          ],
          [
            <Strong key="s">What you see</Strong>,
            "A rejection notice on the portal",
            "Messages not delivered, or failures in your delivery report",
          ],
          [
            <Strong key="f">Usual cause</Strong>,
            "The template breaks a rule on variables, links or content",
            "The sent text or a variable value does not match the template",
          ],
        ]}
      />

      <H2 id="why-templates-are-rejected">Why templates are rejected at registration</H2>
      <P>
        TRAI&apos;s directions to telecom operators set the rules that reviewers check. These are
        the causes that follow from them.
      </P>
      <OL>
        <LI>
          <Strong>Too many variables.</Strong> TRAI told operators to limit a template to two
          variables. A third can be allowed with recorded reasons, and more than three only in
          special cases, on a written request from the sender with proper justification.
        </LI>
        <LI>
          <Strong>Variables placed side by side.</Strong> Variables must not touch each other or
          be separated only by a space, a comma or another special character. Put real words
          between them.
        </LI>
        <LI>
          <Strong>Untagged variables.</Strong> Since TRAI&apos;s direction of 18 November 2025,
          every variable in a new SMS template must be tagged with its type. A plain{" "}
          <InlineCode>{"{#var#}"}</InlineCode> no longer says enough.
        </LI>
        <LI>
          <Strong>Links and numbers that are not registered.</Strong> TRAI requires that only
          whitelisted URLs, app links, OTT links and callback numbers appear in a template.
          Register each one on the portal first.
        </LI>
        <LI>
          <Strong>The wrong template type.</Strong> A promotional message submitted as
          transactional is a common mistake. TRAI treats a message that mixes promotional content
          into a transactional or service message as promotional as a whole.
        </LI>
      </OL>
      <Callout variant="tip" title="Read the rejection notice">
        The portal usually shows a reason. Fix that exact point before you resubmit, because
        repeated rejections for the same fault cost you time.
      </Callout>

      <H2 id="how-variable-tags-work">How variable tags work</H2>
      <P>
        The 2025 direction lists six tags. Each tag says what the variable may contain, and the
        operator checks the value against it.
      </P>
      <FigureTable
        columns={["Tag", "Use it for", "What is checked"]}
        rows={[
          [<InlineCode key="n">#number#</InlineCode>, "An OTP, amount or other number", "Digits only, no letters or symbols"],
          [<InlineCode key="u">#url#</InlineCode>, "A web link", "Must match a link you registered"],
          [<InlineCode key="o">#urlott#</InlineCode>, "An app download or OTT link", "Must match a link you registered"],
          [<InlineCode key="c">#cbn#</InlineCode>, "A callback phone number", "Must match a number you registered"],
          [<InlineCode key="e">#email#</InlineCode>, "An email address", "Must be a valid email"],
          [<InlineCode key="a">#alphanumeric#</InlineCode>, "A booking or ticket ID", "Letters and numbers, up to 40 characters"],
        ]}
        caption="From Annexure I of TRAI's direction of 18 November 2025. The direction also lists #numeric# as an alternative to #number#. Check how your DLT portal asks you to enter each tag."
      />
      <P>
        Choose the narrowest tag that fits. A variable that holds an order ID with letters in it
        cannot use <InlineCode>#number#</InlineCode>.
      </P>

      <H2 id="writing-a-template-that-passes">Writing a template that passes</H2>
      <UL>
        <LI>
          <Strong>One purpose per template.</Strong> Keep a login OTP template separate from an
          order update template.
        </LI>
        <LI>
          <Strong>Fixed words around variables.</Strong> Write the message so each variable sits
          between plain words, such as &ldquo;Your OTP is #number#. Do not share it.&rdquo;
        </LI>
        <LI>
          <Strong>Variables hold values, not sentences.</Strong> Use them for codes, amounts, names
          and IDs.
        </LI>
        <LI>
          <Strong>Register links before the template.</Strong> Add your domain or app link on the
          portal, then use the matching link tag.
        </LI>
        <LI>
          <Strong>No offers in transactional templates.</Strong> Put promotions in a promotional
          template. See our{" "}
          <A href="/blog/transactional-sms-india/">transactional SMS guide</A> for how the types
          differ.
        </LI>
      </UL>
      <P>The example above is illustrative. Use the wording that your own messages need.</P>

      <H2 id="when-approved-templates-fail-at-sending">When an approved template fails at sending</H2>
      <P>
        Approval is not the end. Each message is checked against the registered template and its
        variable tags as it goes out. TRAI&apos;s direction allowed a 60-day logging period from
        the start of tag checking, when failing messages were still delivered but logged as
        faults. After that period, a message that fails the check is to be rejected outright and
        not delivered. Operators also identify senders with fault messages and tell them what to
        correct.
      </P>
      <P>Common causes:</P>
      <UL>
        <LI>The sent text differs from the registered text, even by a word.</LI>
        <LI>A variable value does not fit its tag, such as letters in a number field.</LI>
        <LI>A link or callback number in the message was never registered.</LI>
        <LI>The wrong template ID was sent with the message.</LI>
      </UL>
      <P>
        To fix it, compare a failed message with the template word for word, check each variable
        value against its tag, and make sure every link and number is registered. Your SMS
        platform&apos;s delivery report should show which messages failed. Operators apply these
        checks on their own timelines, so ask your platform what applies to your account.
      </P>

      <H2 id="quick-checklist">Quick checklist before you submit</H2>
      <OL>
        <LI>Two variables if you can, and a written reason if you need more.</LI>
        <LI>Plain words between every pair of variables.</LI>
        <LI>A tag on every variable, chosen to match its content.</LI>
        <LI>Every link and callback number already registered.</LI>
        <LI>The right template type for the content.</LI>
        <LI>The final text kept exactly as registered when you send.</LI>
      </OL>

      <BlogInlineCta
        title="Want help getting templates approved?"
        body="SMSLocal's bulk SMS and OTP pages explain how sending works with DLT templates. Start a trial to try it."
        primary={{ label: "Start your trial", href: "/signup/" }}
      />

      <H2 id="faq">Frequently asked questions</H2>
      <BlogFaq>
        <BlogFaqItem q="Why was my DLT template rejected?">
          The portal normally shows the reason. Common causes are too many variables, variables
          placed next to each other, untagged variables, links or numbers that are not registered,
          or the wrong template type.
        </BlogFaqItem>
        <BlogFaqItem q="How many variables can a DLT template have?">
          TRAI told operators to limit templates to two variables, with a third allowed for
          recorded reasons. More than three is allowed only in special cases, on a written request
          from the sender with justification.
        </BlogFaqItem>
        <BlogFaqItem q="Can two variables be next to each other?">
          No. TRAI told operators that variables must be non-contiguous and not separated only by a
          space, comma or other special character.
        </BlogFaqItem>
        <BlogFaqItem q="What are DLT variable tags?">
          Labels such as #number#, #url#, #cbn#, #email# and #alphanumeric# that say what each
          variable may contain. TRAI&apos;s direction of 18 November 2025 requires them.
        </BlogFaqItem>
        <BlogFaqItem q="Why do my messages fail when the template is approved?">
          The sent message must match the template, and each variable value must fit its tag.
          Check the text, the values, the links and the template ID.
        </BlogFaqItem>
      </BlogFaq>
    </>
  )
}
