# 🎯 Lokal: izdanja

Turniri u pikado lokalu sa Autodarts tablama: organizator napravi turnir na telefonu, tabletu ili laptopu, mečevi sami idu na table, a TV pokazuje sve uživo i proziva igrače.

**In English:** darts tournaments at a venue with Autodarts boards: the organiser makes a tournament on a phone, tablet or laptop, matches go to the boards by themselves, and the TV shows everything live and calls the players. Every app has an SR · EN switch. See [What Lokal is](ABOUT.md) and [the guide](GUIDE.md), or [turnirdarts.rs](https://turnirdarts.rs). Install the server on a Linux computer at the venue with `wget -qO- turnirdarts.rs/instalacija | sudo bash` (it asks for the language).

## Zapamti samo dve adrese

| Gde | Adresa | Šta je tamo |
|---|---|---|
| Internet | **turnirdarts.rs** | turnir na telefonu, instalacija, uputstva |
| U lokalu sa serverom | **lokal-server.local** | turnir, ekran za TV, TV aplikacija, Firefox dodatak za table |

Instalacija servera, na Linux računaru u lokalu, jedna linija u terminalu:

```bash
wget -qO- turnirdarts.rs/instalacija | sudo bash
```

Ovde su samo gotovi fajlovi za instaliranje. Izvorni kod nije javan.

## Kako radi

```
Organizator (telefon / tablet / laptop) ──► Lokal server ◄── Firefox dodatak kod svake table
                                                │                (Autodarts: lobi, poeni, rezultat)
                                                ▼
                                       TV (table uživo, grupe, kostur, prozivke)
```

Sve radi u mreži lokala. Internet treba samo Autodartsu i za ažuriranje.

| Način | Šta treba | Rezultati |
|---|---|---|
| **Pun lokal** | server, Firefox dodatak kod tabli, TV | stižu sami iz Autodartsa |
| **Lokal bez Autodartsa** | server, TV | organizator upisuje |
| **Samo jedan uređaj** | ništa (web, radi i offline) | organizator upisuje |

## Nov lokal ukratko

**1. Server:** na Linux računaru (Ubuntu) u lokalu, u terminalu:

```bash
wget -qO- turnirdarts.rs/instalacija | sudo bash
```

Pita jezik, broj tabli i PIN organizatora i računaru daje ime `lokal-server`, pa je sve u lokalu uvek na `lokal-server.local`.

**2. Mini PC kod svake table:** Firefox → `lokal-server.local` → `lokal-autodarts-most.xpi` → F5 → „Ovaj računar je Tabla N“. Na samom serveru umesto `lokal-server.local` ide `localhost`.

**3. TV (Android TV):** aplikacija *Downloader* → upiši

```
lokal-server.local/tv
```

→ Install → otvori **Lokal TV**. Server nalazi sama.

**4. Organizator** (na Wi-Fi-ju lokala):
- **telefon / tablet:** skeniraj QR kod sa TV-a (vidi se dok nema turnira) → PIN. Radi i na iPhone-u, ništa se ne instalira.
- **laptop:** browser → `lokal-server.local` → **Turnir** → PIN.

Najbolje je dodati na početni ekran ili sačuvati kao bookmark.

## Bez servera, na jednom uređaju

**turnirdarts.rs** → **Samo web**: ista aplikacija u browseru telefona, tableta ili laptopa. Prvi put: link sa kodom, pristupni kod ili zahtev za pristup (vlasnik odobri); jedan pristup važi na jednom uređaju. Turnir se vodi i čuva na tom uređaju, bez servera, TV-a i Autodartsa; rezultate upisuješ ti. Posle prvog otvaranja radi i bez interneta.

## Ažuriranje (samo)

| Šta | Kako |
|---|---|
| Server | svakog sata, **nikad dok je turnir u toku**; odmah: `sudo systemctl start lokal-update` |
| Aplikacija organizatora (web) | dolazi sa servera, uvek iste verzije |
| TV | „Nova verzija · Instaliraj“: jedan klik |
| Firefox dodatak | Firefox ga ažurira sam (`updates.json` u ovom repou) |

Podešavanja, PIN, stalni igrači i turnir u toku ostaju pri svakom ažuriranju.

## Fajlovi u izdanju

| Fajl | Šta je |
|---|---|
| `install.sh` | Instalira ili ažurira server jednom komandom |
| `lokal-server.tar` | Server, sa web aplikacijom organizatora i aplikacijama koje nudi na `/preuzimanje` |
| `lokal-tv.apk` | TV prikaz (Android TV) |
| `lokal-autodarts-most.xpi` | Firefox dodatak, potpisan od Mozille |
| `version.txt` | Broj verzije, po kome se serveri ažuriraju |
| `instaliraj.sh`, `verzija.txt` | Isto, pod imenima koja traže serveri instalirani pre 1.0.7 |
