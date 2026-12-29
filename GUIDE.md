# 🎯 Lokal tournaments: the guide

Everything needed to set Lokal up and use it, step by step, for each way of running it. Na srpskom: [uputstvo](UPUTSTVO.md).

**Contents**

1. [What is what](#1-what-is-what)
2. [Three ways to run it](#2-three-ways-to-run-it)
3. [A new venue: the server](#3-a-new-venue-the-server)
4. [The mini PC by each board: the Firefox add-on](#4-the-mini-pc-by-each-board-the-firefox-add-on)
5. [The TV](#5-the-tv)
6. [The organiser: phone, tablet, laptop](#6-the-organiser-phone-tablet-laptop)
7. [Making a tournament](#7-making-a-tournament)
8. [Tournament night: how a match goes](#8-tournament-night-how-a-match-goes)
9. [A tournament without Autodarts (with a server)](#9-a-tournament-without-autodarts-with-a-server)
10. [No server: one device only](#10-no-server-one-device-only)
11. [Updates](#11-updates)
12. [When something doesn't work](#12-when-something-doesnt-work)
13. [A test tournament after setting up](#13-a-test-tournament-after-setting-up)

---

## 1. What is what

| Part | Where | What it does |
|---|---|---|
| **Lokal server** | a Linux computer at the venue (usually one board's mini PC) | Runs the tournament: the draw, the order of matches, calls to the boards, results. Keeps everything, even through a power cut. |
| **Firefox add-on** "Lokal Autodarts most" | the mini PC by each board | Opens the Autodarts lobby at the called board, seats the players and sends the points and the result to the server. |
| **Lokal TV** | an Android TV (e.g. Xiaomi TV Stick) | The boards live (points, legs, darts), groups, bracket, who is next, calls by voice, and the podium at the end. |
| **Lokal tournament** (organiser) | a phone, tablet or laptop, in the browser | Makes and runs the tournament. Protected by a PIN. |

```
Organiser (phone / tablet / laptop) ──► Lokal server ◄── Firefox add-on by each board
                                             │              (Autodarts: lobby, points, result)
                                             ▼
                                    TV (boards live, groups, bracket, calls)
```

Everything goes over the venue's Wi-Fi / network. The internet is needed only by Autodarts (the boards' mini PCs) and for updates. Players need nothing.

**Language:** every phone, tablet and browser has its own **SR · EN** switch at the top (it starts in the device's language). The TV, its calls and the server's pages speak the venue's language, set on the server (chapter 3).

## 2. Three ways to run it

| Way | What you need | Results | Where it opens |
|---|---|---|---|
| **A. Full venue** | server, the add-on on the mini PCs, TV (recommended) | come in from Autodarts by themselves | the QR code on the TV or `lokal-server.local` |
| **B. Venue without Autodarts** | server, TV (recommended) | the organiser enters them | same as A |
| **C. One device only** | the internet to open it and for every new tournament | the organiser enters them | `turnirdarts.rs` → **Web only** (the first time: a link with a code, a code, or a request for access) |

A and B are the same system: the only difference is one switch when making the tournament ("Lokal opens the lobby"). C is for a tournament anywhere (another venue, at home, an away event): the whole tournament is on one phone, tablet or laptop, with no TV.

---

## 3. A new venue: the server

**You need:** a Linux computer (Ubuntu or Debian) with the internet, on the venue's network. It can be one board's mini PC. An account with `sudo` rights. About 10 minutes.

1. On that computer open the **Terminal** and type (one line):
   ```bash
   wget -qO- turnirdarts.rs/instalacija | sudo bash
   ```
2. Type the computer's password (nothing shows while you type; that's normal).
3. The installation asks:
   - **Access code**: you get it from Lokal's owner. Without it nothing is installed. One code works on one computer.
   - **Language** (`sr` or `en`): the language of the TV, its calls and the server's pages. It offers the computer's own.
   - **How many boards does the venue have?** e.g. `3`
   - **The organiser's PIN** (digits only). It lets you into the organiser's app. Remember it.
   - **Name this computer `lokal-server`?** Answer `Y`. Then the server is always at `lokal-server.local`, whatever its IP address.
4. At the end it prints the server's address, the PIN and where the settings are. **Keep that message** (take a photo of the screen).
5. Check: in Firefox on that computer open `localhost`. You should see the "Lokal" page with buttons, a QR code and files.

From now on the server starts by itself when the computer is switched on, and updates by itself (chapter 11).

**For the router:** if you can, reserve an IP address for the server in the router (DHCP reservation). It isn't required: `lokal-server.local` works even when the address changes.

**Settings later: in the browser, no terminal.** From any phone or computer on the venue's Wi-Fi open `lokal-server.local` → **⚙️ Settings** (or straight `lokal-server.local/podesavanja`) → the organiser's PIN. There you find the venue's name, **access code** and **language**, the number of boards, the PIN, and new versions. **Save**: the server restarts by itself, at once if nothing is running, else as soon as the tournament ends.

**Lokal on the internet (live, phones find the server by themselves):** the server works only with an access code, the one from the installation. Another code is entered in **⚙️ Settings**; with the field empty, the server asks Lokal's owner for access by itself. Without a valid code no tournament can be made (one being played goes on to its end). The code lasts a month, then Lokal's owner extends it; the server's start page says when the end is near. For every new tournament the server needs the internet, because the code is checked then; one being played goes on without it. With the code, a tournament on the server is live for everyone (a link and a QR code on the TV), and `turnirdarts.rs` on a phone at the venue offers "Open on the server" by itself. If the venue doesn't want its tournaments on the internet: `CLOUD=ne` in `/etc/lokal/lokal.env` (the code is checked all the same).

(By hand, in the terminal, still works: `sudo nano /etc/lokal/lokal.env`, then `sudo systemctl restart lokal-server`. What was saved in the browser counts over that file.)

**Regular players:** the names the app offers when making a tournament. The list fills itself (new players are remembered while *Remember the new players* is on); the first list is in `/etc/lokal/players.txt`.

---

## 4. The mini PC by each board: the Firefox add-on

**You need:** Firefox 140 or newer, play.autodarts.com open and signed in, that board connected in Autodarts. Repeat for each board.

1. On the board's computer open a terminal (**Ctrl+Alt+T**) and type one line, **without sudo**:
   ```
   wget -qO- lokal-server.local/tabla | bash
   ```
   (If it fails: `wget -qO- lokal-server.local:8080/tabla | bash`.) From then on Firefox with play.autodarts.com opens by itself after every start, and right now the server's page opens too.
2. On that page click **lokal-autodarts-most.xpi** → Firefox asks whether to add the add-on → **Add**.
3. Reload the page (**F5**). Buttons appear: **"This computer is Board 1", "Board 2"…** Click the board this computer stands by. The button turns coloured: the add-on is set up. **You never type the server's address:** the add-on finds the server on the venue's network by itself, and finds it again if the router gives the server another address.
4. Open play.autodarts.com, sign in and leave it open.
5. For the computer to come back to Autodarts by itself after a power cut: *Settings → System → Users → Automatic Login*.

**Check:** `about:addons` → *Lokal Autodarts most* → *Options*. It says which server was found, and the status at the bottom ("Last sent: … OK" when all is well). Fill in the server's address only if the add-on doesn't find it by itself. The add-on speaks the language of Firefox.

Board numbers must be the same everywhere: in the add-on, on the TV and in the tournament. The add-on updates by itself afterwards.

---

## 5. The TV

**You need:** an Android TV or TV stick on the **same network** as the server (not on a "guest" Wi-Fi).

1. On the TV install the free **Downloader** app from the Play Store.
2. In Downloader type the short address:
   ```
   lokal-server.local/tv
   ```
   (from the venue's server; if the TV doesn't know `.local` addresses, the server's IP, e.g. `192.168.1.5/tv`), or from the internet:
   ```
   turnirdarts.rs/tv
   ```
3. **Install**. If the TV asks whether Downloader may install apps, allow it.
4. Open **Lokal TV**. It finds the server in a few seconds ("Looking for the Lokal server on the network…"). If it doesn't, enter the address the server's installation printed and **Connect**.

**Without the TV app, or without a TV:** on any TV with a browser (smart TV), laptop or monitor open `lokal-server.local/ekran` (or `server-IP/ekran`) and go full screen. It shows the same as the app, with the same QR code for the organiser, only without the voice for calls.

**What the TV shows:**
- **While there is no tournament:** the QR code "Organiser: scan the code with your phone" and the boards.
- **During a tournament:** (more than 4 boards stand in two rows; with fewer matches left than boards only those in play stay) each board (FREE / COME TO THE BOARD / PLAYING / CONFIRM THE FINISH / INTERRUPTED), points and darts live, groups, who is next ("Next up") and the latest results.
- **Once the knockout starts:** the bracket alone, across the whole screen, without scrolling. A match on a board is framed and carries the board's number, and one thin row above has only the boards being played on, with points and darts live. When names would get small, rounds that are over go; the first round of a big tournament (e.g. 27 pairs) is listed.
- **The end:** the podium, until the organiser makes a new tournament or takes it off the TV.

**Calls:** when a match gets a board, the TV chimes and says e.g. "Stefan versus Nikola, to board two." It speaks with the TV's own voice, in the venue's language. The voice is changed in the TV's settings: *Settings → Device Preferences → Accessibility → Text-to-speech output* (a little different on some TVs). There you find the engine (e.g. Google), the **speech rate**, the **pitch**, and the download of a voice for the language. Without a voice for the venue's language the TV doesn't call out loud.

---

## 6. The organiser: phone, tablet, laptop

The organiser's app is in the browser, from the venue's server. Nothing to install; it works on Android, iPhone, tablet and laptop, and is always the same version as the server.

**The device must be on the venue's Wi-Fi** (the same as the server, not a "guest" network). From mobile data or another network the server doesn't accept changes to the tournament.

### Phone or tablet
1. Connect to the venue's Wi-Fi.
2. With the camera scan the **QR code on the TV** (shown while there is no tournament; it opens a choice, then **Tournament**) or on the `lokal-server.local` page on the monitor of any mini PC.
3. **Lokal tournament** opens. The server's address is already filled in: enter the **PIN** → **Sign in**.
4. Recommended: add it to the home screen, so next time it opens like an app.
   - **Android (Chrome):** menu ⋮ → *Add to Home screen* / *Install app*.
   - **iPhone (Safari):** the share button → *Add to Home Screen*.

### Laptop
1. Connect the laptop to the venue's Wi-Fi.
2. In the browser (Chrome, Edge, Firefox, Safari) open **`lokal-server.local`** (it's also on the TV, under the QR code: "On a laptop: lokal-server.local").
   - If it doesn't open (some Windows computers don't know `.local` addresses), type the address shown under it on the TV, e.g. `192.168.1.5`.
   - Or open `turnirdarts.rs`: on the venue's Wi-Fi it offers **📍 Open on the server** at the top.
3. **🏆 Tournament** → enter the **PIN** → **Sign in** (Enter works).
4. Keep it as a bookmark, or in Chrome/Edge the *Install* icon in the address bar: it opens in its own window, like a program, and the PIN is remembered.

### One device runs it, the others watch
A tournament on the server is **run from one device only**: the first one that changes something (makes the tournament, enters a result). Everyone else with the PIN sees **👀 Watching only**: everything live, without the buttons for changes.

- The device running it has a card **📱 You run the tournament from this device** with a **Hand over** button. After that the tournament is run by the first device with the PIN that changes something.
- When the tournament is deleted or stopped, anyone may run the next one.
- **If the running device's battery dies or it breaks** before it could hand over: restarting the server frees it (`sudo systemctl restart lokal-server`; the tournament and its results stay).

### Getting around
- **Back** (the browser's button, a swipe on the phone, Alt+← on a laptop) works as a step back: from a tournament that hasn't started it returns to the filled-in form, from the new-tournament form it returns to the finished tournament.
- **Sign out** (top right) removes the PIN from this device. The tournament on the server stays.
- **SR · EN** (top right) switches this device's language.
- On a wide screen (a tablet on its side, a laptop) the tournament is in two columns: the boards and who is next on the left, groups and bracket on the right.

---

## 7. Making a tournament

In the organiser's app, the **New tournament** screen. At the top is only what changes every time: **name**, **players** and **format**. Right under the format are its stages (how many groups, who goes on). Everything else (legs, boards, game, draw) is folded under **More settings**: one line under that title says what is chosen (e.g. "first to 2 / 3 / 3 · 501 DO · boards 1–3"), and a tap opens it. If the line is red, no board is chosen.

**The last tournament is remembered:** the form starts with the settings of the tournament last made on that phone or computer (format, legs, game, draw), without the name and the players. For an ordinary Friday tournament it's enough to type the name, tap the players and **Make tournament**.

1. **Tournament name**, e.g. "Friday 501".
2. **Players**
   - **Singles** or **Pairs**.
   - **One list for everyone:** tap the regulars, type the new ones, and they are all on the same list, one name per line. A second tap takes a player off (*Show all* for all the regulars; *Edit* → a tap takes a name off the regulars).
   - **Remember the new players:** on, next time you only tap them; off, they play only this tournament.
   - **Pairs:** two choices.
     - **The app draws the pairs:** choose and type the players, the app pairs them at random. **Seeds:** tap the strongest; seeds don't play together, each gets a partner who isn't one (with more seeds than pairs, the extra ones play together).
     - **I make the pairs:** each pair has its own row with two places, **player & partner**. Tap two regulars and they are a pair (their buttons show the pair's number), or type a name: regulars are offered as you type, and Enter goes on to the next place. Regulars and new players mix freely. Whoever has no partner is yellow. **✕** removes the pair. A whole list of pairs can be pasted into the first place, one pair per line, written any way you like (`Ana - Boki`, `Ana and Boki`, `Ana & Boki`).
     A pair plays as one player, with shared points.
   - **Seeds** (optional): in **Singles** tap the strongest players; when you make the pairs, tap **☆** by the strongest pairs. In groups each seed goes to a group of its own (more seeds than groups: spread evenly), in a knockout seeds meet as late as possible, and everyone else is drawn at random. The number by ★ is the order: tap the strongest first. With one group seeds change nothing. When the app draws the pairs, seeds only don't play together in a pair.
3. **Format:** tap one of three. Its settings are right under it:
   | Format | Settings |
   |---|---|
   | **Groups** | **number of groups** (1 = one group, everyone plays everyone), **how many go on** from each group (with one group: in all to the knockout; **0 = only the table, no knockout**), match for third place. One group sends the best 4 to the knockout unless changed; 0 is chosen each time, never kept from the last tournament |
   | **Knockout** | match for third place |
   | **Double elimination** | a deciding match in the grand final (if the losers' bracket winner wins the grand final) |

   **Legs** (under **More settings**; how many legs win the match), by stage: groups / table matches, knockout or winners' bracket, **losers' bracket**, final or grand final. It also shows by each match ("first to 3") and above each round of the bracket. Above them are two ways to say it: **First to N** ("first to 3") or **Best of N** ("best of 5"); it's the same match (whoever wins 3 first), only written as the venue is used to. Autodarts plays it the same.
   Points 4–6 are under **More settings** too.
4. **Boards for the tournament:** which boards take part (those with a running mini PC are already chosen). **Final on board:** *Any* or a given board (e.g. the one by the TV). The final then waits for that board.
   - **Schedule:** *First free board* (the default, the shortest evening: a board takes the next match whose players are free at once; rounds go in order, unless a board would stand empty for it) or *Round by round* (the next round starts only once the whole round before is over; the TV says "Round two"; chosen for each tournament, not carried over from the last one). Round by round costs nothing with as many boards as a round has matches (e.g. 6 players on 3 boards); with fewer boards the evening is noticeably longer.
   - **Each group on its own boards** (several groups, several boards): on, a group plays on its own boards only and the TV says who is next; off, groups play on any free board.
5. **Autodarts lobby** (with a server only)
   - **Lokal opens the lobby** on: at the called board the lobby opens by itself with the chosen game: **301 / 501 / 701** (Double out, Double in) or **Cricket** (Cut throat), and **Bull-off**.
   - Off: the lobby is opened by hand in Autodarts (the names are still seated by themselves), or the game is played without Autodarts (chapter 9).
6. **Draw:** *Random draw* (the app draws the order and the groups) or the order of the list (the first is the first seed).
7. **Make tournament.**

**Check before the start:** you see the groups and the bracket.
- **← Edit** (or Back): returns the form exactly as it was filled in.
- **Delete:** deletes the tournament.
- **Start tournament:** from then on matches go to the boards by themselves.

There is only one tournament at a time. While one is running a new one can't be made: first **Stop tournament**.

---

## 8. Tournament night: how a match goes

**Before the start:** the server and the mini PCs on, Firefox with play.autodarts.com on every mini PC, the TV on **Lokal TV**.

1. **The call.** When a board frees up, it takes the first match in line whose players aren't on another board. The TV shows **COME TO THE BOARD** and calls the players. If all the next players are still playing somewhere, the board waits ("Waiting for players from other boards"). The **Next up** list shows who follows, so the players get ready.
   In a group each team plays its matches in the order of rounds. If a board would stand empty for it, the board takes a match between free players who have played least so far, so someone may be two matches ahead of the others (except a group of 6 on 3 boards, which always goes in order: that is the least sitting there). No match is left uncalled (a match sent back with **Postpone** goes to the end and holds nobody up).
   **Places in a group:** points (2 a win), then leg difference, then legs won. Teams level on all three are split by their score among themselves: wins in the matches between them, then leg difference and legs won in those matches. Still level where it decides who goes on (or who is first when nobody goes on), they **play it off**: after the group's last match Lokal calls a one-leg match on the group's board by itself. Two play one match; three or more play a knockout in entry order (the last entered first, the winners go on) until it is known who goes through. The knockout after the groups waits for it. Where it decides nothing, the order they were entered in stands (no bull-off).
   A tournament made with "0 = only the table" can still get a knockout: in the organiser's app **Go on to a knockout** (how many of the best, then **Make the knockout**); they play by their places, 1st v 4th, 2nd v 3rd.
   In a tournament with groups, each group plays only on its own boards (shared out evenly by themselves; changed in **More settings → The groups' boards**), and the knockout goes to the first free board. While the groups play, each board shows **Next: …**, so the players get ready. Out loud the TV says only a match called to a board, and only once.
2. **The lobby.** On that board's mini PC the lobby opens by itself, with the game and the legs for that stage and the names seated. The players press **Start**.
3. **The game.** The TV shows **PLAYING**, the points, legs and darts live.
4. **The end of the match.** When Autodarts reads the winning dart, the TV shows **CONFIRM THE FINISH**: the result waits for the players to press **Finish**. That way a misread dart can still be corrected in Autodarts.
5. **The result.** After Finish the result is entered by itself, the tournament moves on, and the board gets the next match.

**What the organiser does when something is off** (tap the match in the app, in the list or in the bracket):
| Situation | What you do |
|---|---|
| Autodarts or the add-on doesn't work | tap the match → enter the legs → **Save** |
| A player isn't there | the TV says each call only once; if they aren't there, tap the called match → **Postpone** (it goes to the end of the line) |
| The players are at the board and there is no Autodarts | on the board's card **The match has started**: the TV and the phones say **PLAYING** instead of the call; tapped by mistake, **Not started yet** takes it back. Not required, the result goes in without it too |
| A board broke down or is taken | on the board's card **Pause the board**: its match goes back to the front of the line, and the board gets nothing until you tap **Switch the board on** (the TV says PAUSED) |
| A match should go to another board | tap the match → **Move to board** and the number of a free board |
| A player or pair leaves | tap any of their matches → **Leaves the tournament** → the name → **Yes, leaves**: every match they still have goes to the opponents (the most legs for them, 0 for whoever left). It can't be undone. |
| A wrong result | tap the finished match → correct the legs (while those players' next match hasn't started) |
| The match was aborted or deleted in Autodarts | after 15 s the match is **INTERRUPTED** (TV and app): **Enter result** or **Call again** (a new lobby at the same board) |
| The whole tournament must stop | **Stop tournament** |

Games outside the tournament (someone just walks up and plays) don't get in the way: the server accepts only a match made after the call, at the board of that call.

**The end of the tournament:** the TV shows the podium. In the app: **New tournament** (the form for the next one; Back returns to the finished one) or **Take off the TV**.

---

## 9. A tournament without Autodarts (with a server)

A classic tournament on ordinary boards, with the TV:

1. When making the tournament, switch off **Lokal opens the lobby**. The legs by stage stay in the Format section.
2. Everything else works the same: the draw, calls to the boards, announcements, the TV, the line.
3. After a match the organiser taps it and enters the legs → **Save**. The board frees up and gets the next match.

The Firefox add-on isn't needed then.

---

## 10. No server: one device only

The whole tournament on one phone, tablet or laptop: no server, TV, Autodarts or internet. You enter the results.

### The first time
1. Sign in, with the internet, in one of three ways:
   - **The link you got** (with the code in it): open it on that device and you're in without typing.
   - **An access code**: open **turnirdarts.rs** → **Web only**, enter the code (e.g. `ABCD-EFGH-JKMN`; lower case and spaces don't matter) → **Sign in**.
   - **No code**: on the same screen **No code: ask for access** → enter your name, club or venue → **Ask for access**. Once the owner approves, you're in by yourself (the page may even be closed; it will wait for you).

   **One access works on one device** (and that browser). On another device the same code says "This code is already used on another device". An access lasts a month; then Lokal's owner extends it, or you ask for it again.
2. The tournament form opens at once. You set the **number of boards** in it: **More settings** → **Boards for the tournament** (− / +, 1–12).
3. Add it to the home screen / install it (as in chapter 6). **The internet is needed** to open the app and for every new tournament (the access is checked then); after that the tournament goes on offline. If you close the page in the middle of a tournament, it opens offline too. The address is `turnirdarts.rs` (at a venue with a Lokal server, that page offers the server too).

### The tournament
As in chapters 7 and 8, without the Autodarts section: make the tournament, start it, the app calls matches to the boards, and after each match you tap it and enter the legs. Groups, table, bracket, Postpone and corrections work the same.

### Live for players and the public
Under the tournament's title is a card **📡 Live for players and the public** with a link (e.g. `turnirdarts.rs/g/krj2zpxh`). Tap **Send link** (Viber, WhatsApp…) or **QR code** and let them scan it. Whoever opens the link sees the same as a venue's TV: during the groups the boards, tables, who is next and the latest results, in the knockout the bracket and the boards being played on, and it refreshes by itself. They don't need to sign in. Opened on a TV with a browser, it's the venue's TV screen even without a server. Every tournament being played is also listed at `turnirdarts.rs/turniri`.

Once a tournament is over, it stays in the **archive** at `turnirdarts.rs/arhiva`: standings, groups, bracket and every match, the venue's season ranking (points: 1st 10, 2nd 7, 3rd–4th 5, 5th–8th 3, everyone else 1) and each player's numbers. Between tournaments and after the results, the TV shows the season ranking in turns. Type a player's name the same way every time: "Cobe" and "Čobe" are two players to the archive.

### The venue in the cloud (a venue account)
Every device with an access code is a venue too: at the top right is **🏠 Venue**, straight away, with nothing to set up. That's where you pair a TV and add other phones:
1. First **set the venue's PIN** (4 to 8 digits). It's asked for every change to the venue and its devices.
2. **Venue**: the name, the number of boards, the language of the TV and the calls.
3. **Devices → Add a phone, tablet or laptop**: type a name, **Make a link**, then open it on that device or scan the QR code (once, within 7 days). **Delete** takes a device off the venue.
4. **Pair a TV**: on the TV open Lokal TV; while it looks for a server it shows a six-digit code. A TV with only a browser (a smart TV, a TV stick with a browser): open `turnirdarts.rs/ekran`, it shows the same code; press OK on the remote for full screen and the calls. Type the code here and tap **Pair**. In a few seconds the TV shows the tournament from this device, and when there is none too; it stays paired after being turned off.

The venue's number of boards holds for all its devices: the tournament form takes it by itself. Several phones of a venue: the TV shows the tournament of the phone that made it. Another phone doesn't take it off just by opening the app; only its new tournament goes to the TV. Without the internet the tournament goes on, and the TV and the live link catch up as soon as it's back.

### The TV window from a laptop
A TV on the laptop's HDMI cable (an extended display), without the TV app and without a server: under the live card is **📺 TV window**. Tap **Open the TV window**, drag the new window to the TV and click inside: it goes full screen, shows the same as a venue's TV, and says the calls (a chime, then "Ana versus Ema, to board two.") in the computer's voice. The screen stays on while the window is open. It follows every change from the organiser's window at once, even offline. For a Serbian voice, add a Serbian or Croatian voice in Windows settings (Time & language → Speech); without one the default voice reads.

The tournament goes online after every change, whenever the device has the internet (without it everything keeps working, and it's sent later). Every tournament has its own link. Only the tournament is sent, not your list of regular players. A tournament that doesn't change for a month disappears from its link.

### Important
- The tournament and the regular players are **only on that device and in that browser**. Another browser or another phone doesn't see that tournament.
- **Clearing the browser's data** (history, "cookies and site data") deletes the tournament too. Don't do it in the middle of a tournament.
- Closing the page or the phone doesn't matter: the tournament is there when it opens again.
- A new laptop or phone, another browser, or cleared browser data: ask for your code to be freed, then enter it on the new device.
- If you're told the access has ended or was revoked, ask for access again, or ask Lokal's owner to extend it.

---

## 11. Updates

Everything updates by itself; the settings, the PIN, the regular players and a running tournament stay.

| What | How |
|---|---|
| **Server** | checks for a new version every hour and installs it, **never while a tournament is running**. New venues (`UPDATE_CHANNEL=stable` in the settings) get only versions already proven in practice. |
| **The organiser's app (web)** | comes from the server, so it's always new; after a server update just open it again |
| **Web without a server** | the new version loads the next time it opens with the internet |
| **TV** | "New version · Install" shows up: one click (the first time the TV asks for permission to "install unknown apps") |
| **Firefox add-on** | Firefox updates it by itself |

**The server's clock:** every hour the server checks its clock. If it's more than a minute off, Autodarts matches wouldn't count, so the `lokal-server.local` page says so in red. The fix, on the server: `sudo timedatectl set-ntp true`.

Updating the server right now (when no tournament is running):
```bash
sudo systemctl start lokal-update
```

---

## 12. When something doesn't work

**Commands on the server:**
| What | Command |
|---|---|
| Live log (exit with Ctrl+C) | `journalctl -u lokal-server -f` |
| Is it running (exit with q) | `systemctl status lokal-server` |
| Restart | `sudo systemctl restart lokal-server` |
| Settings | in the browser: `lokal-server.local/podesavanja` (or `sudo nano /etc/lokal/lokal.env`) |

**A phone, tablet or laptop doesn't open the app / "The server can't be reached"**
- The device isn't on the venue's Wi-Fi, or is on a "guest" network. Move it to the network the mini PCs are on, or switch off "client isolation" / "AP isolation" in the router.
- The laptop doesn't know `lokal-server.local`: type the server's IP address (chapter 6).
- The server isn't running: `systemctl status lokal-server` should say "active (running)".

**"Tournaments are run only from phones on the venue's network"**
- The device is on mobile data or another network. Connect it to the venue's Wi-Fi.

**"Wrong organiser's PIN"**
- The PIN is changed at `lokal-server.local/podesavanja` (it needs the old PIN). If it's forgotten: on the server `grep ADMIN_PIN /etc/lokal/lokal.env /var/lib/lokal/podesavanja.env` shows it (the last one counts).

**The TV doesn't find the server** ("Looking for the Lokal server on the network…" never ends)
- The TV isn't on the same network as the server (guest Wi-Fi).
- Some routers don't pass the search between Wi-Fi and cable: enter the server's address by hand and **Connect**.
- When it loses the connection, the TV looks for the server again after 10 seconds. **Change server** (top right) goes back to searching.

**The TV doesn't call the players out loud**
- The TV has no voice for the venue's language: in the TV's settings, *Accessibility → Text-to-speech output*, download one, then turn the TV's sound up (chapter 5).

**The names aren't seated in the lobby / the lobby doesn't open**
- The add-on's status (`about:addons` → *Lokal Autodarts most* → *Options*):
  - "Not set up": open `lokal-server.local` and click your board (chapter 4).
  - "The server can't be reached": the mini PC isn't on the venue's network.
  - "… 401" or "403": reload play.autodarts.com (F5), sign in again.
- On the TV that board wasn't called (no COME TO THE BOARD), the tournament hasn't started, or the board isn't in the tournament ("NOT IN THE TOURNAMENT").
- Another board is chosen in the add-on.
- A match that's still going is on the screen: a new lobby opens only after it.
- "Lokal opens the lobby" is off for the tournament.
- Fallback: open the lobby by hand and type the names exactly as the TV shows them, or enter the result in the app.

**A match is going, but the TV shows no points / the result isn't entered**
- The lobby was opened before the call or at another board: the server deliberately accepts only a match made after the call, at the board of the call. Make a new lobby.
- The result can always be entered by hand: tap the match and tap a ready result (e.g. **Ana 2 : 1**), or type the legs.
- On a laptop without the mouse: type the **board's number** (its match opens), then the result **2 1** and **Enter**. Esc closes.

**Firefox won't install the add-on ("not compatible")**
- Firefox is older than 140: update Firefox.

**The bracket or the groups aren't right**
- Before **Start tournament**: **← Edit**, change it (e.g. switch off the random draw so the list's order is the seeding) and **Make tournament** again.

**Web without a server asks for the code again, or the tournament is gone**
- The browser's data was cleared, or another browser was opened. The code then shows as "on another device": ask for it to be freed, and enter it again. A tournament from another browser doesn't carry over.

**"The first sign-in needs the internet"**
- The code is checked over the internet, when the app opens and for every new tournament. One being played goes on without it.

**Deleting the tournament on the server completely:**
```bash
sudo systemctl stop lokal-server
sudo rm -f /var/lib/lokal/lokal.json
sudo systemctl start lokal-server
```

**If you get stuck, send:**
1. exactly what you see (a photo of the screen);
2. the add-on's status from that mini PC;
3. the server's log: `journalctl -u lokal-server --since "30 min ago" > ~/lokal-log.txt` (the file is in the home folder);
4. for a lobby problem: a HAR recording from that mini PC (F12 → Network → repeat the action → right-click → *Save All As HAR*).

---

## 13. A test tournament after setting up

About 20 minutes, best while the venue is closed.

1. **The connection:** the organiser signs in with the PIN → the "New tournament" screen. The TV has a green dot in the corner (live).
2. **The tournament:** 4 made-up names, *Groups, then knockout*, all boards, 501, groups first to 1 leg → **Make tournament** → check the groups → **Start tournament**.
   You expect: the boards get matches, the TV says "COME TO THE BOARD" and calls the players.
3. **Autodarts:** at the called board the lobby opens by itself with the names → Start → play (entering points by hand is fine) → after the winning dart the TV says CONFIRM THE FINISH → **Finish**.
   You expect: the result in the group on the TV and in the app, and the board gets the next match.
4. **A result by hand:** tap a called match → tap **1 : 0** under the winner's name (saved at once). On a laptop the same: the board's number, then 1 0 and Enter. The board gets the next match.
5. **Postpone:** tap a called match → Postpone. The match goes to the end of the line.
6. **An interrupted match:** abort a running match in Autodarts. After 15 s the match is INTERRUPTED → **Call again** → a new lobby opens.
7. **Power:** in the middle of the tournament switch the server off and on. The tournament is there, with the same results.
8. **The end:** play to the end (results by hand are quickest) → the podium on the TV → **Stop tournament** / **Take off the TV**.
