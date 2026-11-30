# Spell Caster

**A fantasy typing game where your keyboard is your spellbook.**

Spell Caster is a fantasy typing game where you defend a wizard's tower by typing the words above incoming monsters to blast them with magic. Fire, ice, and lightning monsters trigger special effects when they fall, falling dragon fruit restores your mana and health, and a dragon boss arrives from wave 5.

![Spell Caster gameplay: a lightning monster, bats, and a falling dragon fruit](gameplay-1.png)

![Spell Caster gameplay: wave 2 with an ice monster and dragon fruit](gameplay-2.png)

---

## Table of contents

- [Where the idea came from](#where-the-idea-came-from)
- [The story](#the-story)
- [How to play](#how-to-play)
- [Controls](#controls)
- [Game mechanics](#game-mechanics)
  - [Typing and targeting](#typing-and-targeting)
  - [Monsters](#monsters)
  - [Elemental powers](#elemental-powers)
  - [Mana](#mana)
  - [Dragon fruit](#dragon-fruit)
  - [Combos and Mega Blast](#combos-and-mega-blast)
  - [Dragon bosses](#dragon-bosses)
  - [Waves and scoring](#waves-and-scoring)
- [Tips and strategy](#tips-and-strategy)
- [Run it yourself](#run-it-yourself)
- [Project structure](#project-structure)
- [How it was built](#how-it-was-built)
- [Ideas for the future](#ideas-for-the-future)
- [Credits](#credits)

---

## Where the idea came from

> The crop this week isss… :terradragonfruit: DRAGON FRUIT! :terradragonfruit:
>
> To fit with it, the theme of the week is FANTASY! Feel free to go crazy with castles, dragons, magic, anything :0

That message set two rules for this project: **dragon fruit** had to matter, and everything else had to be **fantasy**. So the game has a castle tower, a wizard, monsters, spells, and dragons, and the dragon fruit is the thing that keeps you alive: you type it as it falls to get your mana and health back.

---

## The story

A wizard stands alone on top of an old stone tower. Night after night, goblins, bats, skeletons, and slimes march in from the right side of the map, and the only thing between them and the tower is a staff that glows with every spell. The spells are not cast with gestures or potions. They are cast with **words**: type the word floating above a monster and a fireball leaves the staff and hits it.

Some monsters carry an element and are harder to ignore. Falling dragon fruit gives the wizard back some strength. And every five waves, a dragon arrives.

---

## How to play

1. Press **Begin** on the title screen (or press **Enter**).
2. Monsters walk toward your tower from the right. Each one has a word above it.
3. Type the first letter of a word to lock onto that monster, then finish the word to cast a spell and defeat it.
4. Do not let monsters reach the tower. Each one that does costs you a heart, and at zero hearts the tower falls.
5. Keep an eye on your **mana**. Every spell costs some, and falling dragon fruit refills it.
6. Survive as many waves as you can and beat your best score.

---

## Controls

| Input | What it does |
| --- | --- |
| **Letter keys** | Lock onto a monster by its first letter, then type the rest of its word |
| **Backspace** (or the on-screen ⌫ key) | Drop your current target so you can pick another one |
| **Esc** | Pause and resume |
| **Enter** | Start a new game from the title or game over screen |
| **pause** button | Pause and resume with the mouse |
| **SFX** button | Turn sound effects on or off |
| **Keys** button | Show or hide an on-screen keyboard (for phones and tablets) |

The game also pauses by itself if you switch to another browser tab.

---

## Game mechanics

### Typing and targeting

- You can only have **one target** at a time. The target gets a glowing ring, and the letters you have typed turn amber on its word plaque.
- A wrong letter is a **typo**: the plaque shakes and turns red, the screen flashes, and your combo is reset.
- If you want to switch to another monster in the middle of a word, press **Backspace** first.
- When monsters appear, the game avoids giving two words on screen the same first letter, so the first key you press almost always picks exactly one monster.

### Monsters

| Monster | Notes |
| --- | --- |
| **Goblin** | The standard walker. The fastest ground monster. |
| **Bat** | Flies above the ground, so look up as well as along the path. |
| **Skeleton** | Slower and tougher. Appears from wave 2. |
| **Slime** | The slowest monster. |
| **Warded** monsters | From wave 2, some skeletons and slimes are warded. They carry a longer word and cost more mana to defeat, but they walk a little slower. |

Monsters get faster every wave, and the words get longer as the waves go up.

### Elemental powers

Some monsters glow with an element. You can tell them apart by the colored ring around them, the icon on their word plaque, and the color of their border. When you defeat one, its power triggers:

| Element | Icon | What happens when it falls |
| --- | --- | --- |
| **Fire** | 🔥 | A blast of flames burns up the monsters around it |
| **Ice** | ❄️ | Every other monster on screen is frozen in place for a few seconds |
| **Lightning** | ⚡ | Bolts from the sky strike several other monsters at once |

Only one elemental monster appears at a time. Their words come from their own word lists (for example `flame` and `ember` for fire, `frost` and `chill` for ice, `storm` and `shock` for lightning), so you learn to recognize a power from the word before you even see the icon.

### Mana

- Your mana bar holds up to **100**.
- A normal spell costs **9** mana, a warded monster costs **12**, and each word of a boss scroll costs **10**.
- If you do not have enough mana for a spell, the mana bar pulses and the word will not lock on, so you cannot cast until dragon fruit gives you mana back.
- A caught dragon fruit gives back **38** mana.

### Dragon fruit

This is the crop of the week, so it gets its own mechanic.

- Every so often a dragon fruit falls from the sky with a word on it, like `pitaya`, `nectar`, or `dragon`.
- Type the word before it hits the ground. It is a normal target, so use **Backspace** first if you are in the middle of another word. When your mana is low, a fruit whose first letter matches is picked before a monster, so a refill is never out of reach.
- Catching it restores **mana** and **hearts**.
- If it reaches the ground, it disappears. There is no penalty, but you miss the refill.
- The game also makes a fruit appear sooner when a boss arrives, because you will need it.

### Combos and Mega Blast

- Every spell you cast without a mistake adds to your **combo**. The five pips next to the combo counter in the top bar show how close you are to a Mega Blast.
- After **five clean casts in a row**, a **Mega Blast** is ready. Your next spell chains across your target and up to three more monsters at once, with a big bolt, a shockwave, and a screen shake.
- A **typo** or a **hit on your tower** resets your combo and your Mega Blast charge, so accuracy matters as much as speed.

### Dragon bosses

- From **wave 5**, and then every fifth wave, a dragon boss flies in on the right.
- A boss is not a single word. It has a **scroll** with a phrase, and you defeat it one word at a time. Each word you finish damages the dragon.
- While you type, the dragon charges its **fire breath**. If the breath meter fills, it burns your tower.
- A Mega Blast staggers the dragon and sets its breath back.
- The bosses cycle through four dragons, each with its own element and phrase:

| Boss | Element | Scroll |
| --- | --- | --- |
| Pyrox the Crimson Wyrm | Fire | *burn the crimson dragon down* |
| Borealis the Frost Drake | Ice | *shatter the frozen ice wing* |
| Fulgurax the Storm Sovereign | Lightning | *strike down the storm beast* |
| Infernus the Elder Wyrm | Fire | *banish the elder dragon now* |

From wave 10 on, a boss scroll gets an extra word at the end: **victory**.

You can try a boss any time with the **Preview Wave 5 Boss** button on the title screen.

### Waves and scoring

- Defeating monsters moves you through the waves. Each new wave starts with a banner.
- Longer words and special kills score more, and Mega Blasts give bonus points.
- Your **best score** is saved in your browser, so it is still there the next time you open the game.
- The game over screen shows your final score, the wave you reached, your best score, how many words you cast, and your typing accuracy.

---

## Tips and strategy

- **Prioritize the closest monster**, not the easiest word. A short word on a distant monster can wait.
- **Pop elemental monsters at the right moment.** Fire is best when monsters are bunched together, and ice is a lifesaver when the screen is crowded.
- **Do not hoard mana.** It is better to spend it and let a fruit refill it than to skip casts.
- **Watch the sky.** A falling dragon fruit is free mana and health.
- **Protect your combo.** A Mega Blast at the right time can clear a whole group, and a single typo throws the charge away.
- **Save a Mega Blast for a boss.** It staggers the dragon and delays its fire breath.
- **Use Backspace without fear.** Dropping a target costs nothing, and it is better than finishing a word you no longer need.

---

## Run it yourself

There is no install and no build step.

1. Download or clone the project:
   ```bash
   git clone https://github.com/<your-username>/spell-caster.git
   ```
2. Open `index.html` in any modern browser (Chrome, Edge, Firefox, or Safari).

The game uses plain script files, so it works straight from a double-click, with no local server needed. You do need an internet connection for the title font, which is loaded from Google Fonts. If it is missing, the game falls back to a normal serif font.

### Playing on a phone or tablet

Tap the **Keys** button to show the on-screen keyboard. The game is playable on a phone, but it is designed for a physical keyboard.

### Put it online with GitHub Pages

1. Open your repository on GitHub and go to **Settings, then Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Pick the **main** branch and the **/ (root)** folder, then save.
4. After a minute or two, the game is live at `https://<your-username>.github.io/spell-caster/`.

---

## Project structure

```
spell-caster/
├── index.html        The page: top bar, canvas, and the start, pause, and game over screens
├── style.css         All the styling: parchment top bar, overlays, buttons, on-screen keyboard
├── README.md         This file
├── gameplay-1.png    Gameplay screenshot (wave 1)
├── gameplay-2.png    Gameplay screenshot (wave 2)
└── js/
    ├── config.js     Canvas setup, game constants (mana costs, Mega Blast step), and shared variables
    ├── words.js      The word banks: normal, hard (warded), element, fruit, and boss phrases
    ├── sound.js      Sound effects, all generated in code
    ├── fruit.js      Dragon fruit: spawning, falling, and catching
    ├── ui.js         Top bar syncing, banners, word plaques, popups, and rings
    ├── scenery.js    The night sky, moon, hills, tower, and wizard
    ├── boss.js       Dragon bosses: spawning, scroll, fire breath, and damage
    ├── game.js       The core: monsters, typing, spells, powers, combos, and the update loop
    ├── draw.js       Drawing the monsters and the scene each frame
    └── main.js       The game loop, pause, start and end of a game, and the on-screen keyboard
```

The scripts are loaded in a fixed order from `index.html`. `config.js` comes first, because the other files use its constants, and `main.js` comes last, because it starts the game.

---

## How it was built

Spell Caster was built in small steps, and the game was playable after each one.

1. **A basic typing game:** monsters walk toward a tower, you type their words, and a fireball hits them.
2. **Polish for playing:** a pause button, a ring around your current target, and the targeted monster drawn on top of the others.
3. **Elemental powers:** fire, ice, and lightning monsters that do something when they fall.
4. **Dragon fruit:** a falling fruit with a word on it, which ties the game to the crop of the week.
5. **Splitting the code:** one large file became several small ones, so new features could get their own file.
6. **A new look:** a parchment top bar, word plaques with element icons, a stone tower, and a wizard with a glowing staff.
7. **More variety:** four kinds of monsters, warded monsters, sound effects, a mana bar, combos, and the Mega Blast.
8. **Dragon bosses:** a multi-word scroll and fire breath every five waves.
9. **Word banks and phones:** the words moved into their own file, the fruit became dragon fruit, and an on-screen keyboard made it playable on a phone.

### Technical notes

- The game is drawn on a single HTML `<canvas>` (900 by 500) and runs on `requestAnimationFrame`.
- The top bar is regular HTML and CSS, and it is updated from the game state every frame.
- Everything runs in the browser. There is no server, no framework, and no library.
- The best score uses `localStorage`, and it fails safely if the browser blocks storage.
- The scripts use plain global variables instead of modules, so the game also works when `index.html` is opened directly from a folder.

---

## Ideas for the future

- Water and earth powers, to go with fire, ice, and lightning
- A spell book screen that lists every power you have used
- More bosses, and bosses with their own attacks
- A start-of-game difficulty choice
- Touch-friendly controls designed for phones, not just an on-screen keyboard

---

## Credits

- **Idea and theme:** the Terra fantasy week, with dragon fruit as the crop of the week (see [Where the idea came from](#where-the-idea-came-from)).
- **Made for:** [Terra](https://terra.hackclub.com) by Hack Club.
- **Font:** [MedievalSharp](https://fonts.google.com/specimen/MedievalSharp) from Google Fonts.
- **Icons:** standard emoji for the element icons.
- **Code:** plain HTML, CSS, and JavaScript.
