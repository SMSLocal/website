import {
  A,
  Callout,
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

const SERVER_CODE = `import express from "express"

const app = express()
app.use(express.json())

app.post("/api/order-shipped-sms", async (req, res) => {
  // Look the order up from your own data, using the signed-in user.
  const order = await getOrderForUser(req.user.id, req.body.orderId)
  if (!order) return res.sendStatus(404)

  const params = new URLSearchParams({
    key: process.env.SMSLOCAL_KEY,
    route: "1",
    sender: "ALERTS",
    number: order.phone,
    sms: "Your order has been shipped.", // must match the approved template
    templateid: process.env.SMS_TEMPLATE_ID,
  })

  const response = await fetch("https://app.smslocal.in/api/smsapi?" + params)
  const messageId = await response.text()

  // Save messageId with the order so you can check delivery later.
  await saveMessageId(order.id, messageId)
  res.json({ sent: true })
})`

const CLIENT_CODE = `// In your website or app: call YOUR endpoint, never the SMS API.
await fetch("/api/order-shipped-sms", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ orderId }),
})`

export default function AddSmsToWebsiteAppPost() {
  return (
    <>
      <Lead>
        To add SMS to a website or app, you send a request from your own server to an SMS API when
        something happens, such as an order shipping or a customer logging in. The one rule that
        matters most is to keep that request on your server. This guide walks through the steps
        for an Indian business, with code you can adapt.
      </Lead>

      <H2 id="send-from-your-server">Send from your server, never from the page or app</H2>
      <P>
        An SMS API call needs your API key. Anything in a web page or a mobile app can be read by
        the people who use it, so a key placed there can be copied and used by anyone. Your
        website or app should call an endpoint on your own server, and that endpoint should call
        the SMS API.
      </P>
      <Callout variant="warning" title="Keep the key out of the client">
        Store the key in an environment variable on the server. Do not put it in front-end code,
        in a mobile app, or in a public code repository.
      </Callout>

      <H2 id="what-you-need-first">What you need first</H2>
      <UL>
        <LI>
          <Strong>DLT registration.</Strong> Indian business SMS needs a registered business, a
          sender ID and an approved message template. See our{" "}
          <A href="/blog/dlt-registration-guide/">DLT registration guide</A>.
        </LI>
        <LI>
          <Strong>An approved template for each message.</Strong> The text you send has to match
          it. If templates keep failing, read why{" "}
          <A href="/blog/dlt-template-rejected/">DLT templates get rejected</A>.
        </LI>
        <LI>
          <Strong>The right message type.</Strong> Login codes and order alerts are transactional.
          Offers are promotional. Our{" "}
          <A href="/blog/transactional-sms-india/">transactional SMS guide</A> explains the
          difference.
        </LI>
        <LI>
          <Strong>An API key</Strong> from your SMSLocal account, and the template ID from the DLT
          portal.
        </LI>
      </UL>

      <H2 id="the-flow">The flow in five steps</H2>
      <OL>
        <LI>
          <Strong>Something happens in your product.</Strong> A customer places an order, signs up
          or asks for a code.
        </LI>
        <LI>
          <Strong>Your site or app calls your server.</Strong> It sends only what the server
          needs, such as an order ID.
        </LI>
        <LI>
          <Strong>Your server builds the message.</Strong> It looks up the phone number from your
          own records and uses the approved template text.
        </LI>
        <LI>
          <Strong>Your server calls the SMS API.</Strong> The request carries your key, sender ID,
          the number, the message and the template ID.
        </LI>
        <LI>
          <Strong>You save the result.</Strong> Keep the message ID that comes back so you can
          check delivery later.
        </LI>
      </OL>

      <H2 id="server-example">Example: a server route in Node.js</H2>
      <P>
        This route sends an &ldquo;order shipped&rdquo; message. It uses the same request as our{" "}
        <A href="/developers/sms-api/">SMS API page</A>, a GET request to{" "}
        <InlineCode>https://app.smslocal.in/api/smsapi</InlineCode> with the key, route, sender,
        number, message and template ID. The code is a sample to adapt, so replace the values and
        helper functions with your own.
      </P>
      <pre className="my-6 overflow-x-auto rounded-lg bg-foreground p-4 text-[13px] leading-relaxed text-background">
        <code>{SERVER_CODE}</code>
      </pre>
      <P>
        The server looks up the order for the signed-in user instead of taking a phone number from
        the request. That way a visitor cannot make your system text any number they choose.
      </P>

      <H2 id="calling-it-from-your-site-or-app">Calling it from your site or app</H2>
      <P>The front end only talks to your own route.</P>
      <pre className="my-6 overflow-x-auto rounded-lg bg-foreground p-4 text-[13px] leading-relaxed text-background">
        <code>{CLIENT_CODE}</code>
      </pre>

      <H2 id="protect-your-endpoint">Protect your endpoint</H2>
      <P>
        Every message you send costs credit and reaches a real person, so treat the route like any
        other sensitive action.
      </P>
      <UL>
        <LI>
          <Strong>Require a signed-in user</Strong> where the message relates to their account.
        </LI>
        <LI>
          <Strong>Take values from your own records,</Strong> not from the request. Do not let the
          client set the number or the message text.
        </LI>
        <LI>
          <Strong>Limit how often it can run,</Strong> per user, per phone number and per IP
          address. This matters most for login codes and sign-up forms.
        </LI>
        <LI>
          <Strong>Keep the key out of logs.</Strong> The request carries the key in the web
          address, so avoid logging full request URLs.
        </LI>
      </UL>
      <P>
        For login codes, our{" "}
        <A href="/products/otp-sms/">OTP SMS page</A> has a step-by-step flow that covers creating,
        storing and checking the code.
      </P>

      <H2 id="check-delivery">Check delivery</H2>
      <P>
        The send request returns a message ID. Pass that ID to the delivery report endpoint,{" "}
        <InlineCode>/api/dlrapi</InlineCode>, with your key to see what happened to the message.
        The <A href="/developers/api-docs/">API docs</A> list the parameters.
      </P>

      <H2 id="test-before-launch">Test before you launch</H2>
      <OL>
        <LI>Send a test message to your own phone, using your approved template.</LI>
        <LI>Confirm the text matches the template exactly.</LI>
        <LI>Check the delivery report for that message ID.</LI>
        <LI>Try the route with a signed-out user, to confirm it refuses.</LI>
        <LI>Try sending twice in a row, to confirm your limit works.</LI>
      </OL>

      <BlogInlineCta
        title="Ready to connect SMS to your product?"
        body="Create an SMSLocal account, get your API key and send a test message from your server."
        primary={{ label: "Start your trial", href: "/signup/" }}
      />

      <H2 id="faq">Frequently asked questions</H2>
      <BlogFaq>
        <BlogFaqItem q="Can I call the SMS API directly from my website or mobile app?">
          You should not. The request needs your API key, and code in a page or app can be read by
          its users. Call your own server, and let the server call the API.
        </BlogFaqItem>
        <BlogFaqItem q="Do I need DLT registration to send SMS from my app?">
          Yes, for business SMS in India. You need a registered sender ID and an approved template
          for each message.
        </BlogFaqItem>
        <BlogFaqItem q="Which programming languages can I use?">
          Any language that can make a web request. Our SMS API page shows examples in cURL, PHP,
          Python and Node.js.
        </BlogFaqItem>
        <BlogFaqItem q="How do I know if a message was delivered?">
          Save the message ID returned by the send request and check it with the delivery report
          endpoint.
        </BlogFaqItem>
        <BlogFaqItem q="How do I stop people abusing my SMS form?">
          Require a signed-in user, take the number from your own records, and limit how often each
          user, number and IP address can trigger a message.
        </BlogFaqItem>
      </BlogFaq>
    </>
  )
}
