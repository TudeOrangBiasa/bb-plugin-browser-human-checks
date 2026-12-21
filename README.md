# Browser Human Checks

Let agents try to get through a website's CAPTCHA or other human check in the
browsers they control, when the user turns the permission on.

## Install

```sh
bb plugin install git:https://github.com/TudeOrangBiasa/bb-plugin-browser-human-checks.git
```

Then open **Settings → Browser Human Checks** and turn on
**CAPTCHAs and other human checks**.

![Browser Human Checks settings page in BB](assets/screenshots/settings.jpg)

The plugin adds a **Browser Human Checks** page under BB Settings with one
setting:

- **CAPTCHAs and other human checks** (off by default): let agents try to get
  through the check as a normal visitor would. Some websites' terms do not
  allow this, and a site may block an account that tries it.

The permission is checked live, so changing the setting affects existing
agent sessions as soon as the agent reaches the next human check.

## How agents use it

Before interacting with a CAPTCHA or other human check, the agent runs:

```sh
bb browser-human-checks status --json
```

The answer is `{"allowed": true}` or `{"allowed": false}`.

- When allowed, the agent may click the checkbox, follow the visible challenge,
  or hand off to the user as the site offers. It is told not to bypass the
  check, script around it, or use third-party solving services, and to stop
  after a reasonable attempt.
- When not allowed, the agent stops and tells the user which page and check
  blocked it. In a desktop browser session the user can use **Take over**.

## Admin

Change the setting from Settings → Browser Human Checks, or from the CLI:

```sh
bb plugin config browser-human-checks set allowHumanChecks true
bb plugin config browser-human-checks set allowHumanChecks false
```

## Development

```sh
bb plugin build
```

Install the local directory on the machine running the BB server, then reload:

```sh
bb plugin install <path-to-this-directory>
bb plugin reload browser-human-checks
```
