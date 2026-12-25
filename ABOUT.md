# 🎯 Lokal: darts tournaments that run themselves

**Lokal** is a system for darts tournaments in a bar or a club. The organiser makes a tournament on a phone, matches go to the boards by themselves, results come in by themselves from the Autodarts boards, and the TV at the venue shows everything live and calls the players by voice.

No paper, no shouting "who's next", no copying results.

Everything at one address: **turnirdarts.rs** (the tournament, installation, guides). At a venue with a server: **lokal-server.local**. Setting it up and using it, step by step: [the guide](GUIDE.md). Na srpskom: [Šta je Lokal](O-LOKALU.md).

---

## What you get

### 📱 A tournament on a phone
- Made in a couple of minutes: the players' (or pairs') names, format, number of legs, boards. Regular players are remembered and picked with a tap.
- **Formats**: groups (one group is a round robin, with a knockout after or the table only), knockout, double elimination (winners' and losers' brackets, grand final). A match for third place, a random draw or seeds, singles or pairs (and random pairs).
- **Game and legs**: 301 / 501 / 701 (double in/out) or cricket; the legs set separately for groups, knockout, losers' bracket and final.
- Works on phones, tablets and laptops, in the browser, on the iPhone too. Nothing has to be installed, and it can be added to the home screen as an app.
- In Serbian or English: every device chooses its own language, and the venue chooses the TV's.
- Protected by a PIN: only the organiser runs the tournament.

### 🎯 The boards run themselves
- When a board frees up, it takes the next match in line by itself, and only a match whose players aren't on another board.
- In the groups, each group plays on its own board, and the TV shows for each board who plays next, so the players get ready.
- With **Autodarts**: the lobby opens by itself at the board, with the right game and legs and the names seated. Players just press Start.
- The result, legs, average, 180s and highest checkout come in by themselves. A misread dart can be corrected in Autodarts before the result is entered.
- A player isn't there? The match is postponed to the end of the line. A wrong result? Corrected with one tap.

### 📺 The TV at the venue
- Every board live: who plays, points, legs, the darts of the current turn.
- Groups with tables, the knockout bracket, who's next, the latest results, and the podium at the end.
- **Calls by voice**: "Stefan versus Nikola, to board two." In the TV's own voice, in the venue's language.
- The TV finds the server on the network by itself, no setup.

### 📡 Live for everyone
- Every tournament has its own link and QR code: players and the public follow the boards, groups and bracket on their phones, without signing in.
- All tournaments being played right now: **turnirdarts.rs/turniri**.

### 🔁 No maintenance worries
- New versions install by themselves, never during a tournament.
- A power cut? The tournament is saved and carries on where it stopped.
- Games outside the tournament (someone just walks up and throws) don't get in its way.

---

## Three ways to run it

| | What you need | Results |
|---|---|---|
| **Full venue** | a small Linux computer as the server, Autodarts boards with a computer by each, an Android TV | come in by themselves |
| **Venue without Autodarts** | server and Android TV | the organiser enters them with a tap |
| **Phone only** | nothing: the site with an access code; the internet is needed to open it and for a new tournament, one being played goes on offline | the organiser enters them |

Signing in to the site is per device and lasts a month, then it is extended: the link you got (no typing), an access code, or a request for access approved with one tap.

"Phone only" is for a tournament anywhere: away, at home, at an event. The whole tournament is on one device, with no server or TV, and the schedule and calls to the boards work the same.

---

## What one night looks like

1. **The organiser** scans the QR code on the TV, enters the PIN and makes the tournament. The draw is done at once.
2. **The TV** calls the first matches: "COME TO THE BOARD", and by voice who plays on which board.
3. **At the board** the lobby is already open with the names. The players press Start and play.
4. **The TV** shows the points and darts live. At the end of the match the players press Finish and the result is entered by itself.
5. **The board** gets the next match at once, and the groups and bracket fill in by themselves.
6. **The end**: the TV shows the winners, and the organiser makes the next tournament with one tap.

---

## What you need

- **Server**: any small computer with Linux (one board's computer will do), on the venue's network. Installing it is one command and a few questions (language, number of boards, PIN).
- **Boards**: Autodarts with a computer and Firefox (the "Lokal Autodarts most" add-on installs from the server's page with one click), or ordinary boards without Autodarts.
- **TV**: an Android TV or TV stick (e.g. Xiaomi TV Stick); the app downloads from the server.
- **Network**: the venue's Wi-Fi. The internet is needed only by Autodarts and for updates.
- **Players need nothing.**

---

## Privacy and data

Tournaments and players' names stay on the server at the venue (or on one device in "phone only"). A tournament goes online only for its live link and the list of live tournaments; the list of regular players never does.
