# AcWing Dark Fix

Dark-mode fixes for [AcWing](https://www.acwing.com/). This project patches the bright panels, tables, search UI, Markdown/problem content, dialogs, scrollbars, and code blocks that can remain light when Dark Reader or browser dark mode is enabled.

## Install

### Userscript

Install `userscript/acwing-dark-fix.user.js` with Tampermonkey, Violentmonkey, or another userscript manager.

Published on GreasyFork:

https://greasyfork.org/en/scripts/578516-acwing-dark-fix

### Browser Extension

1. Open `chrome://extensions/` or `edge://extensions/`.
2. Enable developer mode.
3. Choose "Load unpacked".
4. Select the `extension/` directory.

### Userstyle

Install `userstyle/acwing-dark-fix.user.css` with Stylus or another userstyle manager.

## Behavior

- Runs only on `acwing.com`.
- Enables automatically when the system/browser prefers dark mode or when Dark Reader is detected.
- Keeps AcWing's original light appearance when dark mode is not active.
- Preserves problem difficulty colors: easy is green, medium is yellow, hard is red.
- Uses Dracula-inspired code colors adapted from `phycat-vampire.css`.
- Does not collect, store, or transmit user data.

## Project Structure

```text
extension/   Chrome/Edge extension source
userscript/  GreasyFork/Tampermonkey userscript
userstyle/   Stylus userstyle
```

## Release Checklist

1. Update `extension/manifest.json`.
2. Update `userscript/acwing-dark-fix.user.js`.
3. Update `userstyle/acwing-dark-fix.user.css`.
4. Rebuild any store ZIP from the `extension/` directory only.
5. Upload the userscript update to GreasyFork.

## License

MIT
