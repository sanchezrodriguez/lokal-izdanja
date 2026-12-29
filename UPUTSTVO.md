# 🎯 Lokal turnir: uputstvo

Sve što treba da se Lokal postavi i koristi, korak po korak, za svaki način rada. In English: [the guide](GUIDE.md).

**Sadržaj**

1. [Šta je šta](#1-šta-je-šta)
2. [Tri načina rada](#2-tri-načina-rada)
3. [Nov lokal: server](#3-nov-lokal-server)
4. [Mini PC kod svake table: Firefox dodatak](#4-mini-pc-kod-svake-table-firefox-dodatak)
5. [TV](#5-tv)
6. [Organizator: telefon, tablet, laptop](#6-organizator-telefon-tablet-laptop)
7. [Pravljenje turnira](#7-pravljenje-turnira)
8. [Turnir veče: tok meča](#8-turnir-veče-tok-meča)
9. [Turnir bez Autodartsa (sa serverom)](#9-turnir-bez-autodartsa-sa-serverom)
10. [Bez servera: samo jedan uređaj](#10-bez-servera-samo-jedan-uređaj)
11. [Ažuriranje](#11-ažuriranje)
12. [Ako nešto ne radi](#12-ako-nešto-ne-radi)
13. [Probni turnir posle postavljanja](#13-probni-turnir-posle-postavljanja)

---

## 1. Šta je šta

| Deo | Gde | Šta radi |
|---|---|---|
| **Lokal server** | Linux računar u lokalu (najčešće mini PC jedne table) | Vodi turnir: žreb, red mečeva, pozivi na table, rezultati. Čuva sve, i posle nestanka struje. |
| **Firefox dodatak** „Lokal Autodarts most“ | Mini PC kod svake table | Na pozvanoj tabli otvori Autodarts lobi, upiše igrače i javlja poene i rezultat serveru. |
| **Lokal TV** | Android TV (npr. Xiaomi TV Stick) | Table uživo (poeni, legovi, strelice), grupe, kostur, red, prozivke glasom, na kraju podijum. |
| **Lokal turnir** (organizator) | Telefon, tablet ili laptop, u browseru | Pravi i vodi turnir. Zaštićen PIN-om. |

```
Organizator (telefon / tablet / laptop) ──► Lokal server ◄── Firefox dodatak kod svake table
                                                │                (Autodarts: lobi, poeni, rezultat)
                                                ▼
                                       TV (table uživo, grupe, kostur, prozivke)
```

Sve ide preko Wi-Fi-ja / mreže lokala. Internet treba samo Autodartsu (mini PC-jevima kod tabli) i za ažuriranje. Igračima ne treba ništa.

**Jezik:** svaki telefon, tablet i browser ima svoj prekidač **SR · EN** gore (počinje na jeziku uređaja). TV, prozivke i stranice servera su na jeziku lokala, koji se bira na serveru (poglavlje 3).

## 2. Tri načina rada

| Način | Šta treba | Rezultati | Gde se otvara |
|---|---|---|---|
| **A. Pun lokal** | server, dodatak na mini PC-jevima, TV (preporučeno) | stižu sami iz Autodartsa | QR kod sa TV-a ili `lokal-server.local` |
| **B. Lokal bez Autodartsa** | server, TV (preporučeno) | organizator upisuje | isto kao A |
| **C. Samo jedan uređaj** | internet za otvaranje i za svaki nov turnir | organizator upisuje | `turnirdarts.rs` → **Samo web** (prvi put: link sa kodom, kod ili zahtev za pristup) |

A i B su isti sistem: razlika je samo jedan prekidač pri pravljenju turnira („Lokal sam otvara lobi“). C je za turnir bilo gde (drugi lokal, kuća, turnir u gostima): ceo turnir je na jednom telefonu, tabletu ili laptopu, bez TV-a.

---

## 3. Nov lokal: server

**Treba:** Linux računar (Ubuntu ili Debian) sa internetom, u mreži lokala. Može biti mini PC jedne table. Nalog sa `sudo` pravima. Oko 10 minuta.

1. Na tom računaru otvori **Terminal** i ukucaj (jedna linija):
   ```bash
   wget -qO- turnirdarts.rs/instalacija | sudo bash
   ```
2. Upiši lozinku računara (dok kucaš ne vidi se ništa, to je normalno).
3. Instalacija pita:
   - **Pristupni kod**: dobijaš ga od vlasnika Lokala. Bez njega se ništa ne instalira. Jedan kod važi za jedan računar.
   - **Jezik / Language** (`sr` ili `en`): jezik TV-a, prozivki i stranica servera. Ponudi jezik računara.
   - **Koliko tabli ima lokal?** npr. `3`
   - **PIN organizatora** (samo brojevi). Njime se ulazi u aplikaciju organizatora. Zapamti ga.
   - **Da računar dobije ime `lokal-server`?** Odgovori `D`. Tako je server uvek na `lokal-server.local`, bez obzira na IP adresu.
4. Na kraju ispiše adresu servera, PIN i gde su podešavanja. **Sačuvaj tu poruku** (fotografiši ekran).
5. Provera: u Firefox-u na tom računaru otvori `localhost`. Treba da se vidi stranica „Lokal“ sa dugmićima, QR kodom i fajlovima.

Server se od sada sam pokreće kad se računar upali i sam se ažurira (poglavlje 11).

**Preporuka za ruter:** ako možeš, u ruteru rezerviši IP adresu za server (DHCP reservation). Nije obavezno, jer `lokal-server.local` radi i kad se adresa promeni.

**Podešavanja kasnije: u browseru, bez terminala.** Sa bilo kog telefona ili računara na Wi-Fi-ju lokala otvori `lokal-server.local` → **⚙️ Podešavanja** (ili direktno `lokal-server.local/podesavanja`) → PIN organizatora. Tu su naziv lokala, **pristupni kod**, **jezik** (srpski ili engleski: TV, prozivke i stranice servera), broj tabli, PIN, NS Dart Liga (uključena ili ne) i nove verzije. **Sačuvaj**: server se sam restartuje, odmah ako ništa ne traje, inače čim se završi turnir ili ligaški meč.

**Lokal na internetu (uživo, telefoni sami nađu server):** server radi samo sa pristupnim kodom, onim iz instalacije. Drugi kod se upisuje u **⚙️ Podešavanja**; ako je polje prazno, server sam zatraži pristup od vlasnika Lokala. Bez važećeg koda ne može da se napravi turnir ni ligaški meč (ono što je u toku se završi). Kod važi mesec dana, pa ga vlasnik Lokala produži; server na početnoj stranici javi kad je kraj blizu. Za svaki nov turnir ili meč serveru treba internet, jer se kod tada proverava; započet turnir ide i bez njega. Sa kodom je turnir sa servera je uživo za sve (link i QR kod na TV-u), ligaški meč ide na stranicu Uživo, a `turnirdarts.rs` na telefonu u lokalu sam ponudi „Otvori na serveru“. Ako lokal ne želi da se turniri vide na internetu: `CLOUD=ne` u `/etc/lokal/lokal.env` (kod se i tada proverava).

(Ručno, u terminalu, i dalje može: `sudo nano /etc/lokal/lokal.env`, pa `sudo systemctl restart lokal-server`. Ono što je sačuvano u browseru važi preko tog fajla.)

**Stalni igrači:** imena koja aplikacija nudi pri pravljenju turnira. Pune se sama (novi igrači se pamte dok je uključeno *Zapamti nove igrače*), a početni spisak je u `/etc/lokal/players.txt`.

---

## 4. Mini PC kod svake table: Firefox dodatak

**Treba:** Firefox 140 ili noviji, play.autodarts.com otvoren i prijavljen, ta tabla povezana u Autodartsu. Ponovi za svaku tablu.

1. Na računaru table otvori terminal (**Ctrl+Alt+T**) i upiši jednu liniju, **bez sudo**:
   ```
   wget -qO- lokal-server.local/tabla | bash
   ```
   (Ako ne prođe: `wget -qO- lokal-server.local:8080/tabla | bash`.) Od tada se Firefox sa play.autodarts.com otvara sam posle svakog uključenja, a sada se otvori i stranica servera.
2. Na toj stranici klikni **lokal-autodarts-most.xpi** → Firefox pita da li da doda dodatak → **Add / Dodaj**.
3. Osveži stranicu (**F5**). Pojave se dugmad **„Ovaj računar je Tabla 1“, „Tabla 2“…** Klikni tablu kod koje stoji ovaj računar. Dugme postane obojeno: dodatak je podešen. **Adresu servera ne upisuješ nigde:** dodatak sam nalazi server u mreži lokala, i ponovo ga nađe ako ruter serveru da drugu adresu.
4. Otvori play.autodarts.com, prijavi se i ostavi ga otvorenog.
5. Da se računar posle struje uključi sam do Autodartsa: *Podešavanja → Sistem → Korisnici → Automatska prijava*.

**Provera:** `about:addons` → *Lokal Autodarts most* → *Options*. Tu piše koji je server pronađen, a na dnu status („Poslednje slanje: … OK“ kad je sve u redu). Polje za adresu servera popuni samo ako ga dodatak ne nađe sam.

Brojevi tabli moraju svuda biti isti: u dodatku, na TV-u i u turniru. Dodatak se posle sam ažurira.

---

## 5. TV

**Treba:** Android TV ili TV stick u **istoj mreži** kao server (ne na „gost“ Wi-Fi-ju).

1. Na TV-u iz Play prodavnice instaliraj besplatnu aplikaciju **Downloader**.
2. U Downloader upiši kratku adresu:
   ```
   lokal-server.local/tv
   ```
   (sa servera lokala; ako TV ne zna `.local` adrese, IP servera, npr. `192.168.1.5/tv`), ili sa interneta:
   ```
   turnirdarts.rs/tv
   ```
3. **Install**. Ako TV pita da li Downloader sme da instalira aplikacije, dozvoli.
4. Otvori **Lokal TV**. Sam nađe server za par sekundi („Tražim Lokal server u mreži…“). Ako ne nađe, upiši adresu koju je ispisala instalacija servera i **Poveži**.

**Bez TV aplikacije, ili bez TV-a:** na bilo kom TV-u sa browserom (smart TV), laptopu ili monitoru otvori `lokal-server.local/ekran` (ili `IP-servera/ekran`), pa uključi ceo ekran. Prikaz je isti kao u aplikaciji, sa istim QR kodom za organizatora (izbor turnira ili lige), samo bez glasa za prozivke. Ligaški meč u browseru: `lokal-server.local/liga/?tv`.

**Šta TV prikazuje:**
- **Dok nema turnira:** QR kod „Organizator: skeniraj kod telefonom“ i table.
- **Tokom turnira:** (više od 4 table stoji u dva reda; kad ostane manje mečeva nego tabli, ostaju samo table na kojima se igra) svaku tablu (SLOBODNA / DOĐITE NA TABLU / U IGRI / POTVRDITE KRAJ / PREKINUT), poene i strelice uživo, grupe, red („Na redu“) i poslednje rezultate.
- **Kad krene eliminacija:** samo kostur, preko celog ekrana i bez skrolovanja. Meč koji je na tabli je uokviren i nosi broj table, a u jednom tankom redu iznad su samo table na kojima se igra, sa poenima i strelicama uživo. Kad bi imena postala sitna, završena kola se sklanjaju; prvo kolo velikog turnira (npr. 27 parova) ispisuje se kao lista.
- **Kraj:** podijum, dok organizator ne napravi novi turnir ili sklone turnir sa TV-a.

**Najave:** kad meč dobije tablu, TV zazvoni i kaže npr. „Stefan i Nikola, na tablu dva.“ Govori glasom samog TV-a, na jeziku lokala. Glas se menja u podešavanjima TV-a: *Podešavanja → Podešavanja uređaja → Pristupačnost → Pretvaranje teksta u govor* (na nekim TV-ima malo drugačije). Tu su mehanizam (npr. Google), **brzina govora**, **visina glasa** i preuzimanje glasa za jezik (npr. srpski ili hrvatski). Lokal sam bira srpski, a ako ga TV nema, hrvatski ili bosanski; bez njih TV ne proziva glasom.

---

## 6. Organizator: telefon, tablet, laptop

Aplikacija za organizatora je u browseru, sa servera lokala. Ništa se ne instalira, radi na Androidu, iPhone-u, tabletu i laptopu, i uvek je iste verzije kao server.

**Uređaj mora biti na Wi-Fi-ju lokala** (istom kao server, ne na „gost“ mreži). Sa mobilnog interneta ili druge mreže server ne prihvata izmene turnira.

### Telefon ili tablet
1. Poveži se na Wi-Fi lokala.
2. Kamerom skeniraj **QR kod sa TV-a** (vidi se dok nema turnira; otvara izbor, pa **Turnir**) ili sa stranice `lokal-server.local` na monitoru bilo kog mini PC-a.
3. Otvara se **Lokal turnir**. Adresa servera je već upisana: upiši **PIN** → **Uđi**.
4. Preporuka: dodaj na početni ekran, pa se sledeći put otvara kao aplikacija.
   - **Android (Chrome):** meni ⋮ → *Dodaj na početni ekran* / *Instaliraj aplikaciju*.
   - **iPhone (Safari):** dugme za deljenje → *Dodaj na početni ekran*.

### Laptop
1. Poveži laptop na Wi-Fi lokala.
2. U browseru (Chrome, Edge, Firefox, Safari) otvori **`lokal-server.local`** (piše i na TV-u, ispod QR koda: „Na laptopu: lokal-server.local“).
   - Ako se ne otvori (neki Windows računari ne znaju `.local` adrese), upiši adresu sa TV-a ispod nje, npr. `192.168.1.5`.
   - Ili otvori `turnirdarts.rs`: na Wi-Fi-ju lokala gore ponudi **📍 Otvori na serveru**.
3. **🏆 Turnir** → upiši **PIN** → **Uđi** (Enter radi).
4. Sačuvaj kao bookmark, ili u Chrome-u/Edge-u ikonica *Instaliraj* u adresnoj liniji: otvara se u svom prozoru, kao program, a PIN se pamti.

### Jedan uređaj vodi, ostali gledaju
Turnir (i ligaški meč) na serveru **vodi samo jedan uređaj**: onaj koji prvi nešto promeni (napravi turnir, upiše rezultat). Svi ostali sa PIN-om vide **👀 Samo pregled**: sve uživo, bez dugmadi za menjanje.

- Na uređaju koji vodi je kartica **📱 Turnir vodiš sa ovog uređaja** sa dugmetom **Prepusti vođenje** (kod lige isto dugme je kod rezultata). Posle toga turnir vodi prvi uređaj sa PIN-om koji nešto promeni.
- Kad se turnir obriše ili prekine (ili se ligaški meč zatvori), sledeći može da vodi bilo ko.
- **Ako se uređaju koji vodi isprazni baterija ili se pokvari**, a nije stigao da prepusti: restart servera oslobađa vođenje (`sudo systemctl restart lokal-server`; turnir i rezultati ostaju).

### Navigacija
- **Nazad** (dugme browsera, prevlačenje na telefonu, Alt+← na laptopu) radi kao korak unazad: sa turnira koji još nije počeo vraća na popunjenu formu, sa forme za novi turnir vraća na završeni turnir.
- **Odjava** (gore desno) briše PIN sa ovog uređaja. Turnir na serveru ostaje.
- **SR · EN** (gore desno) menja jezik ovog uređaja.
- Na širokom ekranu (tablet položen, laptop) turnir je u dve kolone: levo table i red, desno grupe i kostur.


---

## 7. Pravljenje turnira

U aplikaciji organizatora, ekran **Novi turnir**. Gore je samo ono što se menja svaki put: **naziv**, **igrači** i **format**. Odmah ispod formata su i njegove faze (koliko grupa, ko ide dalje). Sve ostalo (legovi, table, igra, žreb) je sklopljeno u **Više podešavanja**: jedan red ispod tog naslova kaže šta je izabrano (npr. „do 2 / 3 / 3 lega · 501 DO · table 1–3“), a dodir ga otvara. Ako je red crven, nijedna tabla nije izabrana.

**Pamti se poslednji turnir:** forma počinje sa podešavanjima turnira koji je poslednji napravljen na tom telefonu ili računaru (format, legovi, igra, žreb), bez naziva i igrača. Za običan turnirski petak dovoljno je upisati naziv, dodirnuti igrače i **Napravi turnir**.

1. **Naziv turnira**, npr. „Petak 501“.
2. **Igrači**
   - **Pojedinačno** ili **Parovi**.
   - **Jedan spisak za sve:** stalne igrače dodirneš, nove upišeš, i svi su na istom spisku, jedno ime u redu. Ponovni dodir skida igrača (*Prikaži sve* za sve stalne; *Uredi* → dodir sklanja ime iz stalnih).
   - **Zapamti nove igrače:** uključeno, novi se sledeći put samo dodirnu; isključeno, igraju samo ovaj turnir.
   - **Parovi:** dva izbora.
     - **Parove izvlači aplikacija:** izaberi i upiši igrače, aplikacija ih spaja nasumično. **Nosioci:** dodirni najjače; nosioci ne igraju zajedno, svaki dobija partnera koji nije nosilac (ako je nosilaca više nego parova, višak igra zajedno).
     - **Parove pravim sam:** svaki par ima svoj red sa dva mesta, **igrač & partner**. Dodirni dva stalna igrača i oni su par (na dugmetu piše broj para), ili upiši ime: dok kucaš, nude se stalni igrači, a Enter prelazi na sledeće mesto. Stalni i novi mogu zajedno. Ko nema partnera, žut je. **✕** briše par. Ceo spisak parova možeš da nalepiš u prvo polje, jedan par u redu, napisan kako hoćeš (`Ana - Boki`, `Ana i Boki`, `Ana & Boki`).
     Par igra kao jedan igrač, sa zajedničkim poenima.
   - **Nosioci** (ne moraju): **Pojedinačno** dodirni najjače igrače, a kad parove praviš sam, dodirni **☆** pored najjačih parova. U grupama svaki nosilac ide u svoju grupu (više nosilaca nego grupa: ravnomerno po grupama), u eliminaciji se nosioci sastaju što kasnije, a svi ostali se izvlače nasumično. Broj uz ★ je redosled: prvo dodirni najjačeg. Sa jednom grupom nosioci ništa ne menjaju. Kad parove izvlači aplikacija, nosioci samo ne igraju zajedno u paru.
3. **Format:** dodir na jedan od tri. Njegova podešavanja su odmah ispod:
   | Format | Podešavanja |
   |---|---|
   | **Grupe** | **broj grupa** (1 = jedna grupa, svako sa svakim), **koliko ide dalje** iz svake grupe (sa jednom grupom: ukupno u eliminaciju; **0 = samo tabela, bez eliminacije**), meč za treće mesto. Jedna grupa podrazumevano šalje 4 najbolja u eliminaciju; 0 se bira svaki put, ne pamti se od prošlog turnira |
   | **Eliminacija** | meč za treće mesto |
   | **Dupla eliminacija** | odlučujući meč u velikom finalu (ako pobednik gubitničke grane dobije veliko finale) |

   **Legovi** (u **Više podešavanja**; na koliko dobijenih legova se igra), po fazi: grupe / mečevi u tabeli, eliminacija ili pobednička grana, **gubitnička grana**, finale ili veliko finale. Vidi se i uz svaki meč („do 3 lega“) i iznad svakog kola u kosturu. Iznad su dva načina da se to kaže: **Do N legova** („do 3 lega“) ili **Najbolje od N** („najbolje od 5“); to je isti meč (ko prvi dobije 3), samo piše kako je u lokalu navika. Autodarts ga igra isto.
   Tačke 4–6 su takođe u **Više podešavanja**.
4. **Table za turnir:** koje table učestvuju (one sa upaljenim mini PC-jem su već izabrane). **Finale na tabli:** *Bilo kojoj* ili određena tabla (npr. ona kod TV-a). Finale tada čeka tu tablu.
   - **Raspored:** *Prva slobodna tabla* (podrazumevano, najkraće veče: tabla odmah uzima sledeći meč čiji su igrači slobodni; kola idu redom, osim kad bi zbog toga tabla stajala prazna) ili *Kolo po kolo* (sledeće kolo počinje tek kad se celo prethodno završi; TV najavi „Kolo dva“; bira se za svaki turnir posebno, ne prenosi se iz prošlog). Kolo po kolo ništa ne košta kad ima onoliko tabli koliko je mečeva u kolu (npr. 6 igrača na 3 table); sa manje tabli veče traje primetno duže.
   - **Svaka grupa na svojoj tabli** (više grupa, više tabli): uključeno, grupa igra samo na svojim tablama i TV najavljuje ko je sledeći; isključeno, grupe igraju na bilo kojoj slobodnoj tabli.
5. **Autodarts lobi** (samo sa serverom)
   - **Lokal sam otvara lobi** uključeno: na pozvanoj tabli lobi se otvori sam sa izabranom igrom: **301 / 501 / 701** (Double out, Double in) ili **Cricket** (Cut throat), i **Bull-off**.
   - Isključeno: lobi se otvara ručno u Autodartsu (imena se i dalje upisuju sama), ili se igra bez Autodartsa (poglavlje 9).
6. **Žreb:** *Nasumičan žreb* (aplikacija izvlači redosled i grupe) ili redosled sa spiska (prvi je prvi nosilac).
7. **Napravi turnir.**

**Provera pre starta:** vide se grupe i kostur.
- **← Izmeni** (ili Nazad): vraća formu tačno kako je bila popunjena.
- **Obriši:** briše turnir.
- **Pokreni turnir:** od tada mečevi idu na table sami.

Istovremeno postoji samo jedan turnir. Dok je turnir u toku, nov se ne može napraviti: prvo **Prekini turnir**.

---

## 8. Turnir veče: tok meča

**Pre početka:** server i mini PC-jevi upaljeni, na svakom mini PC-u Firefox sa play.autodarts.com, TV na **Lokal TV**.

1. **Poziv.** Kad se tabla oslobodi, uzima prvi meč iz reda čiji igrači nisu na drugoj tabli. TV prikaže **DOĐITE NA TABLU** i najavi igrače. Ako su svi sledeći igrači još negde u igri, tabla čeka („Čeka igrače sa drugih tabli“). Lista **Na redu** pokazuje ko sledi, da se igrači spreme.
   U grupi svaka ekipa igra svoje mečeve redom po kolima. Ako bi zbog toga tabla stajala prazna, na nju ide meč slobodnih igrača koji su dotad najmanje igrali, pa neko može da bude i dva meča ispred drugih (izuzetak: grupa od 6 na 3 table uvek ide redom, tako se tu najmanje sedi). Nijedan meč ne ostaje neprozvan (meč dugmetom **Odloži** ide na kraj i nikoga ne zadržava).
   **Plasman u grupi:** bodovi (2 za pobedu), pa razlika u legovima, pa osvojeni legovi. Ekipe jednake u sva tri deli međusobni skor: pobede u mečevima između njih, pa razlika i osvojeni legovi u tim mečevima. Ako su i tu jednake, a od toga zavisi ko ide dalje (ili ko je prvi kad niko ne ide dalje), igra se **doigravanje**: posle poslednjeg meča grupe Lokal sam poziva meč od jednog lega na tablu te grupe. Dvojica igraju jedan meč; trojica ili više igraju eliminaciju po redosledu unosa (prvo poslednji uneti, pobednici idu dalje) dok se ne zna ko prolazi. Eliminacija posle grupa čeka da se doigravanje završi. Gde ne odlučuje ništa, ostaje redosled unosa (nema bull-offa).
   Turnir napravljen sa „0 = samo tabela“ može ipak da dobije eliminaciju: u aplikaciji organizatora **Nastavi eliminacijom** (koliko najboljih, pa **Napravi eliminaciju**); igraju se po plasmanu, 1. protiv 4., 2. protiv 3.
   U turniru sa grupama svaka grupa igra samo na svojim tablama (sam ih rasporedi, ravnomerno; menja se u **Više podešavanja → Table grupa**), a eliminacija ide na prvu slobodnu tablu. Dok traju grupe, na svakoj tabli piše **Sledeći: …**, da se igrači spreme. TV naglas proziva samo meč pozvan na tablu, i to samo jednom.
2. **Lobi.** Na mini PC-u te table lobi se otvori sam, sa igrom i legovima za tu fazu, imena su upisana. Igrači pritisnu **Start**.
3. **Igra.** TV pokazuje **U IGRI**, poene, legove i strelice uživo.
4. **Kraj meča.** Kad Autodarts pročita pobedničku strelicu, TV piše **POTVRDITE KRAJ**: rezultat čeka da igrači pritisnu **Finish**. Tako se pogrešno pročitana strelica još može ispraviti u Autodartsu.
5. **Rezultat.** Posle Finish rezultat se upiše sam, turnir ide dalje, a na tablu ide sledeći meč.

**Šta organizator radi kad nešto odstupa** (tap na meč u aplikaciji, u listi ili u kostur):
| Situacija | Šta uradiš |
|---|---|
| Autodarts ili dodatak ne radi | tapni meč → upiši legove → **Sačuvaj** |
| Igrača nema | TV svaki poziv kaže samo jednom; ako igrača nema, tapni pozvan meč → **Odloži** (ide na kraj reda) |
| Igrači su stigli na tablu, a nema Autodartsa | na kartici table **Meč je počeo**: TV i telefoni pišu **U IGRI** umesto poziva; greškom dodirnuto vraća **Još nisu počeli**. Nije obavezno, rezultat se upisuje i bez toga |
| Tabla se pokvarila ili je zauzeta | na kartici table **Pauziraj tablu**: njen meč se vraća na početak reda, a tabla ne dobija ništa dok ne tapneš **Uključi tablu** (TV piše PAUZA) |
| Meč treba na drugu tablu | tapni meč → **Premesti na tablu** i broj slobodne table |
| Igrač ili par odustaje | tapni bilo koji njegov meč → **Odustaje od turnira** → ime → **Da, odustaje**: svi mečevi koje još ima idu protivnicima (najviše legova za njih, 0 za onog ko je otišao). Ne može da se vrati. |
| Pogrešan rezultat | tapni završen meč → ispravi legove (dok sledeći meč tih igrača nije počeo) |
| Meč prekinut ili obrisan u Autodartsu | posle 15 s meč je **PREKINUT** (TV i aplikacija): **Upiši rezultat** ili **Pozovi ponovo** (nov lobi na istoj tabli) |
| Treba prekinuti ceo turnir | **Prekini turnir** |

Partije van turnira (neko samo priđe i igra) ne smetaju: server prihvata samo meč napravljen posle poziva, na tabli tog poziva.

**Kraj turnira:** TV pokazuje podijum. U aplikaciji **Novi turnir** (forma za sledeći; Nazad vraća na završeni) ili **Skloni sa TV-a**.

---

## 9. Turnir bez Autodartsa (sa serverom)

Klasičan turnir na običnim tablama, sa TV-om:

1. Pri pravljenju turnira isključi **Lokal sam otvara lobi**. Legovi po fazama ostaju u sekciji Format.
2. Sve ostalo radi isto: žreb, pozivi na table, najave, TV, red.
3. Posle meča organizator tapne meč i upiše legove → **Sačuvaj**. Tabla se oslobodi i dobija sledeći meč.

Firefox dodatak tada nije potreban.

---

## 10. Bez servera: samo jedan uređaj

Ceo turnir na jednom telefonu, tabletu ili laptopu: bez servera, TV-a, Autodartsa i interneta. Rezultate upisuješ ti.

### Prvi put
1. Prijava, sa internetom, na jedan od tri načina:
   - **Link koji si dobio** (sa kodom u sebi): otvori ga na tom uređaju i ulaziš bez kucanja.
   - **Pristupni kod**: otvori **turnirdarts.rs** → **Samo web**, upiši kod (npr. `ABCD-EFGH-JKMN`; mala slova i razmaci ne smetaju) → **Uđi**.
   - **Bez koda**: na istom ekranu **Nemam kod: zatraži pristup** → upiši ime, klub ili lokal → **Zatraži pristup**. Kad vlasnik odobri, ulaziš sam (stranica može i da se zatvori, sačekaće te).

   **Jedan pristup važi na jednom uređaju** (i tom browseru), i za turnir i za NS Dart Ligu. Na drugom uređaju isti kod javlja „Ovaj kod je već iskorišćen na drugom uređaju“. Pristup važi mesec dana, pa ga vlasnik Lokala produži ili ga zatražiš ponovo.
2. Odmah se otvara forma za turnir. **Broj tabli** podešavaš u njoj: **Više podešavanja** → **Table za turnir** (− / +, 1–12).
3. Dodaj na početni ekran / instaliraj (kao u poglavlju 6). **Internet treba** kad otvaraš aplikaciju i za svaki nov turnir (tada se proverava pristup); posle toga turnir ide i bez interneta. Zatvoriš li stranicu usred turnira, otvara se i bez interneta. Adresa je `turnirdarts.rs` (ako si u lokalu sa Lokal serverom, ta stranica ponudi i njega).

### Turnir
Isto kao u poglavljima 7 i 8, bez Autodarts sekcije: napraviš turnir, pokreneš ga, aplikacija poziva mečeve na table, a ti posle svakog meča tapneš meč i upišeš legove. Grupe, tabela, kostur, Odloži i ispravke rade isto.

### Uživo za igrače i publiku
Ispod naslova turnira je kartica **📡 Uživo za igrače i publiku** sa linkom (npr. `turnirdarts.rs/g/krj2zpxh`). Dodirni **Pošalji link** (Viber, WhatsApp…) ili **QR kod** pa neka ga skeniraju. Ko otvori link vidi isto što i TV u lokalu: dok traju grupe table, tabele, ko je na redu i poslednje rezultate, a u eliminaciji kostur i table na kojima se igra, i osvežava se samo. Ne treba im prijava. Otvoren na TV-u sa browserom, to je TV ekran lokala i bez servera.

Kad se turnir završi, ostaje u **arhivi** na `turnirdarts.rs/arhiva`: plasman, grupe, kostur i svi mečevi, rang lista sezone lokala (bodovi: 1. mesto 10, 2. mesto 7, 3–4. mesto 5, 5–8. mesto 3, ostali 1) i statistika svakog igrača. TV između turnira i posle rezultata na smenu pokazuje rang listu sezone. Ime igrača upisuj uvek isto: „Cobe“ i „Čobe“ su za arhivu dva igrača.

Turnir ide na internet posle svake promene, kad god uređaj ima internet (bez njega sve radi i dalje, a šalje se kasnije). Svaki turnir ima svoj link. Šalje se samo turnir, ne i lista tvojih stalnih igrača. Turnir koji se mesec dana ne menja nestaje sa linka.

### Lokal u oblaku (nalog lokala)
Svaki uređaj sa pristupnim kodom je ujedno i lokal: gore desno je **🏠 Lokal**, odmah, bez ičega posebnog. Tu se povezuje TV i dodaju drugi telefoni:
1. Prvo **postavi PIN lokala** (4 do 8 cifara). Traži se za svaku promenu lokala i uređaja.
2. **Lokal**: naziv, broj tabli, jezik TV-a i prozivki.
3. **Uređaji → Dodaj telefon, tablet ili laptop**: upiši ime, **Napravi link**, pa ga otvori na tom uređaju ili skeniraj QR kod (važi jednom, 7 dana). **Obriši** skida uređaj iz lokala.
4. **Poveži TV**: na TV-u otvori Lokal TV; dok traži server, pokazuje šestocifren kod. TV koji ima samo browser (pametni TV, TV stick sa browserom): otvori `turnirdarts.rs/ekran`, pokazuje isti kod; pritisni OK na daljinskom za ceo ekran i prozivke. Upiši kod ovde i dodirni **Poveži**. TV za par sekundi prikazuje turnir sa ovog uređaja, i kad turnira nema, ostaje povezan i posle gašenja.

Broj tabli lokala važi za sve njegove uređaje: forma turnira ih uzima sama. Više telefona lokala: TV prikazuje turnir telefona koji ga je napravio. Drugi telefon ga ne skida samim otvaranjem aplikacije; tek njegov novi turnir ide na TV. Bez interneta turnir se vodi dalje, a TV i link uživo stignu čim se internet vrati.

### TV prozor sa laptopa
TV na HDMI kablu laptopa (proširen ekran), bez TV aplikacije i bez servera: ispod kartice uživo je **📺 TV prozor**. Dodirni **Otvori TV prozor**, prevuci novi prozor na TV i klikni u njega: ide na ceo ekran, prikazuje isto što i TV u lokalu, i izgovara prozivke (zvono, pa „Ana i Ema, na tablu dva.“) glasom računara. Ekran se ne gasi dok je prozor otvoren. Prati svaku promenu iz prozora organizatora odmah, i bez interneta. Za srpski glas: u Windows podešavanjima (Vreme i jezik → Govor) dodaj srpski ili hrvatski glas; bez njega čita podrazumevani glas.

### Važno
- Turnir i stalni igrači su **samo na tom uređaju i u tom browseru**. Drugi browser ili drugi telefon ne vidi taj turnir.
- **Brisanje podataka browsera** (istorija, „kolačići i podaci sajtova“) briše i turnir. Ne radi to usred turnira.
- Zatvaranje stranice ili telefona ne smeta: turnir je tu kad se ponovo otvori.
- Novi laptop ili telefon, drugi browser, ili obrisani podaci browsera: traži da ti se kod oslobodi, pa ga upiši na novom uređaju.
- Ako dobiješ poruku da je pristup istekao ili ukinut, zatraži pristup ponovo ili se javi vlasniku Lokala da ga produži.

---

## 11. Ažuriranje

Sve se ažurira samo, a podešavanja, PIN, stalni igrači i turnir u toku ostaju.

| Šta | Kako |
|---|---|
| **Server** | svakog sata proveri da li postoji nova verzija i instalira je, **nikad dok je turnir u toku**. Novi lokali (`UPDATE_CHANNEL=stable` u podešavanjima) dobijaju samo verzije koje su već proverene u praksi. |
| **Aplikacija organizatora (web)** | dolazi sa servera, pa je uvek nova; posle ažuriranja servera samo je ponovo otvori |
| **Web bez servera** | nova verzija se učita pri sledećem otvaranju sa internetom |
| **TV** | pojavi se „Nova verzija · Instaliraj“: jedan klik (TV prvi put traži dozvolu „instaliranje nepoznatih aplikacija“) |
| **Firefox dodatak** | Firefox ga ažurira sam |

**Sat servera:** server svakog sata proveri svoj sat. Ako kasni ili žuri više od minuta, Autodarts mečevi se ne bi računali, pa stranica `lokal-server.local` to crveno napiše. Popravka, na serveru: `sudo timedatectl set-ntp true`.

Ažuriranje servera odmah (kad turnir nije u toku):
```bash
sudo systemctl start lokal-update
```

---

## 12. Ako nešto ne radi

**Komande na serveru:**
| Šta | Komanda |
|---|---|
| Log uživo (izlaz Ctrl+C) | `journalctl -u lokal-server -f` |
| Da li radi (izlaz q) | `systemctl status lokal-server` |
| Ponovo pokreni | `sudo systemctl restart lokal-server` |
| Podešavanja | u browseru: `lokal-server.local/podesavanja` (ili `sudo nano /etc/lokal/lokal.env`) |

**Telefon, tablet ili laptop ne otvara aplikaciju / „Server nije dostupan“**
- Uređaj nije na Wi-Fi-ju lokala, ili je na „gost“ mreži. Prebaci ga na mrežu na kojoj su mini PC-jevi, ili u ruteru isključi „client isolation“ / „AP isolation“.
- Laptop ne zna `lokal-server.local`: upiši IP adresu servera (poglavlje 6).
- Server ne radi: `systemctl status lokal-server` treba da piše „active (running)“.

**„Turnir se vodi samo sa telefona u mreži lokala“**
- Uređaj je na mobilnom internetu ili drugoj mreži. Poveži ga na Wi-Fi lokala.

**„Pogrešan PIN organizatora“**
- PIN se menja u `lokal-server.local/podesavanja` (treba stari PIN). Ako je zaboravljen: na serveru `grep ADMIN_PIN /etc/lokal/lokal.env /var/lib/lokal/podesavanja.env` pokaže ga (važi poslednji).

**TV ne nalazi server** („Tražim Lokal server u mreži…“ ne prestaje)
- TV nije u istoj mreži kao server (gost Wi-Fi).
- Neki ruteri ne propuštaju traženje između Wi-Fi-ja i kabla: upiši adresu servera ručno i **Poveži**.
- Kad izgubi vezu, TV posle 10 sekundi sam ponovo traži server. **Promeni server** (gore desno) vraća na traženje.

**TV ne proziva igrače glasom**
- TV nema glas za jezik lokala: u podešavanjima TV-a, *Pristupačnost → Pretvaranje teksta u govor*, preuzmi srpski (ili hrvatski) glas, pa pojačaj zvuk TV-a (poglavlje 5).

**Imena se ne upisuju u lobi / lobi se ne otvara**
- Status dodatka (`about:addons` → *Lokal Autodarts most* → *Options*):
  - „Nije podešeno“: otvori `lokal-server.local` i klikni svoju tablu (poglavlje 4).
  - „Server nije dostupan“: mini PC nije u mreži lokala.
  - „… 401“ ili „403“: osveži play.autodarts.com (F5), prijavi se ponovo.
- Na TV-u ta tabla nije pozvana (nema DOĐITE NA TABLU), turnir nije pokrenut, ili tabla nije u turniru („VAN TURNIRA“).
- U dodatku je izabrana druga tabla.
- Na ekranu je meč koji još traje: nov lobi se otvara tek posle njega.
- U turniru je isključeno „Lokal sam otvara lobi“.
- Rezerva: otvori lobi ručno i upiši imena tačno kako piše na TV-u, ili upiši rezultat u aplikaciji.

**Meč ide, a TV ne pokazuje poene / rezultat se ne upisuje**
- Lobi je otvoren pre poziva ili na drugoj tabli: server namerno prihvata samo meč napravljen posle poziva, na tabli poziva. Napravi nov lobi.
- Rezultat uvek može ručno: tapni meč i dodirni gotov rezultat (npr. **Ana 2 : 1**), ili upiši legove.
- Na laptopu bez miša: otkucaj **broj table** (otvori se njen meč), pa rezultat **2 1** i **Enter**. Esc zatvara.

**Firefox neće da instalira dodatak („not compatible“)**
- Firefox je stariji od 140: ažuriraj Firefox.

**Kostur ili grupe nisu kako treba**
- Pre **Pokreni turnir**: **← Izmeni**, promeni (npr. isključi nasumičan žreb da redosled sa spiska bude redosled nosilaca) i ponovo **Napravi turnir**.

**Web bez servera traži kod iznova ili turnir nestao**
- Obrisani su podaci browsera, ili je otvoren drugi browser. Kod se tada vidi kao „na drugom uređaju“: traži da ti se oslobodi, pa ga upiši ponovo. Turnir iz drugog browsera se ne prenosi.

**„Za prvu prijavu treba internet“**
- Kod se proverava preko interneta, pri otvaranju i za svaki nov turnir. Započet turnir ide i bez njega.

**Potpuno brisanje turnira na serveru:**
```bash
sudo systemctl stop lokal-server
sudo rm -f /var/lib/lokal/lokal.json
sudo systemctl start lokal-server
```

**Ako zapne, pošalji:**
1. šta se tačno vidi (fotografija ekrana);
2. status dodatka sa tog mini PC-a;
3. log servera: `journalctl -u lokal-server --since "30 min ago" > ~/lokal-log.txt` (fajl je u home folderu);
4. za problem sa lobijem: HAR snimak sa tog mini PC-a (F12 → Network → ponovi radnju → desni klik → *Save All As HAR*).

---

## 13. Probni turnir posle postavljanja

Oko 20 minuta, najbolje dok je lokal zatvoren.

1. **Veza:** organizator uđe sa PIN-om → ekran „Novi turnir“. TV u uglu ima zelenu tačku (uživo).
2. **Turnir:** 4 izmišljena imena, *Grupe pa eliminacija*, sve table, 501, grupe do 1 lega → **Napravi turnir** → proveri grupe → **Pokreni turnir**.
   Očekuješ: table dobiju mečeve, TV kaže „DOĐITE NA TABLU“ i najavi igrače.
3. **Autodarts:** na pozvanoj tabli lobi se otvori sam sa imenima → Start → odigraj (može ručni unos poena) → posle pobedničke strelice TV piše POTVRDITE KRAJ → **Finish**.
   Očekuješ: rezultat u grupi na TV-u i u aplikaciji, na tablu ide sledeći meč.
4. **Ručni rezultat:** tapni pozvan meč → dodirni **1 : 0** pod imenom pobednika (upisuje se odmah). Na laptopu isto: broj table, pa 1 0 i Enter. Tabla dobija sledeći meč.
5. **Odloži:** tapni pozvan meč → Odloži. Meč ide na kraj reda.
6. **Prekinut meč:** u Autodartsu prekini (Abort) meč u toku. Posle 15 s meč je PREKINUT → **Pozovi ponovo** → otvori se nov lobi.
7. **Struja:** usred turnira ugasi i upali server. Turnir je tu, sa istim rezultatima.
8. **Kraj:** odigraj do kraja (ručnim rezultatima je najbrže) → podijum na TV-u → **Prekini turnir** / **Skloni sa TV-a**.
