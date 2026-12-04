const measurementId = "G-58R97GY17G";

export const analyticsScripts = [
  {
    children: `
      window.dataLayer = window.dataLayer || [];
      function gtag() { window.dataLayer.push(arguments); }
      gtag('js', new Date());
      gtag('config', '${measurementId}');
    `,
  },
  {
    async: true,
    src: `https://www.googletagmanager.com/gtag/js?id=${measurementId}`,
  },
];

type ContactEvent = "click_whatsapp" | "click_telefone" | "click_como_chegar";

declare global {
  interface Window {
    gtag?: (command: "event", event: ContactEvent) => void;
  }
}

export function trackContactClick(event: MouseEvent) {
  if (event.defaultPrevented || !(event.target instanceof Element)) return;

  const link = event.target.closest("a[href]");
  if (!(link instanceof HTMLAnchorElement)) return;

  if (link.protocol === "tel:") {
    window.gtag?.("event", "click_telefone");
  } else if (link.hostname === "wa.me" || link.hostname === "api.whatsapp.com") {
    window.gtag?.("event", "click_whatsapp");
  } else if (
    (link.hostname === "www.google.com" && link.pathname.startsWith("/maps/")) ||
    link.hostname === "maps.app.goo.gl"
  ) {
    window.gtag?.("event", "click_como_chegar");
  }
}
