# Fase 3C – 11. desember 2026
- [x] Skrivebeskyttet ressurskartlegging og forslag fra overordnet objekt, uten historisk flytting
- [x] Testet eksplisitt organisasjonsvalg, additiv skjemakandidat og avdelingsregel i isolert miljø
- [ ] Vedvarende organisasjonsvalg i alle syv modulskjema, audit og avdelingscutover venter konkret godkjenning av kandidat/før-etter
- [x] Effektiv brukeroversikt og beslutningsgrunnlag Sindre/Mats/Andre; roller urørt
- [ ] Faktisk navngitt tilgangsmatrise og rolleendringer venter autorisert innlogget verifisering og separat godkjenning
- [x] Avgrenset offentlig medlemskapsoppslag; restrictive meldingsregler og token-RPC bevart, 0154 live
- [x] Publiseringsdifferanse, 1548 syntetiske regresjoner og risikorapport til Stian/Advania
- [ ] Publisering av fase 3C-oversiktene og ekte innlogget helflyt venter Thomas/Simens godkjenning; 3B allerede publisert 06:54 UTC

# Konsernutrulling – 10. desember 2026
- [x] Fase 3: selskapsavgrenset lesing av jobbvedlegg, Bestillinger i eget selskap, 112 anonyme interne funksjoner stengt, Ressursplan-visning skriver aldri (live DB; app krever publisering)
- [ ] Fase 3 rest: avdelingsavgrensning, skriving av vedlegg på tvers, 63 gjenstående anonyme funksjoner, legacy global admin – venter godkjenning
- [x] Godkjent P0: tilbuds-PDF bruker caller-RLS og objekt/selskap/handling, portalinvitasjon fail-closed, tre interne RPC-er stengt anonymt, eksakt vedleggssignering og loggredaksjon målrettet deployet; ingen generell publisering.
- [x] P0 vedlegg (F05): publisert med vedleggsbro, arkivet privat, gammel lenke 200→400, 310 filer bevart. Innlogget kontroll som ekte ansatt gjenstår (Thomas).
- [x] Permanent portalinvitasjon: objekt-/mottakerbundet, direkte levering, ingen lenke til inviterende; 0 tidligere portalbrukere, ingen tilbakekalling nødvendig. UI krever publisering.
- [ ] Full innlogget live allow/deny/levering og legacy-URL-revokering: venter på eget isolert helflytmiljø og vedleggsbeslutning; preview deler produksjon.
- [x] P0 evidens: begrenset historisk loggdekning gjennomgått skrivebeskyttet, målrettet revokeringsforslag og oppdatert risikoregister/rollback/P1-oppdrag dokumentert i .lovable/security-p0-status-2026-12-10.md; 196 tester i 24 filer og seks nettleserkontroller består.
- [x] Ressursplan-historikk: read-only uketall/RLS/migreringshistorikk undersøkt; 41 tester og syntetisk uke 47/48/49, eldre måneder, årsskifte/selskapsbytte består. Data finnes; ingen live- eller appkodeendring.
- [ ] Rapportert tom historikk før uke 48 er ikke reprodusert: venter på administratorens faktiske valgte selskap/person/statusfilter og autoriserte API-resultat. Lesekoblet global orphan-sweep må vurderes separat før live-feilsøking; ingen slik kjøring utført.
- [x] Skrivebeskyttet sikkerhetsrevisjon: live metadata, kritiske PDF-/portal-kodefunn, 133 tester, 12 isolerte beviskontroller og fire anonyme UI-avslag; norsk ledelsesrapport levert uten driftsendring.
- [ ] Sikkerhetsgate (NO-GO): offentlig legacy-lagring, permanent invitasjonslevering, avtale-/region-/AI-bevis, MFA/offboarding, restore og full isolert autorisasjonshelflyt gjenstår. P0-serverbegrensningene er live; generell publisering er ikke utført.
- [x] Eksplisitt Microsoft-import med radvalg, forhåndsvisning, servervalidering og create-only lagring
- [x] Masseendring med forhåndsvisning, konfliktkontroll og audit uten rolle-/selskapsflytting
- [x] Tydelig primær arbeidsgiver, organisasjonskvalitet og tilgang/samhandling forklart
- [x] 117 isolerte tester i 16 filer, import/masseendring på PC og mobil med mocks, bygg OK; ingen publisering
- [ ] Full konsernutrulling: Kim/legacy-tilknytninger, gammel Bestillinger-kontroll, avdelingsautorisasjon og ressursaksept venter på godkjent konkret migrering; se .lovable/group-rollout-status.md. Ekte import/invitasjon og innlogget helflyt er ikke testet.

## Tilgangsarkitektur (des. 2026)
- [x] Sentralt modulregister (app + database), meny/mobil/direkte lenke fra samme svar, ukjente moduler stengt
- [x] Endringslogg for roller, rollerettigheter og personlige tillat/avslag
- [x] Deltakere på bestillinger kan ikke endre bestillingen eller deltakerlisten
- [ ] Vis kilde (rolle / personlig / selskap / gammel admin) per modul i Personer-siden
- [ ] Serverfunksjoner/dataregler som fortsatt sjekker uten selskap (bl.a. Bestillinger-tilgang) flyttes til has_app_module_access
- [ ] Gammel global admin-rolle: kartlegg og fjern som snarvei etter godkjent før/etter-diff
- [ ] Rydd dupliserte «Ressursplan »-rolle etter avklart referanse
- [ ] Innlogget test som Thomas, Rune, montør i nettleser

# Bestillingsmeldinger – flervalg 1. desember
- [x] Én melding med serverkontrollert kunde-/montør-/internt flervalg, tydelig delingsbekreftelse og per-mottaker status
- [x] 58 isolerte funksjonstester, mottakervelger på mobil/PC, funksjoner deployet; UI krever publisering
- [ ] Ekte innlogget Thomas-visning og levering: blokkeres av manglende testinnlogging og forbud mot ekte testutsending

# Auto Avtalevakt – 23 November
- [x] Staged incremental metadata core and private cursor/lease/queue schema; default-off gates and honest health/baseline UI
- [x] Audited owner-only phone/snooze/reopen; queued-ID expiry on commit; 59 isolated regressions and PC/mobile component checks, status/scan functions deployed
- [ ] Full pipeline and production activation: requires full v3 baseline and separately approved authenticated E2E; live Graph runner, AI consumer, persisted thread-state, bell writer, task drafts and stopped-state retention remain unimplemented (see .lovable/avtalevakt-auto-status.md). No cron/activation permitted

# Separate active-technician mailbox test – 19 November

- [x] Shared metadata-only probe, superadmin/company-edit/verified active identity/fresh scope diagnostic, mandatory start/result audit; no job/day/target approval required
- [x] Independent Admin selector and no-future-day explanation; Rune live GET200/app/tenant/mailbox match confirmed in UI and audit; 1264 tests pass, function deployed
- [x] Admin UI publication requested for mcsressurs.lovable.app; completion not yet verified, activation still locked and requires separate live-write consent
- [x] Verified globals off/dry-run/empty/unverified and daily journal empty; original seven intents unreleased, one additional no_ms_connection intent appeared at 13:02:13 (outside metadata-test writer; untouched)

# Ordinary central calendar readiness – 19 November
- [x] Generic locked daily lifecycle/journal/atomic claim, exact GET/If-Match/unknown hold and isolated multi-person/day tests; 1253 suite tests pass
- [x] Ordinary router connects exact recipient to central lifecycle, pins existing app copies/claims while paused; no delegated fallback
- [x] Admin selected-day GET preflight and locked activation control; explicit target revocation is stop, no queue release
- [x] Three functions deployed, database journal empty, seven held intents and global flags unchanged; signed-in locked screen verified
- [ ] Live activation and active-staff probes: separate operator initiation/authorization required
- [x] Per-mailbox activation, conflict approval, unplan dispatch, status read model (0123) built/deployed; 1269 tests pass
- [ ] Thomas activates Rune in Admin; first live write at Rune's next real assignment

# Related pilot flow sweep
- [x] Read exact permit/preview/claim/receipt/reconcile/UI/status and background paths; scoped original-copy read corrected without changing other flows
- [ ] Unscoped broader simulation/readiness database errors and dormant generic lifecycle gaps: outside JOB60576 bugfix scope; separate authorization required

# JOB60576 preflight bug – 19 November
- [x] Corrected permit-bound preview schema and safe stage/reason reporting; 104 isolated tests pass, function deployed, signed-in GET diagnosis 200 for 60576; 0 runs and 7 held intents unchanged
- [ ] Owner publishes error presentation and runs preview; final calendar creation requires separate authorization

# CRM kundeutvikling – kontrollert fase 1
- [x] Liste/filtre → lokal kundeenhet → ansvarlig/oppfølging → sporbar historikk; 13 isolerte tester og PC/mobil verifisert
- [x] Additivt CRM-lag med selskapskontroll, uten reparasjon/import eller endring av eksisterende kundedata; migrasjon 0108 aktiv, 0 CRM-/historikkrader
- [ ] Publisering av CRM-skjermene (eier); ingen varsling eller integrasjonsaktivering

# Individuelle mottakere og jobbstatus – 17. november

## Engangspilot Mats – 19. november
- [x] Auditert konflikt-overstyring klargjort/deployet (0106 + job-calendar-one-shot); A/C stop, B eksplisitt plan/konflikt/tekstbekreftelse, re-GET/hash før claim, ingen live skriver
- [x] Policygjennomgang fullført: tidsbasert skjuling fjernet fra tilgjengelighet/kalender/kapasitet, lesefeil stopper manuell synk; ms-calendar deployet, 1107 tester/bygg OK, isolert PC/mobil og ekte diagnose, restbegrensninger rapportert
- [x] Skrivebeskyttet konfliktdiagnose deployet: én tentative/gjentakende overlapp 13:00–13:30 Oslo, ingen bekreftet Hub-kopi; 58 tester, PC/mobil, ingen DB/Graph-writes; ny skjerm krever publisering
- [x] Eksakt separat preflight/engangsclaim deployet (0105 + job-calendar-one-shot); ingen globale flagg/køfrigivelse
- [x] 1069 tester + bygg OK, mock Graph/SQL rollback/RLS/samtidighet, isolert PC/mobil og ekte innlogget statuslesing; ingen live Graph-write
- [x] Dokumentert eksakt operatørbekreftelse og full request-preview; pending Busy krever eksplisitt valg
- [ ] Publisering + operatørens preflight og særskilte plan/konflikt/tekstbekreftelser; separat endelig skrivegodkjenning gjenstår, ingen permit brukt

- [x] Kartlegg faktisk produksjonsstatus, svarskrivere, plan-/kalenderveier og eierskap uten produksjonswrites
- [x] Godkjent policy: individuelle svar endrer ikke global utførelse; reservasjon beholdes til eksplisitt person/dag-avplanlegging
- [x] Migrasjon 0104 og seks funksjoner deployet: atomisk personlig respons uten Graph/global status, plan-diff/tidstriggere, per-day/calendar gates og ukjent POST hold; 1023 tester + build OK, isolert PC/mobil, prod SELECT urørt
- [ ] Publiser skjermer og kontroller faktisk brukerflyt; venter på eierens publisering og separat godkjent operativ test
- [ ] Rest av bred arkitekturplan: samlet detalj/vedlegg/plantransaksjon, eksplisitt staggered reassign-dagvalg, atomisk dagflytt med gammel-dag-intent, separat legacy task POST-idempotens. Ikke ferdig; ingen aktivering
- [ ] Sentral eksakt person/dag-slettesluse og live kalenderpilot: separat godkjenning mangler; generisk release gir ikke DELETE, fem intents holdes

# Historikktyper (event_logs) – 17. november

- [x] Alle skrivere kartlagt mot live regel; 14 manglende typer lagt til i lukket liste (migrasjon 0102), vakttest for alle skrivere + RLS/rollback
- [ ] Publisering av historikketiketter; Thomas oppretter neste ordinære Oppgave med egen konto

# Kalenderfjerning JOB-000440 – 16. november

- [x] Flow-sweep: importert/direct/legacy/unlink/day/organizer/app-only/queue/UI; migrasjon 0101 aktiv (eksakt dag, uløst tidligere dag bevares), 9 funksjoner deployet 17.11, ingen live writes

- [x] Rett eksakt dagskobling og aktive Oslo-dager, personlig token (ingen AZURE app fallback), 404/idempotens, sanert Graph-kode/backoff og sperr gamle automatiske retries; ingen live Graph eller DB-mutasjoner/migrasjon
- [x] 45 isolerte tester bestått, build OK; remove-work-visit-from-plan + schedule-sweep-orphans deployet. Skjermers advarsel krever publisering. Andre aktive oppgave/mail-fikser urørt
- [ ] JOB-000440 beholdt i Hub og Outlook urørt; eksplisitt videre slettegodkjenning eller manuell Outlook-sletting kreves. Reell gammel Graph-feil kan ikke bevises fra historisk «ukjent» og boot/shutdown-logs

# Selv-tildeling JOB-000440 – 16. november

- [x] Flow-sweep lest: EventDrawer opprett/arbeidsbesøk/task/endre/resend; CreateJobDialog/EditJobDialog/JobQuickEditSheet/ResourceAssignDialog/bestilling→oppgave; Jobs/ProjectSettings; ProjectNew/ConvertToJob/PlanJob/DropConfirm/ResourcePlan flytt+resize; notifyJobAssignment; ProjectDashboard resend; create-approval/info/self/resend/time-change; notify-event-changes/reminder; create-job-from-schedule-block; dispatcher; delegated/ms-calendar/app-only/organizer; jobbinfo/Min dag/Mine/login; DB 0065/0093/0097/0098. Kvitteringer krever emailSent, ikke autoApproved; selv-resend informativ; ukjent køresultat holdes uncertain
- [x] 115 isolerte tester bestått, build OK; create-approval og m365-dispatch redeployet uten invocation. Nye kvitteringsrettinger i skjermene krever publisering
- [x] Separate tasks/task_assignees og samtaleeskalering/digest lest: annet livsløp, ingen ny jobbmailregel eller tilgang lagt til. Historisk self_assigned-kvittering beholdt uendret

- [x] Auto-godkjenning beholdt, informasjonsmail med stabil lenke og atomisk duplikatvern; eksplisitt fravalg logges
- [x] Kalenderproveniens: delegated per dag, 17.11 synced med id; ingen organizer-link. Graph-body ikke live inspisert: ingen tilgjengelig trygg eksisterende content-read-inngang, ingen impersonation/ny tilgang
- [x] 33 isolerte tester bestått, build OK; create-approval + calendar-write-sync deployet. Kalenderemne inkluderer jobbnummer/tittel. Oppgaveretting 0098/navigasjon urørt
- [ ] Thomas kontrollerer mottatt mail/jobbinfo og faktisk body i Outlook ved neste ordinære jobb; JOB-000440 ikke omskrevet eller sendt på nytt

# Frittstående Ressursplan-oppgave – 16. november

- [x] Flow-sweep lest: Opprett/Overview, bestilling→service, redigering/tildeling, kalenderlesing, job-access, varsling, prosjektvelgere, delegated/app-only, database parent/blokk/tidsendring/fakturering; Mine gjøremål + MyTasks rettet til egen jobbinfo for task

- [x] Migrasjon 0098 aktiv: standalone task tillatt, child/root/company-/blokkvalidering beholdt; phantom-forsøk har 0 events/assignments/blocks
- [x] Invoker-RLS atomisk task-oppretting med tildeling/dager/idempotens; vedlegg før informasjonsvarsling, eksplisitt logget fravalg, task uavhengig av Tripletex master
- [x] 923 tester bestått; isolert PC/mobil Oppgave→PDF→info uten approval verifisert; build OK; app-only OFF/dry_run ON
- [ ] Ny opprettingsflyt må publiseres; Thomas tester neste ordinære oppgave med egen konto, kvittering og jobbinfo – ingen live tester/utsending utført

# Varslingshull JOB-000420 – 16. november

- [x] Flytsjekk: nye prosjekter/konvertering/henvendelse, drag/drop/resize, prosjektinnstillinger, resends, påminnelser og databasekø; resterende jobbvarslingshull rettet uten live utsending

- [x] 420: kun opprettet/tildelt i event_logs; ingen kanal/approval/notification/activity, intet fravalg bevist. 6/19 nyere planlagte ikke-testtitler uten mailaudit; fem har approval, historisk levering ukjent
- [x] Stille task-gren sender nå info uten godkjenning; mottakerutvalg for ny tildeling, feilkvittering/fravalgsaudit og timestamp-deduplikering rettet
- [x] Migrasjon 0097: service-only atomisk e-postclaim, akseptert/ukjent aldri replay; 906 tester og isolert PC/mobil, ingen utsending/produksjonsrader endret
- [ ] UI må publiseres; kontroller neste ordinære jobb med egne kontoer og kvittering per mottaker, ikke resend historikk. Eksakt historisk 420-feil ikke bevist

# Ett trykk til jobbinfo – 16. november

- [x] Revidert tildeling/tidsendring/resend/info/påminnelse/endringsmail; tydelig varig jobbinfohandling, separate svarlenker og uendrede fulladresser
- [x] Kalenderens delegated og app-only single/per-day deler operativ HTML; eldre ms-calendar/confirm-lenker rettet; ingen writes kjørt
- [x] Mottakerspesifikke maildager, planleggerens teamdager og Mine-direktelenke; auth-retur i URL bevarer jobb uten delt PWA-storage, auth/RLS/gates beholdt
- [x] 60570: begge mailkanaler 202 uten verification_signal, Mats personlig kalenderfeil og pending 0 forsøk, Emil to synkede dager; ingen leveringsløfte
- [x] Funksjoner deployet; 901 tester bestått, bygg OK og PC/mobil/eget innloggingsvindu med mock kontrollert; ingen utsending/dataendring
- [ ] Publisering av Mine/innloggingsretur kreves; Mats faktisk konto, ekte OAuth/PWA og Outlook-visning må testes av brukerne etter publisering, kalender RAOP/pilot fortsatt blokkert

# Falsk tilgangsnekt på jobbinfo – 16. november

- [x] Flytkontroll: akseptlenke viser lesefeil fremfor stille Min dag-fallback; full oppdragsside skiller feil og tilbyr sikker jobbinfo; Min dag bruker technician-id via login, ikke antatt person-id; fremtidige påminnelser/endringsvarsler peker til jobbinfo
- [x] Mine-listens relevans, mobilhjem, innloggingsretur, egen-tildeling-RPC, company/RLS og kalender-/godkjenningslenker lest; 73 isolerte tester, ingen historikk/tilgang/sendingsendringer
- [x] Rett gammel planleggerrettighet som sperrer superadmin; behold caller-RLS og selskapsavgrenset visning, ingen endring av rettigheter
- [x] Skill autentisering, reell tilgangsnekt og teknisk feil; isolerte autentiserte jobbkall og PC/mobil/eget-vindu kontrollert
- [x] Deploy job-access lesefunksjon; eksisterende jobb er MCS Service AS og ikke slettet
- [ ] UI krever publisering; faktisk Thomas/Mats-bearer og standalone-innlogging må kontrolleres av brukerne (ingen autorisert kontoovertakelse)

# Kalenderstatus fra jobbskuff – 16. november

- [x] Skill historisk personlig feil, aldri forsøkt kø, faktisk Graph-feil og akseptert e-post
- [x] Trygge kalenderknapper fra lesebekreftet personlig kobling; ingen dispatcher/full resend; lesepunkt deployet
- [x] Auditvisning for utgått/ukjent mottaker uten å endre kø; 875 tester bestått, siste bygg OK, isolert PC/mobil kontrollert
- [ ] Publisering av jobbskuffens UI kreves; faktisk innlogget produksjonsvisning ikke testet, ingen produksjonswrites/utsending

# Montørens jobbinfo – 16. november

- [x] Flow-sjekk: Min dag, Mine, kalender, PC/mobil jobbhjem, jobbinfo, akseptlenke, infomail/påminnelse, RLS/RPC og varseltrigger lest; rette visning av rejected/reschedule_requested i tre svarvisninger
- [x] Egen tildeling viser jobbinfo også med planleggerrettighet; planlegger ser direkte events.description uten bestillingstilgang

- [x] Read-only diagnose: Mats aktiv tildeling/ansettelse/modultilgang; rejected filtreres ikke i Min dag/Mine; full description finnes, PC-forside manglet direkte jobbinfo
- [x] Delt jobbinfo på Min dag og montørens prosjekthjem: egne arbeidsdager, separate montørsvar; job-access deployet, ingen status-/dataendringer
- [x] 868 tester + siste build OK; jobbinfo visuelt mocktestet PC/mobil; RLS testet isolert; ingen innlogging som Mats eller utsending
- [ ] Mats faktiske appsession/valgt visning ikke verifisert uten godkjent innlogging; publisering av UI må utføres av eier

# Kalenderpilot – trygg velger 16. november

- [x] Erstatt UUID-felt med jobbsøk, tildelt montør og faktiske arbeidsdager; eksplisitt dagbekreftelse (tidligere fullført)
- [x] Lesetest før simulering; ingen frigivelse/skriving uten separat godkjenning (tidligere fullført)
- [x] Isolerte tester; produksjonsdata kun lest (tidligere fullført); pilotkortets egen visuelle verifisering ikke del av denne jobbskuffrettelsen

# Godkjenningsvarsler 12. november

- [x] Read-only diagnose: 8 approved + 8 all_approved fra global admintrigger, 5 approval_pending fra handle-approval; ingen dokumentert push-levering
- [x] Én transaksjonell kilde, relevant mottakerutvalg og overgangsidempotens; migrasjon 0093 aktiv og handle-approval deployet
- [x] Isolerte tester: én/flere montører, tilgang, køet samtidighet/replay, rollback og selvvarsling; 802 tester bestått
- [x] Verifisering: produksjonstriggere aktive, eksisterende 21 rader urørt, sentral app OFF/dry-run ON; ingen produksjonsrespons testet

# Flerdags kalender ende-til-ende (jobb 60570-funn)

- [x] Per-dag plankjerne: delt ren TS (bygg plan per jobb×montør×dag, idempotensnøkler, diff for endring/fjerning, Europe/Oslo)
- [x] Mapping-tabell job_calendar_day_links (migrasjon, GRANT, RLS)
- [x] calendar-write-sync: én Outlook-hendelse per (jobb, montør, dag) via eksisterende personlig-token-vei; legacy én-hendelse beholdes uten planblokker
- [x] create-approval: infomail/aksept lister ALLE planlagte dager
- [x] UI: per-dag/per-montør leveringsstatus + samleindikator; montørflate «Outlook mangler»-merke
- [x] Mock-testharness: flerdag, endret dato, fjernet montør, dobbelklikk/idempotens, partial fail, replay, TZ/DST
- [x] Full test (751 grønne) + deploy; job-outlook-app-sync forblir AV/dry-run
- [ ] Publisering av tidligere UI-endringer må bekreftes av eier; ikke del av godkjenningsrettelsen
- [ ] Mats kalenderdekning blokkeres av manglende personlig kobling inntil sentral app har secrets + godkjent Graph-pilot; Emil 60570 begge dager bekreftet, ingen replay
- [x] CRM e-post fra selgerens egen konto (steg 3–4) – bygget, sending av til godkjenning

- [x] Avtalevakt-diagnostikk RBAC-only (venter: Simen roterer hemmelighet)

## Tilgang – venter på Thomas (09.12.2026)
- Koble Bestillinger-reglene til selskapsavgrenset sjekk: 2 BusBar-brukere mister listeinnsyn i MCS Service-bestillinger (én beholder 1 deltakelse).
- Gammel admin-snarvei: Sindre og Mats får Fagstøtte/HMS kun via den; krever eksplisitt rettighet før fjerning.
- Duplisert «Ressursplan»-rolle: rollen med security.view brukes av 1 medlemskap; sammenslåing fjerner security.view for den personen.
- Innlogget nettlesertest av Personer-kortet.

- [x] Fase 3B: opplasting selskapsavgrenset, 28 anonyme interne funksjoner stengt
- [ ] Venter Thomas: avdelingsdata/håndheving, eldre admin Sindre/Mats, Andre Midtgards rester
