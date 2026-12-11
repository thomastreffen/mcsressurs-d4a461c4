# Gjenopprett tidligere bekreftede Outlook-koblinger

## Problem (bekreftet)
12 Outlook-avtaler i Ressursplan har fortsatt en jobbkobling, men er lagret som «auto (Previously confirmed)» eller «external» etter en eldre synkfeil. Ny visning stoler ikke på dem, så de vises uten jobb, og neste Outlook-synk kan slette koblingen for godt.

## Steg
1. Stopp tapet først: Outlook-synken skal beholde eksisterende jobbkobling på disse eldre radene (ikke skrive tom kobling), uten å gjøre dem «bekreftet».
2. Lag en skrivebeskyttet liste for superadmin over de 12 radene: montør, dato, Outlook-emne, koblet jobb, og spor av hvem som opprinnelig bekreftet (aktivitetslogg).
3. Thomas går gjennom listen og bekrefter eller avviser hver kobling eksplisitt (auditert). Kun bekreftede får status «bekreftet» igjen.
4. Ingen automatisk massebekreftelse, ingen endring i Outlook, ingen varsler.

## Tekniske detaljer
- outlook-schedule-sync/decideLink: for rader med project_id og match_reason «Previously confirmed» eller match_state «external» med project_id: behold project_id, sett ikke trusted.
- Visning beholder «Fjern feil kobling / Skjul avtale»-regelen (Rune-hendelsen) til raden er eksplisitt bekreftet.
- Regresjonstest: resynk av eldre rad skriver aldri project_id = null.
