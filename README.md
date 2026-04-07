# The Everything CLI

A single terminal prompt to operate your entire life.

```text
  ✵             ██████   ███    ███  ███    ██  ██████           ✵    
  ✵ ✵          ██    ██  ████  ████  ████   ██    ██           ✵ ✵    
  ✵ ✵ ✵        ██    ██  ██ ████ ██  ██ ██  ██    ██         ✵ ✵ ✵    
  ✵ ✵          ██    ██  ██  ██  ██  ██  ██ ██    ██           ✵ ✵    
  ✵             ██████   ██      ██  ██   ████  ██████           ✵    

                          THE EVERYTHING CLI
```

## What is this?

Most of your day is scattered across a dozen apps — tasks in one place, notes in another, calendars somewhere else, finances in a spreadsheet you forgot about. **OMNI** brings all of that into the one place you're already staring at: your terminal.

No context switching. No browser tabs. No notifications pulling you away. Just you and a blinking cursor, getting things done.

## Getting Started

```bash
# Clone the repo
git clone https://github.com/dvelkow/The_Everything_Cli.git
cd The_Everything_Cli

# Install dependencies
npm install

# Link the CLI globally
npm link

# Launch it
omni
```

That's it. Type `omni` from anywhere and you're in.

## Built-in Commands

| Command    | What it does                          |
|------------|---------------------------------------|
| `/help`    | Show available commands                |
| `/about`   | Learn what OMNI is                    |
| `/version` | Print current version                 |
| `/clear`   | Clear the screen                      |
| `/gamba`   | Slot machine — 3x5 grid, 6 symbols, sound effects |
| `/exit`    | Quit                                  |

## /gamba — Slot Machine

A full slot machine mini-game built into the CLI. Type `/gamba` and start spinning.

- **3 rows x 5 reels** with animated spins and randomized reel-lock order
- **6 symbols**: 💎 🍒 🍇 🍊 🍋 🍉 — each with different rarity and payouts
- **Middle row is the pay line** — match symbols from left or scatter (3+ anywhere)
- **Win animation** that counts up your credits with an ease-out curve
- **Sound effects** on macOS (spin, reel lock, win, big win, bust)
- **100% RTP / 0% house edge** — payouts mathematically balanced via full enumeration of all 7,776 outcomes
- Start with 1000 credits, enter your bet, type `x` to exit back to OMNI

```
    +================================================+
    |          *  O M N I    S L O T S  *          |
    +================================================+

    ------------------------------------------------
    [ 🍇  ] [ 🍋  ] [ 🍊  ] [ 🍊  ] [ 🍋  ]
    [ 🍇  ] [ 🍋  ] [ 🍉  ] [ 🍉  ] [ 🍇  ]  <
    [ 🍒  ] [ 🍋  ] [ 🍒  ] [ 🍇  ] [ 🍊  ]
    ------------------------------------------------
```

## What's Coming

This is the foundation. The building blocks are in place — the shell, the prompt, the command router. What gets built on top is where it gets interesting:

- **Tasks & todos** — manage your day without leaving the terminal
- **Quick notes** — capture thoughts instantly
- **Habit tracking** — streaks and accountability, CLI-style
- **Finance snapshots** — know where your money went
- **Calendar glances** — see what's next without opening anything
- **Pomodoro timer** — focus sessions built right in

## Philosophy

If you live in the terminal, your tools should too. OMNI isn't trying to replace every app on your phone — it's trying to give you a fast, distraction-free way to handle the things that matter, right where you already are.

## License

MIT
