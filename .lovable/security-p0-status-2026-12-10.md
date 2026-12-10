# MCS Hub – P0-utbedring og oppdatert risikoregister

Dato: 10. desember 2026. Grunnlag: skrivebeskyttet revisjon og dokumentasjonscommit `d22ae70d`, med tilhørende evidenspakke. Denne rapporten supplerer, og erstatter ikke, revisjonen. Status: **NO-GO for bred konsernutrulling**.

## Ledelsesstatus

Tilbuds-PDF har fått serververifisert innlogging, objektets faktiske selskapskontekst, tilbudshandling og eksisterende RLS før privilegert filgenerering. Portalinvitasjon er midlertidig **stengt**, uten minting av innloggingslenker, tilgangsendringer eller utsending. Tre interne RPC-er er stengt for anonyme. Eksakt tokenautorisert bestillingsvedleggssignering og redaksjon av nye driftslogger er deployet separat.

Dette er en delvis P0-utbedring, ikke full lukking av alle P0-funn. 308 historiske jobbvedlegg er fortsatt i offentlig lagring. Permanent sikker portalinvitasjon og komplett innlogget helflyt er ikke ferdig verifisert. Ingen generell publisering, ekte e-post, Graph-endring, tokenrevokering, filflytting eller endring/sletting av historiske data/logger er utført. Ressursplanhistorikken og global opprydding er urørt.

**Preview og publisert app deler produksjonsdatabase og storage.** Tester brukte bare lokale syntetiske data, PGlite og fullstendige tjenestemocks. Ingen ekte bruker ble impersonert.

## 1. Faktisk aktive endringer

### Database

- `0147_p0_internal_rpc_execution_limits.sql`: anon/PUBLIC EXECUTE fjernet fra `_notif_admin_user_ids()`, `account_auth_user(uuid)` og `dry_run_duplicate_schedule_blocks()`. Første og siste er nå service-only; account-oppslaget beholder authenticated fordi eksisterende RLS bruker det.
- `0148_p0_offer_pdf_action_authorization.sql`: ny **SECURITY INVOKER**-kontroll `can_generate_offer_pdf`. Den bruker eksisterende calculation-RLS, faktisk company_id, finance view/edit og offers.view/offers.create. Relevant personlig deny overstyrer legacy admin. Ingen eksisterende rolle-, medlemskaps- eller rettighetsrader endret.
- Live katalogkontroll bekreftet anon=false for alle fire funksjoner; authenticated=true bare for account-oppslaget og den nye PDF-kontrollen. Eksisterende offentlige token-RPC-er for sporing, bestillingsvedlegg og delte materiellister beholder sin tidligere EXECUTE.

### Målrettede funksjonsdeploys

| Funksjon | Endring | Kontrolldekning |
|---|---|---|
| generate-offer-pdf | Verifisert bearer, caller-RLS, faktisk selskap, finance-nivå og tilbudshandling; creator serverresolvert; bare storage har privilegert klient etter kontroll | Faktisk handler med mocks; SQL med isolerte roller; live GET=405 og oppstartslogg |
| customer-portal-invite | Fail closed: innlogget POST=503; ingen service-role, kontogrants eller Auth-linkgenerering | Faktisk containment-handler med mocks; live GET=405 og oppstartslogg |
| order-attachment-public-fetch | Bare eksakt RPC-autorisert fil; ingen fuzzy filnavnsøk; fast 300 sekunders signering | Isolerte signerings-/avslagstester; live GET=405 |
| extract-user-document | Ingen rå AI-parsefeil i logg/feilsvar; generiske feil | Faktisk handler med mocks: både gyldig svar og sensitiv parsefeil |
| fag-image-analyze / analyze-document | Nye logger bruker faste hendelseskoder, ikke provider-/person-/kundeinnhold | Kodegjennomgang og felles logger-test; full AI-helflyt ikke kjørt |
| graph-webhook-inbound | Nye logger uten tokens/emner/adresser/vedleggsinnhold; nye dead letters har bare avgrensede Graph-referanser og generisk feil | Fire eksisterende faktiske handler-tester samt redaksjonstest |

Tre live GET-kontroller brukte ikke objekt-ID, brukeridentitet, body eller Authorization. De er ikke utnyttelsestester. De beviser riktig metodeavslag/oppstart, **ikke** full live positiv/negativ objektkontroll. Verktøyet støttet ikke OPTIONS; dette forsøket ga ingen live verifikasjon og telles ikke som test.

### Kun kode / upublisert UI

Administratorens gamle visning/kopiering av målbrukerens aktiveringslenke er fjernet. Begge invitasjonsvisningene viser midlertidig sperre. Den sentrale invitasjonsvisningen ble testet på 1280 og 390 piksler. UI-endringene er **ikke publisert**; gammel publisert UI kan fortsatt tilby knappen, men den deployede serveren stanser handlingen. Ingen generell publisering av tidligere arbeid inngår i fullmakten.

## 2. Oppdatert risikoregister

| Funn | Før → etter og evidens | Restrisiko / eier / neste kontroll |
|---|---|---|
| **F01 Kritisk, P0: PDF** | Anonym privilegert lesing → JWT + caller-RLS + objekt/selskap/handling før storage. `_shared/offer-pdf-access.ts:6–21`, `generate-offer-pdf/index.ts:13–43,586–657`, migrasjon 0148. All DB-lesing og -skriving bruker caller-bearer; company_settings velges på faktisk id; created_by kommer fra claims. Nye fil-URL-er varer fem minutter. | Reparert og deployet, positiv/negativ kontroll isolert. Innlogget live API/komplett tilbudshelflyt ikke testet. Genereringen er fortsatt flerstegs og kan etterlate et eget draft/fil ved delvis feil, som må gjenopprettes kontrollert – ikke automatisk replay. Systemeier. |
| **F02 Kritisk / F03 Høy, P0: portalinvitasjon** | Innringer kunne få target action_link og skrive klientprosjekter → inngangen mint-er ingenting og utfører ingen grants/sending. `customer-portal-invite/index.ts`, `_shared/portal-invite-containment.ts`. | Eksponeringen begrenset med full driftsstopp for **nye portalinvitasjoner**; permanent sikker levering ikke implementert. Eksisterende portalbruk/-data er ikke endret. Systemeier + identitetsansvarlig. |
| **F04 Høy, P0: anonyme interne oppslag** | Tre anon-executable interne definers → målrettede EXECUTE-grants. Migrasjon 0147; live privilegier verifisert; ti isolerte SQL-kontroller. | Account-oppslaget er fortsatt tilgjengelig for innloggede av kompatibilitetshensyn. Dette er ikke full tenant-isolering av alle interne helpers; øvrige definers må gjennomgås individuelt. Varslingstriggere bevarer eier-/service-kall, men komplett produksjonsnotifikasjonshelflyt ikke kjørt. Database-/tilgangsansvarlig. |
| **F05 Høy, P0: offentlige jobbvedlegg** | Ingen endring: job-attachments public=true og 308 objekter. 16 produksjonsfiler refererer bøtten, i tillegg til testreferanser. `usePlanning.ts:626`, `service-journal-pdf/index.ts:350–355`, EventDrawer/CreateJob/EditJob og øvrige filkonsumenter. | **Åpent.** Gamle direktelenker er ikke bevist sperret; public-flagg er fortsatt på. Ingen ekte fil-URL ble hentet som test. Også nye legacy-opplastinger er fortsatt mulig. Før privatgjøring må gamle klient-/mail-/journal-/portal-lesere få autorisert vei; blanket toggle nå kan bryte legitime jobbfiler. Informasjonseier + systemeier. |
| **F10 Høy: sensitiv logging, prioritert her** | Rå AI-/token-/kundeinnhold i ordinære logger → faste hendelseskoder i fire konkrete funksjoner, generiske feilsvar og whitelist i nye dead letters. `_shared/operational-log.ts`, `p0-attachment-logging.test.ts`. | Gamle logger er bevart. Ikke en attest for alle øvrige funksjoner, analytics eller leverandørlogger. Færre loggdetaljer begrenser feilsøking; kodene må kobles til kontrollert driftsloggoversikt. Personvern-/driftsansvarlig. |
| **F12 Middels: feil vedleggsfallback** | Fuzzy alternativt filnavn + klientvalgt inntil én time → bare eksakt autorisert objekt med 300 sekunder. `_shared/order-attachment-access.ts:3–10`. | Nye signeringer strammet. Tidligere signerte URL-er er ikke revokert; redusert TTL endrer ikke allerede utstedte URL-er. Manglende legacy-fil gir nå tydelig feil i stedet for potensielt feil vedlegg; gjenopprett riktig filreferanse bare etter separat kontroll. Systemeier. |

F06–F09, F11, F13–F18 er fortsatt åpne slik originalrevisjonen beskriver dem, bortsett fra den avgrensede prioriteringen av F10/F12 her. Ingen andre skannerfunn er markert fikset/ignorert. Ingen bred tilgangsmigrering eller endring av DNS/SSO, backup-region eller Microsoft-oppsett er gjort.

## 3. Testbevis og begrensninger

Siste samlede testkjøring: **196 Vitest-tester i 24 filer, alle bestått**. Omfatter revisjonens tidligere 133 tester i 17 filer, 47 nye P0-tester i fire filer og 16 ekstra regresjonstester i tre filer. Dette er én samlet sluttkjøring; tidligere kjøringer summeres ikke inn.

Nye P0-filer: p0-security-hardening (19), p0-rpc-permissions (10), p0-attachment-logging (10), p0-offer-action-sql (8). Faktisk PDF-handler ble transpilert med fullstendige syntetiske klient-/PDF-/storage-mocks, ikke erstattet med en stand-in. SQL-testene kjørte de anvendte migrasjonene i lokal PGlite med anon/authenticated/service-roller.

Testet: anonym/ugyldig bearer; skjult/feil objekt; avslag på finance/tilbudshandling; riktig selskap fra objektet; view kontra edit; relevant personlig deny kontra legacy admin; serveridentitet fremfor klientens creator; legitim generering og preview; eksakt filsignering og signeringsfeil uten fallback; interne RPC-grants og RLS-helper; tokenavgrenset offentlig oppslag; hemmelig parsefeil versus gyldig dokumentanalyse; webhook-state og feil/ukjent subscription; eksisterende jobbinfo og ekstern planportal, bestillingsmottakere/varsling uten reell sending; selskapsgrenser i eksisterende regresjonsmatrise.

**Seks nettleserkontroller bestått:** invitasjonssperre PC/mobil; anonym direkte /admin/personer, /orders, /planlegging og /app blir sendt til innlogging. Eksterne kall var stanset eller mocket. Første komponenttest manglet dev-serverens oppstartsskript og feilet; korrigert harness og separat sluttkjøring bestod. Dette er ikke en påstand om innlogget full customer-portal-helflyt.

Nyeste automatiske build-logg etter siste kildeendring: **build OK**. git diff --check bestod. Ingen full repository-test-suite, reell e-postlevering, komplett Microsoft/AI-integrasjon, faktiske innloggede live identiteter eller gamle private/offentlige fil-URL-er ble testet.

## 4. Historisk gjennomgang og mulig hendelse

Kun skrivebeskyttede summer/kataloger og avgrensede oppstartslogger ble undersøkt; ingen identitetslister, IP-er, hemmeligheter, dokumentinnhold eller rå Auth/API/storage-payloads ble kopiert til rapporten.

- Et spørringsvindu på 90 dager ga bare få tilgjengelige driftsloggrader med faktisk tidsspenn på minutter denne morgenen. Blant observerte resultater: åtte function-edge-, ett Auth-, sju database- og 221 API-edge-innslag. Tallene var bevegelige mellom oppslag og er ikke et 90-dagers komplett arkiv. Storage-loggkilden ga ingen rader.
- Etter kontroll av faktiske loggnøkler ga avgrenset søk etter PDF-/portal-endepunkter ingen historiske treff. Dette beviser ikke at endepunktene aldri er brukt.
- Database-audit over 90 dager: audit_log 9, security_audit_log 3, access_audit_log 25. Ingen treff i det begrensede tilbuds-/portalfilteret; tabellene er ikke et komplett inngangs-/filnedlastingsarkiv.
- Den undersøkte customer_portal_users-tabellen og prosjektgrant-tabellen hadde null rader; portalens activity_log-filter og Auth audit_log_entries ga heller ingen rader. Dette kan ikke attestere tidligere Auth-linkminting eller andre portalmodellers sesjoner.
- Originale dokumenter, historiske logger og evidenspakken er bevart. Ingen indikator på faktisk misbruk er etablert med denne begrensede dekningen; **fravær av misbruk er ikke dokumentert**.

**MCS/Advania bør gjennomføre målrettet hendelsesvurdering:** sikre tilgjengelige eldre API/Auth/storage/Entra-logger gjennom autoriserte driftskanaler; avgrense eksponeringsperiode; finne eventuelle relevante innringer-/mottakerkoblinger og nedlastinger i tilgangsbegrenset evidenslagring; klassifisere mulig berørt informasjon og avgjøre varsling etter gjeldende rutiner. Ikke innhent rå logger eller hemmeligheter i chat. Bevar originaler før tiltak.

### Revokeringsforslag – ikke utført

1. Hvis tidligere portal-linkminting eller mistenkelig innlogging identifiseres: avgrens berørte Auth-kontoer/invitasjoner og revoker deres aktuelle sesjoner/lenker gjennom støttet Auth-administrasjon etter konkret godkjenning. Ikke globalt logg ut alle ansatte eller endre normal logout/MCP.
2. Nye tilbuds-/bestillingssigneringer har 300 sekunder. Allerede utstedte signed URLs utløper etter sin opprinnelige TTL; ikke påstå at deployment gjør dem ugyldige. Leverandørstøttet målrettet revokering må avklares om aktiv kompromittering påvises.
3. Offentlige jobblenker har ingen tokenlevetid som kan forkortes i kode. Kontrollerte private lesere må være klare før public-flagg slås av; gamle anonyme direktelenker må da feile uten at filer slettes/flyttes. Cache-/kopispredning må vurderes separat.
4. Ingen generell nøkkelrotasjon, kontosperre eller sletting er begrunnet av dagens begrensede logsøk alene.

## 5. Driftskonsekvens, rollback og trygg gjenoppretting

- Nye kundeportalinvitasjoner er stoppet. Eksisterende portalgrants og innlogging er ikke endret av denne inngangen. Sperren fjernes først etter positiv/negativ fulltest av mottaker-/konto-/prosjektbinding og direkte sikker levering; gamle action_link-svar må aldri gjeninnføres.
- Tilbudsgenerering avvises nå når objekt, selskap, finance eller tilbudshandling ikke tillater den. Kalkyler uten company_id eller feiltilknyttede oppsett feiler lukket. Undersøk legitim avvisning med caller-kontekst; ikke gjeninnfør service-role-lesing eller omgå RLS.
- Tre direkte interne RPC-er kan gi permission denied til gamle anonyme klienter; to kan også gi avslag til direkte authenticated callers. Ingen frontend-/edge-forbruker av de to service-only-oppdragene ble funnet. Ved brudd: lag autorisert wrapper for riktig oppgave, aldri bredt gjenåpne anon.
- Feil legacy-vedleggsreferanse gir nå feil i stedet for «nærmeste» fil. Ingen fil eller historisk referanse ble reparert automatisk.
- Rollback: behold portalstopp; redeploy kjent sikker funksjon med samme eller strengere kontroll. Databasejusteringer gjøres gjennom ny fremovermigrasjon med minimumsgrant og syntetisk test, ikke ved å slette migrasjonshistorikk. Ingen restore/sletting av forretningsdata trengs for disse endringene. Ikke bruk dokumentasjonscommit d22ae70d som live kode-rollback: det inneholder de sårbare funksjonene.

## 6. Konkret beslutning og neste P1-oppdrag

**Beslutning før videre vedleggsinngrep:** Godkjenn en kontrollert overgang for job-attachments med autoriserte interne/jobbdeltaker/portal-lesere, private nye filer og fast kortsignering; samme historiske filer beholdes på plass. Etter testede konsumenter og publiseringsavgrensning: sett bøtten privat i godkjent vindu. Aksepter eksplisitt at gamle uautentiserte direktelenker ikke lenger virker, og definer erstatningsvei for kunder. Alternativ umiddelbar stenging bryter disse lenkene nå og krever godkjenning av driftsstans. Ingen av alternativene er utført i denne fasen.

**Neste P1-oppdrag, uten aktivering:**
1. Etabler isolert fullstack-testmiljø med syntetiske identiteter, filer og e-postsink.
2. Fullfør sikker portalinvitasjon: avsender/recipient/account/customer/company/project løses på server fra autorisert objekt, eksisterende Hub-/fremmed konto gjenbrukes ikke uten kontroll, minting + direkte levering er idempotent/auditert og ingen credentials returneres. Verifiser TTL/engangsbruk og mottakermal før åpning.
3. Lukk F05 gjennom overgangen over; test anonymt avslag på gamle URL-er med syntetiske historiske filer, riktig intern/portal/deltaker-lesing, feil objekt/selskap og revokering uten filtap.
4. Gjennomgå resterende anonyme definers og driftslogger individuelt; behold legitime tracking/webhook/token-RPC-er. Fullfør F06/F07 med godkjent før/etter-tilgangsdiff; ikke bred legacy-migrering uten ny beslutning.
5. MCS/Advania verifiserer historisk hendelsesdekning, MFA/offboarding, databehandler/region/AI-retensjon og isolert restoreøvelse. Utrullingsgate vurderes deretter, ikke automatisk GO.

Administratoren kan nå kontrollere at nye portalinvitasjoner stoppes og at et legitimt tilbud fortsatt kan forhåndsvises/opprettes i riktig selskap, innen vanlig bruk. Ikke bruk virkelige kunder eller e-postutsendinger som sikkerhetstester. Innlogget negativ/positiv live helflyt må planlegges separat; generell publisering krever egen godkjenning.
