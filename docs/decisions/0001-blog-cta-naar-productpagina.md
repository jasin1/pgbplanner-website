# 0001 Inline blog-CTA naar de productpagina, met via

- Date: 2026-12-04
- Status: active
- Besloten door: Jasin

## Context
Zoekverkeer op de blog groeit. Het inline productblok in de artikelen ging naar de aanmelding in de app (besluit 13 november 2026), zolang de productpagina nog niet converteerde. De nieuwe productpagina `/pgb-administratie-software` staat live.

## Decision
- Het inline productblok in een artikel gaat naar `/pgb-administratie-software/?via=<slug-van-het-artikel>`, met de vaste knoptekst **Bekijk hoe het werkt**.
- De sticky balk blijft naar de aanmelding gaan (`app.pgbplanner.nl/registreer`), met **Probeer 21 dagen gratis**.
- De productpagina geeft de `via` uit haar URL door aan al haar aanmeldknoppen. Zonder `via`, of met een ongeldige waarde, zet ze `pgb-administratie-software`. Zo blijft het artikel tot in de app zichtbaar als bron.
- CTA-copy belooft niets wat de app niet kan. Een uurloon heeft in de app geen ingangsdatum, dus een CTA belooft geen uurloonverhoging die vooraf per 1 januari is ingesteld.

Uitwerking: `docs/marketing/blog-product-cta-spec.md` secties 2, 8 en 9; code in `src/lib/analytics.ts` (`productPageVia`).

## Dropped
- Alles naar de productpagina, ook de sticky balk: kost wie al wil aanmelden een extra klik.
- Alleen het beschikkingsartikel naar de productpagina: twee bestemmingen naast elkaar maken de data lastig te vergelijken.
- De homepage als bestemming: daar haakte ongeveer 85% af (besluit 13 november 2026).
