# Revisjon av tilgangsstyring i MCS Hub – funn og plan

## Rotårsak: Bestillinger
- Menyen krever `module.orders` (src/components/AppSidebar.tsx:79, src/components/MobileTabBar.tsx:153), men nøkkelen finnes ikke i rettighetskatalogen (src/lib/permission-labels.ts:35–53 og listen på 187–191), ikke i `permissions`-tabellen og ikke i noen rolle i `role_permissions`.
- Den kan derfor ikke hukes av i Roller/Personer, og alle uten global admin-rolle (`isAdmin`, AppSidebar.tsx:170) mister menypunktet. Rune har ingen global rolle, bare medlemsrollen «Planlegger/Admin», og ser det derfor ikke.
- Det er heller ikke en modul i selskapsmatrisen (`CompanyModule`, src/lib/company-module-access.ts:1).

## Planlegging
- Menyen viser den alltid (AppSidebar.tsx:74, `alwaysVisible`), men siden er sperret av selskapsporten `planning` (company-module-access.ts:31, AppLayout.tsx:149).
- Rune har `planning:admin` i MCS Service AS, så han skal ha tilgang når MCS Service er valgt selskap. Jeg kan ikke bekrefte fra her hva han ser i nettleseren; sannsynligvis er et annet selskap valgt, eller så har matriseoppslaget feilet. Det bekreftes i trinn 1.
- Planlegging finnes bare i kortet for selskapstilgang (src/components/person/CrossCompanyAccessCard.tsx:16), ikke i rolle- eller rettighetsvisningen. Det forklarer at den «ikke kan hukes av».

## Runes faktiske tilgang (bare lest)
- Har ingen globale roller og ett aktivt medlemskap i MCS Service AS med rollen «Planlegger/Admin».
- Har selskapstilgang på admin-nivå for alle åtte moduler i MCS Service.
- Har omkring 50 personlige overstyringer (alle «tillat»), blant annet `admin.manage_users`, `admin.manage_companies` og `postkontor.admin`. De to admin-rettighetene må vurderes mot regelen om at han ikke skal ha systemoppsett.
- Mangler `module.orders` og `module.fag`. Rollen hans har ikke `module.fag`.

## Sikkerhetshull og avvik
1. **Bestillinger i backend:** `order_form_submissions` gir lesing og endring til alle selskapsmedlemmer (`is_company_member`), uavhengig av modultilgang. Den tilgangsbegrensede John kan dermed lese og endre alle bestillinger via API-et. Endringsregelen heter «Admins can update», men sjekker bare medlemskap.
2. **Ruter uten egen port:** `/orders/*` (src/App.tsx:644–648) har ingen ruteport. Menyen er eneste sperre.
3. **Planlegging:** menyvisningen og ruteporten er uenige.
4. **Global admin-rolle overstyrer alt:** `isAdmin` overstyrer `module.*` (AppSidebar.tsx:215). Det er en hardkodet rolle-bypass.
5. **Manglende moduler vises som standard:** `isModuleVisible` (src/hooks/useModuleVisibility.ts:66–77) viser moduler som mangler bryter i `module_settings`. Det gjelder blant annet orders, absence, fag, invoice_basis, hms og planning. Dette slipper nye moduler gjennom i stedet for å stenge dem ute.
6. **Utdatert katalog:** `module.products` og `module.purchasing` ligger fortsatt i katalogen, selv om modulene er fjernet. To roller heter «Ressursplan» (én med mellomrom til slutt). `permissions`-tabellen har bare `module.hms`, mens katalogen ligger i frontend.

## Forslag: ett sentralt modulregister
- Én tabell, `app_modules`, med nøkkel, navn, ruteprefikser, menynøkkel, om modulen er selskapsavgrenset, standard per rolle og status. Meny, mobilmeny, ruteport, administrasjonsvisning og backend-sjekk leses fra samme kilde.
- Prioritet: personlig avslag, så personlig tillatelse, så rollestandard, så avslag. Alt avgrenses i tillegg av selskapsmatrisen og den globale bryteren. Superadmin er eneste unntak, og det auditeres.
- Nye moduler stenges ute til de er registrert og tildelt, både i meny, rute og backend.
- Bevaring: før endringen tas et øyeblikksbilde av effektiv tilgang per bruker. Etter migreringen sammenlignes før og etter, og ingen legitim tilgang skal forsvinne utilsiktet.

## Byggerekkefølge (etter godkjenning)
1. Lese-sjekk av Runes valgte selskap og matrisesvar i nettleseren.
2. Registeret, og migrering av eksisterende `module.*`, selskapsmoduler og brytere inn i det. Legg til orders, fag og planning.
3. Gi `module.orders` til «Planlegger/Admin» og «Superadmin»; Montør får ikke Bestillinger. Rune får Bestillinger gjennom rollen sin.
4. Felles ruteport fra registeret, også for `/orders` og `/planlegging`.
5. Backend: stram inn lesing og endring på bestillinger til modultilgang eller deltakelse, med samme mønster som i HMS.
6. Rydd katalogen: fjern de utdaterte modulene og den dupliserte rollen.
7. Vis i administrasjonen hvor hver tilgang kommer fra (rolle, overstyring eller selskap).

## Testmatrise

| Bruker | Bestillinger | Planlegging | Ressursplan | Admin |
|---|---|---|---|---|
| Superadmin | ja | ja | ja | ja |
| Rune (MCS Service) | ja | ja | ja | nei (bare operative deler) |
| Rune i annet selskap | nei | nei | nei | nei |
| Montør / John | bare egne via deltakelse | nei | nei | nei |
| Ekstern med lenke | bare egen sporing | bare invitert prosjekt | nei | nei |

Hver rad testes i meny, rute, API-lesing og API-endring, og nye moduler skal være stengt som standard.

## Åpne spørsmål
- Skal Runes `admin.manage_users` og `admin.manage_companies` fjernes i tråd med regelen om at han ikke skal ha systemoppsett?
