# 1. Bazat e zhvillimit të aplikacioneve

## Përshkrimi
Kino Prishtina është aplikacion web demonstrues që zgjidh problemin e organizimit të shfaqjeve dhe rezervimeve të biletave. Përdoruesi mund të shohë shfaqjet, të kërkojë filma dhe të menaxhojë rezervimet. Përdoret nga vizitorët dhe operatori i kinemasë. Të gjitha emrat, filmat, kinematë dhe rezervimet janë fiktive.

## Arkitektura
![Arkitektura](arkitektura.png)

Në sistemin e plotë, frontend-i komunikon me backend-in, i cili kontrollon kërkesat dhe komunikon me bazën SQL. Në prototipin e këtij projekti, GitHub Pages shërben vetëm HTML, CSS dhe JS. Nuk ka backend aktiv; JavaScript kryen logjikën në shfletues dhe localStorage ruan rezervimet lokalisht. Modeli SQL testohet në mënyrë të pavarur në phpMyAdmin; nuk lidhet drejtpërdrejt me faqen.

## SDLC
| Faza | Çfarë bëhet në projekt |
|---|---|
| Planifikimi | Përcaktohet problemi, tema, afati dhe detyrat. |
| Analiza | Identifikohen përdoruesit dhe kërkesat funksionale/jofunksionale. |
| Dizajnimi | Krijohen skica, entitetet, ERD-ja dhe algoritmi. |
| Implementimi | Ndërtohen HTML, CSS, JavaScript dhe skedarët SQL. |
| Testimi | Provohen funksionet, kufijtë, ruajtja dhe kufizimet SQL. |
| Publikimi | Projekti ngarkohet në GitHub dhe aktivizohet Pages (kryhet nga nxënësi). |
| Mirëmbajtja | Raportohen gabimet dhe korrigjimet bëhen me commit-e të reja. |

## Algoritmi: kontrolli i vendeve të lira
![Flowchart](flowchart.png)

Pseudokodi i funksionit availableSeats:

```text
FUNKSIONI vendeTeLira(shfaqjaId, perjashtoId)
    kapaciteti = gjejShfaqjen(shfaqjaId).kapaciteti
    rezervuar = 0
    PËR ÇDO rezervim NË rezervimet
        NËSE rezervim.shfaqjaId = shfaqjaId DHE rezervim.id ≠ perjashtoId
            rezervuar = rezervuar + rezervim.sasia
        FUND NËSE
    FUND PËR
    KTHE kapaciteti - rezervuar
FUND FUNKSIONI
```

Kushti kontrollon nëse rezervimi i përket shfaqjes së zgjedhur dhe nuk është vetë rezervimi që po modifikohet. Cikli kontrollon të gjitha rezervimet. Shembull: 80 vende – 2 bileta = 78 vende të lira.

## Teknologjitë
- HTML: struktura semantike, navigimi, formulari, tabela.
- CSS: ngjyrat, layout-i, responsive design, fokusimi i kontrolleve.
- JavaScript: vargjet e objekteve, CRUD i rezervimeve, filtrimi, validimi, statistikat dhe localStorage.
- SQL: krijimi i tabelave, çelësat primarë/të huaj, kufizimet dhe të dhënat fillestare.

## Tabelat
| Tabela | Çfarë ruan |
|---|---|
| kinemate | Kinematë dhe qytetin |
| filmat | Titullin dhe kohëzgjatjen e filmave |
| zhanret | Listën e zhanreve |
| filmi_zhanri | Lidhjet N:M mes filmave dhe zhanreve |
| shfaqjet | Filmin, kinemanë, datën, orën, çmimin, kapacitetin |
| biletat | Rezervimet fiktive me shfaqjen dhe sasinë |

## Licencat
Licenca e përzgjedhur për kodin: MIT (shih LICENSE). Fontet e sistemit nuk shpërndahen me projektin; nuk përdoren fonte, ikona grafike apo fotografi të shkarkuara. Shenja ▶ është karakter Unicode; ilustrimet, skicat dhe stili CSS janë krijuar për projektin me ndihmën e IA. Nuk ka materiale të jashtme për t'u licencuar.

## Kostoja e vlerësuar (shembull fiktiv)
- Analizë 3 h, dizajn 5 h, programim 8 h, testim 4 h, publikim/dokumentim 4 h = 24 h.
- 24 h × 8 €/h = 192 €.
- Shpenzime të vlerësuara = 10 €.
- Fitimi i planifikuar = 20% × (192 + 10) = 40,40 €.
- Çmimi i projektit = 192 + 10 + 40,40 = **242,40 €**.
Nuk është pagesë reale; nxënësi mund ta përshtatë me orët e punës së vet.
