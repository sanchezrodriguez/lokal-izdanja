# 🎯 Lokal: izdanja

Turniri u pikado lokalu sa Autodarts tablama: organizator napravi turnir na telefonu, mečevi sami idu na table, a TV pokazuje sve uživo i proziva igrače.

Ovde su samo gotovi fajlovi za instaliranje. Izvorni kod nije javan.

## Kako radi

```
Telefon organizatora ──► Lokal server (Linux računar u lokalu) ◄── Firefox dodatak na mini PC-u kod svake table
                               │                                       (Autodarts: lobi, poeni, rezultat)
                               ▼
                         TV u lokalu (table uživo, grupe, kostur, prozivke)
```

Sve radi u mreži lokala. Internet treba samo Autodartsu i za ažuriranje.

## Nov lokal

**1. Server:** na Linux računaru (Ubuntu) koji će biti server, u terminalu:

```bash
wget -qO- https://github.com/sanchezrodriguez/lokal-izdanja/releases/latest/download/install.sh | sudo bash
```

Pita broj tabli i PIN organizatora i računaru daje ime `lokal-server`, pa je server uvek na `http://lokal-server.local:8080`.

**2. Mini PC kod svake table:** Firefox → `http://lokal-server.local:8080/preuzimanje` → `lokal-autodarts-most.xpi` → osveži stranicu (F5) → klikni „Ovaj računar je Tabla N“. Na samom serveru umesto `lokal-server.local` može `localhost`.

**3. TV (Android TV):** aplikacija *Downloader* (Play prodavnica) → upiši:

```
github.com/sanchezrodriguez/lokal-izdanja/releases/latest/download/lokal-tv.apk
```

→ Install → otvori **Lokal TV**. Server nalazi sama. Ova adresa važi za svaki lokal i uvek daje najnoviju verziju; ostalo ažurira sama.

**4. Telefon organizatora (bilo koji, i iPhone):** skeniraj QR kod kamerom na **TV-u** (prikazuje ga dok nema turnira) ili na stranici `/preuzimanje` na monitoru bilo kog mini PC-a. Otvara se „Lokal turnir“ u browseru, sa servera lokala (`http://<server>:8080/app/`): upiši PIN i vodi turnir. Ništa se ne instalira, a server uvek daje najnoviju verziju. Može se dodati na početni ekran.

Ko više voli Android aplikaciju, i dalje je ima (najnovija sa GitHub-a):

<img src="qr-phone-app.svg" width="220" alt="QR kod: aplikacija Lokal turnir">

Preuzme se „Lokal turnir“: otvori fajl, instaliraj, upiši PIN. Server aplikacija nalazi sama.

## Na webu, bez ičega

**https://sanchezrodriguez.github.io/lokal-izdanja/**: ista aplikacija za organizatora u browseru, na telefonu (i iPhone-u), tabletu ili računaru. Turnir se vodi i čuva na tom uređaju, bez servera, TV-a i Autodartsa; rezultate upisuješ ti. Posle prvog otvaranja radi i bez interneta, a može se dodati na početni ekran ("Dodaj na početni ekran" / "Instaliraj").

## Bez Autodartsa

Lokal radi i za klasičan turnir: pri pravljenju turnira isključi „Lokal sam otvara lobi“. Žreb, grupe, kostur, pozivanje na table i prozivke na TV-u rade isto; rezultat posle meča organizator upiše na telefonu (tapne meč, upiše legove). Firefox dodatak tada nije potreban.

## Ažuriranje (samo)

| Šta | Kako |
|---|---|
| Server | Svakog sata proveri ovo izdanje i instalira novije, **nikad dok je turnir u toku**. Isključuje se sa `AUTO_UPDATE=ne` u `/etc/lokal/lokal.env`. Odmah: `sudo systemctl start lokal-update`. |
| TV i telefon | Kad server ima noviju aplikaciju, pojavi se „Nova verzija · Instaliraj“: jedan klik (Android prvi put traži dozvolu „instaliranje nepoznatih aplikacija“). |
| Firefox dodatak | Firefox ga ažurira sam (`updates.json` u ovom repou). |

Podešavanja, turnir u toku, PIN i stalni igrači ostaju pri svakom ažuriranju.

## Fajlovi u izdanju

| Fajl | Šta je |
|---|---|
| `install.sh` | Instalira ili ažurira server jednom komandom |
| `lokal-server.tar` | Server, sa aplikacijama koje nudi na `/preuzimanje` |
| `lokal.apk` | Aplikacija za organizatora (Android telefon) |
| `lokal-tv.apk` | TV prikaz (Android TV) |
| `lokal-autodarts-most.xpi` | Firefox dodatak, potpisan od Mozille |
| `version.txt` | Broj verzije, po kome se serveri ažuriraju |
| `instaliraj.sh`, `verzija.txt` | Isto, pod imenima koja traže serveri instalirani pre 1.0.7 |

## Novo izdanje (održavanje)

Na Mac-u sa izvornim kodom: povećaj `lokal.version` u `gradle.properties`, pa `scripts/publish.sh`. Izmenjen dodatak dobija novu verziju i potpisuje se na addons.mozilla.org pre objavljivanja. Aplikacije se potpisuju istim ključem kao ranije, inače Android ne prihvata ažuriranje.
