# 🎯 Lokal: pikado turniri koji se vode sami

**Lokal** je sistem za pikado turnire u kafiću ili klubu. Organizator napravi turnir na telefonu, mečevi sami idu na table, rezultati sami stižu sa Autodarts tabli, a TV u lokalu prikazuje sve uživo i proziva igrače glasom.

Nema papira, nema vikanja „ko je sledeći“ i nema prepisivanja rezultata.

Sve na jednoj adresi: **turnirdarts.rs** (turnir, instalacija, uputstva). U lokalu sa serverom: **lokal-server.local**. Postavljanje i korišćenje, korak po korak: [uputstvo](UPUTSTVO.md). In English: [What Lokal is](ABOUT.md).

---

## Šta dobijate

### 📱 Turnir na telefonu
- Pravi se za par minuta: imena igrača (ili parova), format, broj legova, table. Stalni igrači se pamte, pa se biraju dodirom.
- **Formati**: grupe (jedna grupa je svako sa svakim, sa eliminacijom posle ili samo tabela), nokaut, dupla eliminacija (gornji i donji kostur, veliko finale). Meč za treće mesto, nasumičan žreb ili nositelji, pojedinačno ili u parovima (i nasumični parovi).
- **Igra i legovi**: 301 / 501 / 701 (double in/out) ili kriket; broj legova posebno za grupe, nokaut, donji kostur i finale.
- Radi na telefonu, tabletu i laptopu, u browseru, i na iPhone-u. Ništa ne mora da se instalira, a može da se doda na početni ekran kao aplikacija.
- Zaštićeno PIN-om: turnir vodi samo organizator.

### 🎯 Table rade same
- Kad se tabla oslobodi, sama uzima sledeći meč iz reda, i to samo meč čiji igrači nisu na drugoj tabli.
- U grupama svaka grupa igra na svojoj tabli, a na TV-u kod svake table piše ko igra sledeći, da se igrači spreme.
- Sa **Autodartsom**: na tabli se sam otvori lobby sa pravom igrom i legovima i upisanim imenima. Igrači samo pritisnu Start.
- Rezultat, legovi, prosek, 180-ice i najveći izlaz stižu sami. Pogrešno pročitana strelica može da se ispravi u Autodartsu pre nego što se rezultat upiše.
- Igrača nema? Meč se odloži na kraj reda. Pogrešan rezultat? Ispravi se jednim dodirom.

### 📺 TV u lokalu
- Svaka tabla uživo: ko igra, poeni, legovi, strelice tekućeg poteza.
- Grupe sa tabelama, kostur nokauta, ko je sledeći, poslednji rezultati, a na kraju podijum.
- **Prozivka glasom**: „Stefan i Nikola, na tablu dva.“ Glasom samog TV-a, na jeziku lokala.
- TV sam pronađe server u mreži, bez podešavanja.

### 🔁 Bez brige o održavanju
- Nove verzije se instaliraju same, nikad dok traje turnir.
- Nestane struje? Turnir je sačuvan i nastavlja se gde je stao.
- Partije van turnira (neko samo priđe i baca) ne smetaju turniru.

---

## Tri načina rada

| | Šta vam treba | Rezultati |
|---|---|---|
| **Pun lokal** | mali Linux računar kao server, Autodarts table sa računarom kod svake, Android TV | stižu sami |
| **Lokal bez Autodartsa** | server i Android TV | organizator ih upisuje dodirom |
| **Samo telefon** | ništa: sajt sa pristupnim kodom; internet treba za otvaranje i nov turnir, započet ide i bez njega | organizator ih upisuje |

Prijava na sajt je po uređaju i važi mesec dana, pa se produži: link koji ste dobili (bez kucanja), pristupni kod, ili zahtev za pristup koji se odobri jednim dodirom.

„Samo telefon“ je za turnir bilo gde: u gostima, kod kuće, na događaju. Ceo turnir je na jednom uređaju, bez servera i TV-a, a raspored i pozivi na table rade isto.

---

## Kako izgleda jedno veče

1. **Organizator** skenira QR kod sa TV-a, upiše PIN i napravi turnir. Žreb je gotov odmah.
2. **TV** proziva prve mečeve: „DOĐITE NA TABLU“ i glasom ko igra na kojoj tabli.
3. **Na tabli** je lobby već otvoren sa imenima. Igrači pritisnu Start i igraju.
4. **TV** prikazuje poene i strelice uživo. Na kraju meča igrači pritisnu Finish i rezultat se upiše sam.
5. **Tabla** odmah dobija sledeći meč, a grupe i kostur se popunjavaju sami.
6. **Kraj**: TV prikazuje pobednike, a organizator jednim dodirom pravi sledeći turnir.

---

## Šta je potrebno

- **Server**: bilo koji mali računar sa Linuxom (može i računar jedne od tabli), u mreži lokala. Instalacija je jedna komanda i par pitanja (broj tabli, PIN).
- **Table**: Autodarts sa računarom i Firefoxom (dodatak „Lokal Autodarts most“ se instalira sa stranice servera jednim klikom), ili obične table bez Autodartsa.
- **TV**: Android TV ili TV stick (npr. Xiaomi TV Stick); aplikacija se preuzima sa servera.
- **Mreža**: Wi-Fi lokala. Internet treba samo Autodartsu i za ažuriranja.
- **Igračima ne treba ništa.**

---

## Privatnost i podaci

Turniri i imena igrača ostaju na serveru u lokalu (ili na jednom uređaju u načinu „samo telefon“). Turnir ide na internet samo za svoj link uživo i listu turnira uživo; spisak stalnih igrača nikad.
