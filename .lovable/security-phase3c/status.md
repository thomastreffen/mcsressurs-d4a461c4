# MCS Hub sikkerhetsfase 3C – 11.12.2026

## Grunnlag og grense
Fase 3B, commit 062cb1f2. Preview deler produksjonsdatabasen. Det er ikke et isolert testmiljø. Alle automatiserte tester bruker lokale syntetiske data eller mocket nettverk, aldri ekte person-/kundedata.

## Verifisert dagens metadata
| Ressurs | Antall (inkl. historiske/soft-delete) | Avdeling satt | Mangler selskap |
|---|---:|---:|---:|
| Jobber/prosjekter (events) | 337 | 0 | 0 |
| Planleggingsprosjekter | 12 | 3 | 3 |
| Tilbud | 15 | 0 | 0 |
| Dokumenter | 32 | 0 | 0 |
| Kalkyler | 34 | 0 | 1 |
| Leads | 1 | 0 | 1 |
| Bestillinger | 65 | Ingen avdelingskolonne | 0 |
Fire aktive avdelinger, alle i ett selskap. 3/20 aktive medlemskap og 3/23 user_scopes har avdeling. De kontrollerte overordnede koblingene (events→events/planning, offers→calculations, calculations→leads) ga 86 relasjoner, alle samme selskap, ingen med overordnet avdeling. Dette er ikke en fullstendig gjennomgang av alle dokument-/bestillingskoblinger. Ingen automatisk historisk avdeling kan forsvares ut fra denne tellingen.

## Implementert og aktivt i Lovable Cloud
Migrasjon 0154:
- Eksakt user_has_company_access(uuid,uuid) er ikke lenger kjørbar anonymt; authenticated/service_role beholdt. Ingen anonyme policyer avhenger av helperen etter endringen.
- Restriktiv meldingsregel delt i anon og authenticated. Ekstern regel beholder nøyaktig tidligere offentlige grener (eldre mottakersnapshot NULL eller is_visible_to_customer); innlogget regel beholder selskaps-/deltakergrenene. Ingen permissiv/tokenregel utvidet, ingen token-RPC endret. Andre eksisterende regler avgjør fortsatt om et offentlig token får lese en konkret melding; NULL-snapshot alene er ikke en ny offentlig tillatelse.
- admin_organization_inventory returnerer bare ID, organisasjonsmetadata, soft-delete-markering og eksplisitte kildereferanser; 100 rader per side og allowlist på syv ressurstyper. Ingen tittel/e-post/filtekst/token/filsti.
- admin_user_access_context leser kontoaktivitet, medlemskap/rolle/omfang/overstyringer og eldre roller. Begge nye RPC-er krever auth.uid + is_global_superadmin i handleren. Ingen skriver.
- Live grants og restrictive policy-roller kontrollert etter migrasjon. Ingen forretningsrader, kontotilstand, ansettelse eller tildelinger endret.

## Implementert i appkode – ikke publisert i denne fasen
- Admin → Organisasjon → Ressurser og avdeling: komplett sideinnhenting for syv ressurstyper, tydelig selskap/avdeling/uavklart, kildereferanser og manuelt før/etter uten lagre-/flyttfunksjon. Feil eller endret antall avbryter kartlegging; ikke falsk grønn tomtilstand.
- Entydig overordnet kilde krever samme selskap, samme gyldige aktive avdeling og ingen uavklart/motstridende forelder. Eksisterende avdeling beholdes. Dagens ansattprofil brukes aldri til historikk.
- Personer → Tilgang: read-only Rolle, omfang og arv, separat kontoaktivitet og eldre roller. Eksisterende servermodulresultat skilles fra beregnet kilde og objekt-/handlingstilgang. Identiske modulrader fra flere medlemskap vises én gang, ingen medlemskap endres.
- Tydelig treveis valg er tilgjengelig i manuell forhåndsvisning: Felles for selskapet / Tilhører avdeling / Avdeling uavklart. Det lagres **ikke** på ressurser ennå.

## Større avdelingsendring – klargjort/testet, IKKE aktiv
organization-schema-proposal.sql er en **ikke anvendt** additiv kandidat: eksisterende company_id/department_id bevares, Bestillinger får department_id, syv ressurstyper får resource_scope. Ingen backfill/default som feilklassifiserer historikk. Trigger validerer selskaps-/avdelingsmatch og autorisert valg, øvrig RLS beholdes. Bestillings-overstyring er foreløpig global-admin-only; autorisasjonskartlegging for intern ordre-edit er en godkjenningsgate.
Kandidaten er testet i PGlite. Ikke plassert i migrations-journalen og kan ikke bli aktiv ved publisering.
Nye opprettings-/redigeringsskjema for alle syv typer er **ikke ferdig koblet til lagring**; de skal kobles etter konkret godkjenning av kandidat, per modul med servervalidering, eksisterende objekt-endrekontroll og append-only endringsaudit. Ingen generell live schemautrulling ble gjort.

## Avdelingsautorisasjon – kandidat, ingen bred aktivering
Eksisterende RLS er fortsatt fasit. En testet previewDepartmentDecision er en ekstra AND-guard: kan aldri åpne det dagens objektregel nekter; inaktive avvises; selskapsvidt eksplisitt omfang dekker avdelinger; passende avdelingsomfang dekker bare egen avdeling; eksplisitt objekt-view/edit bevares på tvers og gir ikke selskapsadministrasjon. Fellesressurser gir samme-selskap-lesing innen eksisterende regel, redigering trenger selskapsomfang eller objekt-edit. Uavklart avdeling beholder dagens regel og merkes review – ingen påstand om isolering.
department-permission-candidate.sql leser eksisterende user_roles_v2, medlemskapsroller og overstyringer, med aktiv konto/selskaps-/avdelingsvalidering og deny før allow før rolle. Ingen legacy admin-bypass legges inn. user_scopes må fortsatt begrense dataomfang; det er ikke et permission-grant. Ingen ny parallell tilgangstabell eller automatisk ansettelse.
Kandidaten er ikke full autorisasjonsimplementering: krev faktisk ressursselskap/avdeling, serverløst aktør/handling og alle live objektdeltakerregler før produksjonscutover. Ukjent avdeling må ikke bli «felles» for å unngå tilgangsfeil.

## Publiseringsdifferanse
Publish state lest 11.12: publisert 06:54:16 UTC på commit **062cb1f2**. Dette omfatter allerede tidligere brukerimport og Ressursplan-read-only-fiksen fra fase 3/3B. De er ikke en ny upublisert pakke nå. Ingen diff på useScheduleBlocks eller tidligere import mot publisert commit. Lesekoden filtrerer fortsatt ghost-rader i minnet; kaller ikke sweep/opprydding og endrer ikke lagrede blokker.
Nytt å publisere: Organisasjon-kartlegging, Personer-tilgangsgrunnlag og korrigert servermodulbadge. Avhengighet: 0154 er allerede live. Ingen nye Edge Functions, Graph-kall, e-post eller køaktivering. Publisering innfører ikke de to staged SQL-kandidatene eller avdelingshåndheving.
Driftskonsekvens: superadmin leser hele organisasjonsmetadata i små sider; ingen normalbruker-endring. Offentlig helper stengt, tokenfunksjoner bevart. En ekte innlogget helflyt må kontrolleres av Thomas/Simen før godkjenning; self-session kunne ikke leveres, og ingen konto/rolle ble opprettet for testing.
Rollback: skjermendring kan trekkes tilbake med ny kodecommit; behold helper-revokering og privat lagring. Databasejustering bare fremovermigrasjon med samme/strengere vern, aldri gjenåpning av PUBLIC-grant eller offentlig bucket. Ingen restore av forretningsdata trengs.

## Tester
37 relevante funksjons-/isolerte databasetester bestod (inkl. fase 3/3B), fire UI-regresjoner bestod. Hele suiten: **1548 tester i 183 filer bestod** (bun run test -- --maxWorkers=2). PC 1280×1800 og mobil 390 med syntetiske API-svar: avdelingsvalg, manual preview uten save, deaktivert konto og serveravvik kontrollert; faktisk /admin/organisasjon, /admin/personer og import avviser anonyme. Skjermbilder lest. Utviklings-WebSocket meldte sandbox-nettverksavslag; ingen pageerror. Dette er ikke test som faktisk produksjonsbruker.

## Risikoregister og ansvar
| ID | Risiko / evidens | Status | Eier / neste steg |
|---|---|---|---|
| C01 | Offentlig medlemskapshelper | Lukket avgrenset/live; grants og syntetiske tillatt/avvist kontrollert | Utvikling; ekte tokenhelflyt før publiseringsgodkjenning |
| C02 | Avdeling mangler på nesten alle kjerneressurser; Bestillinger mangler kolonne | Åpen – ingen avdelingsisolering påstås | Thomas: godkjenn additiv metadata, per-modul skjema og audit uten backfill |
| C03 | Bred avdelingscutover kan skade legitim samhandling | Ikke aktivert; kandidater testet | Thomas/IT: konkret før/etter per selskap/avdeling/objekt, deretter særskilt godkjenning |
| C04 | Eldre/global admin og overlappende security/admin grants | Uendret, arbeidsbehov uavklart | Thomas: interne minsteprofilforslag og isolert simulering før rolleendring |
| C05 | Deaktivert konto med person aktiv og roller igjen | Ingen automatisk rydding, historikk bevart | IT/Thomas: auditert offboarding-/sessionverifikasjon; separat godkjenning |
| C06 | 310 private jobbvedlegg | Privat og filantall bekreftet; tidligere write/read-tester gjentatt | IT/Thomas: ekte autorisert les/opplasting på konkrete oppdrag |
| C07 | Ukoblede filstier beholder eldre aktive-brukerregel for skriving | Åpen fra 3B; ikke utvidet | Utvikling/Thomas: kartlegg kildeobjekter før strengere regel |
| C08 | Full autentisert allow/deny/API-helflyt og matrisediff ikke ferdig | Åpen | Thomas/Simen: isolert miljø og riktig session; snapshot-diff må inkludere server_allowed og manglende rader |
| C09 | Region/DPA/underdatabehandlere/AI-retensjon, MFA, backup/restore, logg/retensjon og beredskap | Uavklart, ingen infrastrukturell endring | MCS/Advania: dokumenterte innstillinger/avtaler og restoreøvelse |

Konsernutrulling: **NO-GO**. Ingen godkjenning for sikkerhetsgradert materiale. Neste sikkerhetsrapport til Stian/Advania bør bruke anonymisert status-/evidensgrunnlag, ikke intern navngitt tilgangsmatrise eller nøkler.
