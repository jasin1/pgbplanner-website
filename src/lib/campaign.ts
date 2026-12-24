// Campagne "Mijn pgb in 2027" (docs/marketing/campagnebrief-mijn-pgb-2027.md, sectie 5).
// Van 28 december 2026 tot en met 31 januari 2027 (Europe/Amsterdam) toont de site het
// aanbod van 45 dagen en krijgen alle aanmeldknoppen ?actie=pgb45. Daarna valt alles
// vanzelf terug op 21 dagen, ook op voorgerenderde pagina's, zonder nieuwe release.
//
// Hoe: elke pagina bevat beide teksten. CampaignSwitch.astro zet in <head>, vóór de
// eerste weergave, html[data-campaign="pgb45"] als de campagne loopt; CSS in main.css
// verbergt de tekst die niet past. Zonder JavaScript ziet een bezoeker 21 dagen en
// krijgt de knop geen code: nooit een aanbod dat niet meer geldt.
//
// Code en einddatum moeten gelijk blijven aan de app: src/lib/campaign.ts en migratie
// 20261219100001_bootstrap_account_campaign_trial.sql in pgbplanner-app. De app beslist
// de echte proefduur; deze site toont alleen het aanbod en geeft de code door.

export const CAMPAIGN_CODE = 'pgb45';
export const CAMPAIGN_PARAM = 'actie';
export const CAMPAIGN_STARTS_AT = Date.parse('2026-12-28T00:00:00+01:00');
// Eerste moment waarop het aanbod niet meer geldt (1 februari 2027 00:00 Amsterdam).
export const CAMPAIGN_ENDS_AT = Date.parse('2027-02-01T00:00:00+01:00');

// Alleen buiten de live site (deploy preview, localhost) kan een test de campagne
// aan- of uitzetten met ?campagne=aan of ?campagne=uit; geldt voor de rest van het tabblad.
export const CAMPAIGN_TEST_PARAM = 'campagne';
export const CAMPAIGN_TEST_STORAGE_KEY = 'pgb_campagne_test';
export const LIVE_HOSTS = ['www.pgbplanner.nl', 'pgbplanner.nl'];

const REGISTRATION_SELECTOR = 'a[href^="https://app.pgbplanner.nl/registreer"]';

export function isCampaignActive(): boolean {
  return document.documentElement.dataset.campaign === CAMPAIGN_CODE;
}

// Draait vóór applyUtmsToRegistrationLinks (BaseLayout), die de UTM's erbij zet.
export function applyCampaignToRegistrationLinks(): void {
  if (!isCampaignActive()) return;
  document.querySelectorAll<HTMLAnchorElement>(REGISTRATION_SELECTOR).forEach((el) => {
    try {
      const url = new URL(el.href);
      url.searchParams.set(CAMPAIGN_PARAM, CAMPAIGN_CODE);
      el.href = url.toString();
    } catch {
      // malformed href: leave untouched
    }
  });
}
