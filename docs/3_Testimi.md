# 3. Testimi i aplikacioneve

## Plani i testimit
- Qëllimi: verifikimi i RF1–RF6 dhe RNF1–RNF3.
- Fushëveprimi: CRUD, kërkim, statistika, validim, kapacitet, localStorage, responsive dhe SQL.
- Mjedisi: shfletues Chromium/Chrome/Edge, desktop 1280 px dhe telefon 390 px; SQL në phpMyAdmin (MySQL 8.0.16+ ose MariaDB me CHECK).
- Të dhënat: 5 rezervimet fillestare dhe emra demonstrues; përdoret profil testimi pa të dhëna reale.
- Orari: testim lokal deri më 17.12, SQL/Pages dhe ritestim deri më 20.12.
- Kriteret e përfundimit: 10 rastet kalojnë; nuk ka gabime kritike; dy INSERT-et SQL refuzohen; smoke testi online kalon. Në rast dështimi korrigjohet dhe ritestohet.

## Kontrolli i kërkesave të paqarta
| E paqartë | Rishkrimi i matshëm |
|---|---|
| Aplikacioni duhet të ketë rezervime të mira. | RF2: emër 2–60, shfaqje ekzistuese, sasi e plotë 1–6 dhe vende të mjaftueshme; përndryshe mesazh dhe asnjë shtim. |
| Faqja duhet të funksionojë në telefon. | RNF1: në 390 px formulari dhe kontrollet përdoren pa horizontale në gjithë faqen; tabela mund të ketë scroll brenda vetes. |

## Analiza e rrezikut
Shkalla 1 (e ulët) deri 5 (e lartë); prioriteti = gjasa × dëmi.
| Funksioni | Gjasa | Dëmi | Pikët | Prioriteti |
|---|---:|---:|---:|---|
| Shtimi/validimi | 4 | 5 | 20 | 1 |
| Ruajtja lokale | 3 | 5 | 15 | 2 |
| Ndryshimi/fshirja | 3 | 4 | 12 | 3 |
| Kërkimi/statistika | 2 | 3 | 6 | 4 |

## Skenarët
- S1: Regjistro rezervim të vlefshëm, pastaj provo mungesë emri, sasi jashtë kufirit dhe shfaqje pa vende.
- S2: Ndrysho një rezervim ekzistues dhe më pas fshije pas konfirmimit.
- S3: Kërko një film dhe një vizitor; verifiko numrat dhe totalet.
- S4: Shto një rezervim, rifresko faqen dhe kontrollo të dhënat.

## 10 test cases
P = pozitiv, N = negativ, K = kufitar/i pazakontë. Fillo çdo test me të dhënat fillestare përveç kur tregohet ndryshe. Për reset lokal përdor profil testimi të ri, ose F12 → Application → Local Storage → fshi vetëm çelësin kino-prishtina-bookings-v1 dhe rifresko.

| ID | Tipi | Parakushti | Hapat | Të dhënat | Rezultati i pritur |
|---|---|---|---|---|---|
| TC01 | P | Faqja e hapur | Shiko kartat; kërko film | Përtej Yjeve | Fillimisht 5 karta, pas kërkimit vetëm 1 |
| TC02 | P/K | 5 rezervime | Plotëso formularin dhe ruaj | Test 06, shfaqja 1, sasia 1 | 6 rezervime, 13 bileta, 63,00 € |
| TC03 | N | Faqja e hapur | Plotëso me emër bosh dhe ruaj | bosh, shfaqja 1, 2 | Mesazh emri; 5 rezervime |
| TC04 | N/K | Faqja e hapur | Provo dy sasi dhe ruaj secilën | Test, shfaqja 1, 0 dhe 7 | Të dyja refuzohen; 5 rezervime |
| TC05 | P/K | 5 rezervime | Ndrysho rezervimin e parë dhe ruaj | Sasia 6 | 5 rezervime, 16 bileta, 79,50 € |
| TC06 | P/N | 5 rezervime | Fshi rezervimin e parë; anulo; provo përsëri dhe konfirmo | Vizitori 01 | Anulimi s'fshin; pas konfirmimit 4 rezervime, 10 bileta, 46,50 € |
| TC07 | P/K | Faqja e hapur | Kërko rezervim dhe pastaj tekst të panjohur | Vizitori 03; zzzz | 1 rresht dhe pastaj mesazh bosh; statistikat globale mbeten 5, 12, 57,50 € |
| TC08 | P | 5 rezervime | Shto, rifresko faqen | Test Reload, shfaqja 1, 2 | Rezervimi mbetet; 6 rezervime, 14 bileta |
| TC09 | K | Faqja e hapur | Shto tekst që duket HTML | <img src=x onerror=alert(1)>, shfaqja 1, 1 | Shfaqet si tekst, asnjë element img/alert nga inputi |
| TC10 | K | Shfletues me DevTools | Kalo në 390 px; përdor formularin dhe fokusin me Tab | 390×844 | Faqja pa overflow horizontal; etiketat dhe kontrolli funksionojnë |

## Klasat e ekuivalencës dhe vlerat kufitare
Fusha sasia: klasë e vlefshme, numrat e plotë 1–6; klasa të pavlefshme 0 ose më pak, 7 ose më shumë, dhjetore, bosh ose jo numerike. Kufijtë: 0 (jo), 1 (po), 2 (po), 5 (po), 6 (po), 7 (jo). TC02, TC04, TC05 mbulojnë kufijtë kryesorë; provo edhe 2.5 dhe fushën bosh.

## Matrica e gjurmueshmërisë
| Kërkesa | Testet |
|---|---|
| RF1 | TC01 |
| RF2 | TC02, TC03, TC04, TC09 |
| RF3 | TC05 |
| RF4 | TC06 |
| RF5 | TC02, TC05, TC06, TC07 |
| RF6 | TC08 |
| RNF1 | TC10 |
| RNF2 | TC09 |
| RNF3 | TC03, TC04, TC10 |

Kontroll shtesë i kapacitetit: mbush një shfaqje me rezervime nga 1–6 deri në kapacitet, pastaj provo një biletë shtesë; duhet të refuzohet. Për SQL shih dokumentin e dizajnimit.

## Evidenca e ekzekutimit
Shih [rezultatet lokale](rezultatet_testimit.md) për provat e kryera në mjedisin e zhvillimit. Nxënësi riteston në kompjuterin e vet dhe në Pages para dorëzimit; nuk shënohet PASS për test të pakryer.
