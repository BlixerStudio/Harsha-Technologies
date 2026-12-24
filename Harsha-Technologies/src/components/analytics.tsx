"use client";

import Script from "next/script";

// GA4 is configured once by the published Harsha web container.
const GTM_ID = "GTM-PZ7TNJZ2";
// Google Ads account that runs the HT-CALL campaign (925-704-9499)
const ADS_ID = "AW-18050293247";
// "Website call click" conversion action in that account (ID/label)
const CALL_CLICK_CONVERSION = "AW-18050293247/9OsPCPDlzJkdEP-7hp9D";
// "Calls from website visits" conversion. Google swaps the number below for a
// tracking number shown only to visitors who arrive from Google Ads, and
// records each call and its length. The number must match what the site shows.
const PHONE_CALL_CONVERSION = "AW-18050293247/CipgCN6znK0dEP-7hp9D";
const PHONE_DISPLAY_NUMBER = "+91 90634 84335";
export function Analytics() {
  return (
    <>
      {/* Microsoft Clarity */}
      <Script
        id="microsoft-clarity"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "wx08c427si");
          `,
        }}
      />

      {/* Initialise GA4 + Google Ads and set up conversion event listeners */}
      <Script
        id="gtag-init"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.dataLayer.push({'gtm.start': Date.now(), event: 'gtm.js'});
            gtag('js', new Date());

            // Google Ads — links this site to the HT-CALL Ads account
            gtag('config', '${ADS_ID}');

            // Google forwarding number for ad visitors (website call tracking)
            gtag('config', '${PHONE_CALL_CONVERSION}', {
              'phone_conversion_number': '${PHONE_DISPLAY_NUMBER}'
            });

            // Phone click → Google Ads "Website call click" conversion (with label)
            document.addEventListener('click', function(e) {
              var el = e.target && e.target.closest ? e.target.closest('a[href^="tel:"]') : null;
              if (el) {
                gtag('event', 'conversion', { send_to: '${CALL_CLICK_CONVERSION}' });
                gtag('event', 'phone_click', { event_category: 'conversion' });
              }
            });

            // A submitted WhatsApp enquiry opens a chat, not a delivered lead.
            document.addEventListener('submit', function(e) {
              if (e.target.matches('form[data-whatsapp-enquiry]')) {
                gtag('event', 'whatsapp_click', { cta_location: 'contact_form' });
              }
            });

            // WhatsApp click → GA4 event (no Ads conversion action exists for it yet)
            document.addEventListener('click', function(e) {
              var el = e.target && e.target.closest ? e.target.closest('a[href*="wa.me"]') : null;
              if (el) {
                gtag('event', 'whatsapp_click', { event_category: 'conversion' });
              }
            });
          `,
        }}
      />
      <Script src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`} strategy="afterInteractive" />
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${ADS_ID}`} strategy="afterInteractive" />
    </>
  );
}
