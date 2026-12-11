# Fase 3C – avgrenset beslutningsgrunnlag (11.12.2026)

Kun intern bruk hos Thomas. Read-only kartlegging av faktisk rolle-/medlemskapsgrunnlag; ingen roller, arbeidsforhold eller kontostatus er endret.

## Hva dagens data beviser
- Thomas og Simen har eldre super_admin samt Superadmin i v2. Legitimitet bevares. Simen har i tillegg Planlegger/Admin og to medlemskap i samme selskap (ett med Jaren), som forklarer doble modulrader. Visningen dedupliserer identiske modulnøkler; ingen medlemskap fjernes.
- Rune har MCS Service-medlemskap med Planlegger/Admin, 56 personlige overstyringer og åtte company_module_access-grants på admin-nivå i MCS Service. Bruker-/selskapsadministrasjon bevares.
- Kim har aktiv konto uten aktivt user_memberships-medlemskap, ingen v2-roller eller company_module_access-grants i den leste projeksjonen. Dette betyr **ikke** at han mangler alle oppdragstilganger: konkrete deltaker-/ansettelses-/Planlegging-kilder er ikke fullstendig simulert. Ingen endring.
- Sindre har eldre admin, to globale v2-roller (Prosjektleder/Planlegger/Admin), aktive medlemskap i Service, Elektrotavler/Mjøndalen og BusBar. Ingen personlige overstyringer eller company_module_access-rader i utvalget.
- Mats har eldre admin, samme to globale v2-roller, ett MCS Service-medlemskap uten avdeling, åtte overstyringer (sju allow: kalender busy, kontrakt read/edit/admin, regelverksvurdering, SharePoint view/link; én deny: calendar.delete_events). Ingen company_module_access-rader i utvalget.
- Andre har deaktivert user_accounts-konto, men people.is_active=true, eldre montør, Montør+Prosjektleder i v2 og åtte deny-overstyringer. Ingen aktive medlemskap. Forskjellen mellom person og konto skal ikke «repareres» automatisk. Sperret Microsoft-status ble ikke kontrollert på nytt.

## Konkret foreslått minsteprofil – ikke gjennomført
| Person | Før (lagret grunnlag) | Foreslått etter | Må godkjennes før endring |
|---|---|---|---|
| Sindre | Eldre admin + globale Prosjektleder/Planlegger/Admin; tre selskaper, én avdeling | Ingen eldre admin eller bruker-/selskaps-/security-administrasjon. Prosjektleder i eksplisitt godkjent selskap/avdeling, Ressursplan se/planlegg der arbeidsbehovet er bekreftet; konkret objektdeltakelse i andre selskaper. Fagstøtte og nødvendig HMS gis eksplisitt, ikke gjennom gammel admin. | Primær operativ rolle og avdeling; arbeid i Service; legitime konkrete BusBar-oppdrag. Tidligere beslutning: ikke administrere BusBar. Før/etter må ta hensyn til både v2 og medlemskapsrolle. |
| Mats | Eldre admin + globale Prosjektleder/Planlegger/Admin; Service; åtte overstyringer | Prosjektleder/planlegger begrenset til Service, ingen sikkerhets-/bruker-/selskapsadministrasjon. Behold avslag på kalendersletting. Behold kontrakt/SharePoint bare i bekreftet omfang. Gi Fagstøtte/HMS eksplisitt før eventuell adminfjerning. | Trenger han selskapsvid planlegging, kontrakt-admin og HMS-redigering eller bare lesing? Ikke anta avdeling der data ikke finnes. |
| Andre | Konto deaktivert, rolletildelinger og avslag bevart | Konto forblir deaktivert; roller kan senere pensjoneres gjennom auditert, godkjent tilgangsendring uten å slette historikk. Ingen endring av person/ansettelse eller Microsoft. | Godkjenn separat arkivering/revokering med datert før/etter og kontroll av session-/offboarding-regler. Ingen reaktivering eller kontakt. |

## Observerte konsekvenser, ikke ferdig verifisert effektiv tilgang
- Planlegger/Admin gir eksplisitt module.orders, admin.manage_users, admin.manage_companies og security.view; Prosjektleder gir security.view. Bare å fjerne eldre admin er **ikke** tilstrekkelig minste-privilegium.
- Ingen av de to rollene gir module.hms/module.fag i det kontrollerte utvalget. Fjerning av eldre admin kan derfor påvirke HMS/Fagstøtte. Behov og tilsvarende eksplisitte moduler må bekreftes først.
- has_company_access har flere kilder (aktive ansettelser, eldre roller, company grants og planning grants). Modultabell alene viser ikke alle objekter eller handlinger.
- _access_matrix er korrekt stengt for den read-only datarollen. Forsøk på live funksjonskall ble avvist. Ingen omgåelse eller ny superadmin-tildeling brukt.
- Ny admin_user_access_context leser kildene kun som autentisert global superadmin. admin_effective_module_access gir servermodulresultat; UI bruker server_allowed for badge og kaller kildekonflikt «Avvik i beregning», ikke «Kun meny». Faktisk meny og personlige skjulvalg er ikke observert av SQL-matrisen.

## Før/etter-gate
Ingen navngitt tilgang endres nå: etter = før for roller, medlemskap, ansettelse og konto. Forslagene over er ikke en påstand om testet live effektiv profil.
Før godkjent endring må Thomas/Simen lese dagens innloggede serverresultat, alle relevante selskaps-/avdelings-/objektgrants og dokumentere view/edit/admin per modul og konkret oppdrag. Kandidatene simuleres isolert. Snapshot-diff må sammenligne server_allowed samt allowed/source og skille manglende rad fra avslag; eksisterende snapshotfunksjon gjør ikke alt dette. Historiske snapshots skal ikke endres.
