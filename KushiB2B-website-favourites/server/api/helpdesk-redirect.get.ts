import { defineEventHandler, getCookie } from 'h3'

export default defineEventHandler((event) => {
    // Get session ID from cookie
    const sid = getCookie(event, 'sid')

    // Target URL - using the one confirmed in nuxt.config.ts
    const helpdeskUrl = 'https://erp.techinsight-ai.com/helpdesk/tickets'

    // Construct URL with session if available
    // We pass it as query param, assuming ERPNext can read it or we are just passing it along
    // Standard ERPNext might not pick it up from query param automatically without custom app logic,
    // but this is the requested "bring me an idea" implementation.
    // If they are on the same domain/IP, the browser cookie should legally be sent automatically if path is /
    // Since the port is different (8003 vs 8000/3000), cookies might share if domain is IP.
    // Browsers treat different ports as same site for cookies but same-origin policy applies for JS.
    // Cookies are generally port-agnostic unless specific flags are set.

    let redirectUrl = helpdeskUrl
    if (sid) {
        // Appending sid might be useful if the target has a way to consume it,
        // otherwise relies on browser cookie sharing for the IP.
        redirectUrl = `${helpdeskUrl}?sid=${sid}`
    }

    return {
        url: redirectUrl
    }
})
