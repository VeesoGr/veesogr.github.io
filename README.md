# Veeso website

This repository publishes the static pages for [veeso.gr](https://veeso.gr/).

## Check Google Analytics on the live site

Veeso uses the Google Analytics 4 measurement ID `G-GX6016KEZ3`. To check what your browser sends, open its Network panel in a fresh private window before visiting the site.

1. Open the homepage and choose **Απόρριψη** (decline). Open another page. The browser should make no Google Analytics requests.
2. Choose **Ρυθμίσεις cookies** (cookie settings) in the footer, then **Αποδοχή** (accept). Look for `gtag/js` and a `g/collect` request. The page-view request should contain `tid=G-GX6016KEZ3` and `en=page_view`.
3. Visit another page. The saved choice allows one page view for the new page. To withdraw consent, reopen the footer settings and choose **Απόρριψη**. On the next navigation, no Google Analytics requests should appear.

The preview build and local copies do not send page views to this property.

## Search discovery

Submit [the primary XML sitemap](https://veeso.gr/sitemap.xml) in Google Search Console for the `veeso.gr` domain property. It lists canonical pages that are eligible for indexing. Older WordPress sitemap URLs continue to work for crawlers that already know them. A `lastmod` date records a substantive change to that page.

Visitors can browse the [Greek site map](https://veeso.gr/sitemap.html) by topic. The same canonical pages appear in the [text directory](https://veeso.gr/llms.txt). On service pages, the structured breadcrumb should match the breadcrumb visitors see.

After a release, use URL Inspection on an updated service page. Check that Google can fetch the page and that the selected canonical is the intended HTTPS address. Compare page and query performance over equivalent periods, and allow time for Google to recrawl the updated content.

## Check mobile layout stability

In Chrome DevTools, set the viewport to 344 × 812 pixels, disable the browser cache and select a slow network. Start a Performance recording, reload the energy certificate page (`/energeiaka-pistopoiitika/`) and scroll to the footer while the Inter font is still downloading.

Watch the footer links as the font request finishes. They should stay in place. In the recording, check the Layout shifts track at the time the font arrived. Repeat at 360 pixels wide and with a warm cache.
