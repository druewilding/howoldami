# How Old Am I? 🎂

Ever wondered exactly how old you are? Not just in boring old years, but in months, weeks, and days too? With mesmerising flipping decimals that update every second? Well, wonder no more!

## What is this thing?

This is a delightfully over-engineered age calculator that tells you your precise age in:

- **Years** (with 7 decimal places of pure mathematical beauty)
- **Months** (5 decimal places, because why not?)
- **Weeks** (4 decimal places for good measure)
- **Days** (a modest 3 decimal places)

All with satisfying flip-clock animations that make you feel like you're watching the most existential slot machine ever created.

## Try it out!

Visit **[druewilding.com/howoldami](https://www.druewilding.com/howoldami/)** to discover your age in unnecessary but delightful detail.

Or flip it round with **[when will i be?](https://www.druewilding.com/howoldami/whenwillibe/)**: pick a number, choose years, months, weeks or days, and find out the exact day you were (or will be) that old. 10,000 days old is a great excuse for a party.

## Features

✨ **Real-time updates** - Watch your age tick up every second  
🎰 **Flip animations** - Each digit flips with a random duration for maximum hypnosis  
📱 **Responsive design** - Works on your phone when you need an existential crisis on the go  
🌗 **Light and dark** - Follows your system setting, so your existential crisis matches your wallpaper  
🎯 **Precise calculations** - Because knowing you're exactly 25.7834291 years old is clearly essential information

## Why does this exist?

Sometimes you just need to watch numbers flip and contemplate the passage of time. It's like a zen garden, but with more math and fewer rocks.

## Local Development

It's plain HTML, CSS and JavaScript, styled with [klods-css](https://www.druewilding.com/klods/). No build step, no framework, no regrets.

1. Clone this repo
2. Run `npm install`
3. Run `npm run dev` and open [localhost:7279](http://localhost:7279)
4. Enter your date of birth
5. Marvel at the beautiful, ever-changing numbers
6. Question your life choices (optional)

Before opening a pull request, run `npm run lint:check` and `npm run format:check`.

## Releasing

Merging to `main` doesn't put anything live. When you're ready to release:

1. Run **Release please** by hand (Actions → Release please → Run workflow). It opens a pull request with the next version and changelog.
2. Merge that pull request. That makes the release, and the release deploys itself to GitHub Pages.

To deploy an older release again, run **Deploy please** by hand and name the version, e.g. `v1.2.9`.

The release, deploy and update workflows call shared ones in [druewilding/workflows](https://github.com/druewilding/workflows), so update actions there.

## Contributing

Found a bug? Want to add more decimal places? Think we need to display age in minutes, seconds, or milliseconds? Feel free to open an issue or PR!

Just remember: this is serious business. The accuracy of flip-clock age calculations is not to be taken lightly.

---

_Made with ❤️ and an unhealthy obsession with decimal precision_
