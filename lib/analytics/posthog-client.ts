"use client"

/**
 * Loads posthog-js on demand.
 *
 * The library is the largest script on the site (about 106 KB compressed), so
 * it must not be imported statically: that ships it to every visitor, including
 * those who never accept analytics cookies. Import only the type here.
 */

import type { PostHog } from "posthog-js"

let client: PostHog | null = null
let pending: Promise<PostHog> | null = null

/** Download the library once. Call only after analytics consent. */
export function loadPostHog(): Promise<PostHog> {
  pending ??= import("posthog-js").then(
    (m) => (client = m.default),
    (err) => {
      pending = null // let a later attempt retry after a network failure
      throw err
    },
  )
  return pending
}

/** The client if it has been loaded, otherwise null. */
export function getPostHog(): PostHog | null {
  return client
}
