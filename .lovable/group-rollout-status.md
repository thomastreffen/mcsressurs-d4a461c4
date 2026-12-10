# Konsernutrulling – faktisk status 10. desember 2026

Delvis levert. Ingen publisering, ekte import, invitasjoner, jobb-/kalenderendringer eller endringer av eksisterende personers rettigheter er utført.

## Verifiserte funn
- `EmployeeImport.tsx` brukte aktivt selskap, uten per-person organisasjonsvalg. `add-technicians` inviterte ved import og satte ansettelsen planleggbar automatisk. Lagringsfeil i enkelte tabeller ble ikke kontrollert. Dette er erstattet for Microsoft-importen.
- Kim har én aktiv tilknytning i MCS Elektrotavler AS / Rudshøgda: `relationship_type=external_access`, `is_primary=false`, planleggbar=true, HMS-listen=false. Kontrollen fant ingen v2-roller eller aktive company_module_access-grants. Dette beviser ikke fravær av alle legacy-/individuelle rettigheter. Ingen data eller rettigheter for Kim er endret.
- Personer og PersonDetail brukte første tilknytning som utgangspunkt. Primær arbeidsgiver vises nå bare fra entydig aktiv primæransettelse; organisasjonssiden viser kvalitetsvarsler. En enkelt legacy-tilknytning kan fortsatt åpnes for redigering, men betegnes ikke som arbeidsgiver.
- CrossCompanyAccessCard kalte alle tilknytninger «Ansatt i». Den viser nå bare faktisk employee-tilknytning der, og varsler manglende primær arbeidsgiver.
- Planlegging har allerede `planning_person_directory` med minimale kontakt-/organisasjonsdata (ikke HMS/personalia/økonomi), `planning_tasks`, personbasert mottaker og `my_planning_tasks`; deltakertilgang og ekstern portal er separate. Ingen ny rettighetsmodell er opprettet.
- Live Bestillinger-policyer og deltakerbegrensninger bruker fortsatt `can_access_orders_module(auth.uid())`, ikke selskapshjelperen fra gårsdagens migrering. Dette er samme tidligere avventende cutover, ikke gjennomført her fordi godkjent person-for-person diff mangler.
- Live `check_permission_v2_company` filtrerer selskap, men ikke `scope_department_id`. Avdelingslagring er derfor ikke bevis på avdelingsavgrenset API-tilgang. Ny import lagrer avdeling på rolle, medlemskap og scope, men det er ikke innført en ny avdelingsport her.

## Faktisk implementert
1. Microsoft-import: fellesvalg og individuelle rader, faktiske aktive selskaper/avdelinger, eksisterende profiler, Ansatt/Innleid, separate HMS-/planleggbarhetsvalg, invitasjon senere som standard. Ingen selskap utledet av domene. Forhåndsvisning med alle valg og særskilt bekreftelse.
2. Delte valideringsregler for UI/server: manglende valg, feil selskap/avdeling, duplikat e-post/Microsoft-identitet, eksisterende person, profil og flagg. Superadmin-profil kan ikke importeres.
3. `add-technicians` preview/commit: JWT-verifisering og global-superadmin-gate; paginert identitetskontroll; eksisterende identiteter avvises uten kobling/endring; per-person feil/resultat. Kun nye ubekreftede kontoer opprettes. Ingen anonyme kontoer eller e-postbekreftelse.
4. Atomisk `complete_person_import`: validerer identitet, faktisk selskap/avdeling og profil, låser normalisert e-post; oppretter person, primærtilknytning, konto, selskapsavgrenset v2-rolle, scope, medlemskap, tekniker og audit samlet. Bare service_role kan kalle, og eksplisitt aktør må være global superadmin. Ingen legacy-roller slettes/oppdateres.
5. Masseendring på `/admin/personer/masseendring`: velg konkrete tilknytninger, behold som standard, endre bare avdeling/HMS-liste/planleggbar. Forhåndsvisning, bekreftelse, frosset før-verdi, atomisk konfliktavslag og audit. Ingen rolle-, selskaps-, primær- eller medlemskapsendring tillates. Blandede selskaper tillates for flagg, avdeling krever samme selskap.
6. Norsk forklaring på rolle/hva, omfang/hvor, samhandling/hvem, arbeidsgiver vs. ekstra tilgang; eksisterende effektiv-modulvisning gjenbrukes. Ingen nye standardprofiler eller automatisk rettighetsgrant til eksisterende brukere.

## Allerede aktivt i Lovable Cloud
- Additiv migrering `0146_group_person_import_and_bulk_preview.sql`: to nye funksjoner, ingen nye tabeller, endrede eksisterende policyer eller backfill.
- `add-technicians` er deployet med nytt preview/commit-format. Gammel publisert importskjerm mangler nye obligatoriske valg og vil derfor få trygt avslag, ikke automatisk import/invitasjon, inntil skjermendringene publiseres. Risikoen er midlertidig sperret Microsoft-import fra gammel skjerm.
- En Auth-konto opprettes før den atomiske Hub-transaksjonen. Hvis Hub-lagring feiler, kan en ubekreftet konto stå igjen uten nye Hub-rettigheter; resultatet varsler dette og krever admin-gjennomgang. Ingen automatisk sletting, kobling eller nytt forsøk.
- Invitere-nå skjer etter vellykket Hub-lagring, og viser akseptert/feilet, ikke påstått levering. Denne ekte tjenestestien er ikke testet.

## Testbevis
- Første kjøring: 90 tester / 11 filer bestod.
- Endelig utvidet kjøring: 117 tester / 16 filer bestod. Dette er ikke 207 unike tester.
- Filer: group-person-import (8), group-person-provisioning (7), employment-context (3), module-registry (13), company-scoped-module-access (6), company-resource-rls (4), permission-scope (4), security-boundary (10), planning-person-directory (3), planning-external (18), order-recipient-security (8), order-sharing-identity-notify (10), parent-module-access (3), role-scope (8), permission-overrides (7), permission-save-server (5).
- Nye SQL-tester laster faktisk 0146 i isolert PGlite, med authenticated/anon, syntetisk superadmin/montør, cross-company avdeling, create-only, duplikater, scoped rolle, audit, preview/commit, stale og full rollback ved senere feil. Eksisterende suites dekker Rune-ekvivalent, cross-tenant, deny/allow, deltaker-/portalregler og ressurs-RLS.
- Nettleser på dev-server, 1280×1800 og 390×1800: reelle import-/masseendringskomponenter, mockede nettverksdata, eksplisitt selskap/avdeling, sikre flagg, forhåndsvisning og bekreftelsesperre. Skrivende kall er eksplisitt forbudt i testen. Ingen vannrett overflyt eller sidefeil; skjermbilder inspisert.
- Deployet importfunksjon: direkte POST med ugyldig syntetisk bearer returnerte 401.
- Nyeste typecheck/build-logg viste build OK etter retting av to test-typer.
- Ikke testet: ekte Microsoft-henting/import, ekte invitasjon/levering, komplett innlogget Admin/Rune/Kim/montør-navigasjon, ny import gjennom hele legacy-innloggingskjeden, alle live policykombinasjoner og alle historiske integrasjoner. Syntetiske SQL-tester er ikke en produksjons-pentest.

## Konkrete neste beslutninger før full utrulling
1. **Kim og andre legacy-tilknytninger:** Forslag for Kim er å rette den eksisterende Elektrotavler/Rudshøgda-tilknytningen til Ansatt + primær, beholde planleggbar=true og HMS-listen=false samt alle rettigheter. Dette kan påvirke arvet tilgang og HMS-/kravmotor selv uten rolleendring. Før godkjenning må snapshot av alle effektive legacy/v2/modulrettigheter, medlemskap og arbeidsgrunnlag tas og diffes. Ingen Service-medlemskap eller avdelingslederprofil skal gis automatisk. Avdelingslederrolle/omfang må velges konkret.
2. **Bestillinger-cutover:** Bytt eksisterende restrictive policyer og deltaker-edit-trigger til ressursens company_id + `can_access_order_company`, men behold eksplisitt objekt-/portaltilgang. Først nytt før/etter-snapshot av navngitte berørte personer fra gårsdagens rapport; avklar legitime BusBar/Service-tilganger før cutover. Ingen legacy admin-bypass eller rolle slettes her.
3. **Avdelingsautorisasjon og effektiv handlingstilgang:** Kartlegg avdelingsbærende ressurser og arv, deretter utvid eksisterende beslutning/administrasjonsmatrise med faktisk ressursavdeling og handling. Kjør full diff før gamle globale rettigheter avgrenses. UI skal ikke love en avdelingsgrense serveren ennå ikke håndhever.
4. **Ressursforespørsel med eieraksept:** Gjenbruk Planlegging/arbeidspakke og Ressursplan, men innfør eksplisitt forespurt/akseptert/avvist/tilbaketrukket tilstand og autoritativ ressurseier-sjekk før booking. Kontakt-/forespørselsinnsyn må være objektavgrenset; ingen ekstra employment_profiles eller generell company_module_access opprettes. Dette endrer disponeringsregler og trenger konkret godkjent modell før migrering.

Full konsernutrulling er ikke ferdig. Skjermendringene er ikke publisert.
