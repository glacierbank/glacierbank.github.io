# Instructor notes

This page is for you, not the students. It has a 5 minute demo script and a
few discussion questions for the phishing-awareness replica in this repo. The
site is live at https://glacierbank.github.io and runs locally with
`make serve` on port 40100.

## Before class

1. Open the live site, or run `make serve` and open http://localhost:40100.
2. Make sure and have a fake username and password in mind. Do NOT type a real
   password into any login box, even this one, because it is a bad habit to
   practice in front of 30 people.
3. If you are projecting, zoom the browser to about 150% so the red training
   banner and the address bar are both readable from the back row.

## 5 minute demo script

1. Show the page with the training banner hidden from view (scroll it off, or
   just cover the top of the screen for a second) and ask the class "is this
   Glacier Bank?". Most will say yes, which is the whole point.
2. Now scroll up and reveal the red **CYBERSECURITY TRAINING DEMO** banner, the
   fake domain in the top bar (`glacierbank-online-secure.example`), and the
   footer disclaimer. The look is real, the details are not.
3. Type the fake username and password and click **Submit the Login**.
4. The attacker console pops up and shows exactly what the page captured, plus
   a timestamp and the browser string. Point out that on a real phishing site
   this is the moment the attacker owns the account.
5. Walk through the three red flags listed in the popup: the domain is wrong,
   there was no real login so any password "worked", and the padlock is just
   text on the page, not a certificate for the bank.

So far so good. The payoff is that a page can look perfect and still be a trap,
and the only reliable tell is the address bar.

## How it stays safe

The site cannot steal anything, on purpose. The login form has no action and
the JavaScript makes no network calls, so whatever a student types stays in
their own browser and is shown back to them. Nothing is sent anywhere and
nothing is stored. The page is also marked `noindex` so it will not show up in
search results. `make check` enforces all of this and runs on every commit, so
a future edit cannot quietly turn the demo into a real credential stealer.

## Discussion questions

1. You got an email with a link to this page. What could you check, before
   clicking and after, to decide if it is real?
2. The address bar here says `glacierbank.github.io`, not `glacierbank.com`.
   How many of you would have noticed that in a hurry?
3. Attackers often register lookalike domains like `glac1erbank.com` or
   `glacierbank-secure.com`. Why are these so effective, and what defenses
   (password managers, bookmarks, 2FA) break the attack?
4. This demo only grabbed a username and password. What else could a fake bank
   page ask for, and why would a victim hand it over?

## Teardown

Nothing to tear down. If you ran it locally, stop the server with Ctrl-C. The
live site can stay up between semesters since it is clearly labeled.
