# Glacier Bank phishing-awareness training replica

A **classroom cybersecurity demo**. This is a deliberately fake bank login page
used to teach students how convincing phishing sites look and how credential
theft works. **It is not operated by or affiliated with Glacier Bank / Glacier
Bancorp, and no real credentials should ever be entered.**

## What it does

- Mimics the look of an online-banking homepage (header, hero, login panel, footer).
- On "login", shows an *attacker console* overlay echoing what was typed, to
  illustrate exactly what a real phishing site would have stolen.

## Safety properties (enforced by `make check`)

- A persistent **TRAINING DEMO** banner on every page.
- `noindex, nofollow` so search engines do not surface it.
- The login form has **no action** and the JavaScript makes **no network calls**:
  whatever is typed stays in the browser and is never transmitted or stored.

`make check` fails the build if any of these are broken.

## Run locally

```sh
make serve      # serves on $WORKFLOW_PORT_BASE (default 40100)
# then open http://localhost:40100
```

## Checks

```sh
make check
```

Enable the git hook once per clone:

```sh
git config core.hooksPath .githooks
```

CI runs the same `make check` on every push and pull request.

## Hosting note

If published to GitHub Pages, the banner, disclaimer, and `noindex` keep it
clearly identifiable as a training artifact rather than a deceptive clone.
