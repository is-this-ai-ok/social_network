# Deleted Wiki: Clean Up the Lost Files

Steam 5204830 · $3.99 full price · This Fiver Just Dropped · released Sep 30, 2026 · by Clique Games

## Script

[HOOK — on the intro]
"You've got $5 a month for games. And this fiver just dropped."

[GAME — trailer: "500+ ITEMS TRASHED", the wiki's Trash page, EARN POINTS, UPGRADE / WORK-FLOW, rows filling up; Steam's "All Reviews: Very Positive (199)" row pops in on "Very Positive", the LENGTH row on "five hours"]
"It's called Deleted Wiki. Very Positive on Steam, with not one negative review. A vandal deleted every item from a 2007 fan wiki, and you're the new moderator. Drag each item out of the trash into its folder, then its sub-folder, then its exact row. Sorting earns points, and points buy scripts that do the sorting for you. Most finish it in about five hours, and some say the story made them cry."

[ACTION — on-screen text overlays each step]
"So go to Steam. Search 'Deleted Wiki.' Wishlist it, cart it, and for $3.99 buy it."

About 105 words. At the pace of your last recording (88 words in 25.5s) that's roughly 30s.

The GAME beat is built so the mechanic is unmistakable: who you are (the new moderator), what you do with your hands (drag item → folder → sub-folder → row), and what the progression is (points buy scripts that automate the sorting). That's the whole loop.

## Where the lines come from

- **Very Positive, not one negative review.** Steam's "All Reviews" row (Steam purchases only), checked 2026-10-15: 199 positive, 0 negative. `data/reviews/5204830.json` has 92 (91 up, 1 down) because it also counts key activations; the one negative there isn't a Steam purchase. Re-check right before recording: if a negative lands, change the line to "with 199 reviews" or similar.
- **A vandal deleted every item from a 2007 fan wiki, you're the new moderator.** The store page: *"A vandal deleted all 10,324 items from a 2007 fan wiki, and you're the new Moderator."* The wiki is for a fictional 2004 MMO, *Plains of Embercraft: Online*.
- **Trash → folder → sub-folder → exact row.** The store page, step by step: drag items out of the Trash onto the seven Category folders (Weapons, Armor, Consumables, Materials, Skills & Status, Interface, Curios); on each Category page, drag the unsorted pile into the right Sub-Category ("Swords onto Swords, Debuffs onto Debuffs"); then open a Sub-Category and drop each item onto its exact row.
- **Points buy scripts that sort for you.** The store page: every item sorted earns Sorting Points, a filled row earns a Completion Point, and you spend them on 12 userscripts written by the wiki's admin, Wren, *"to multiselect whole stacks, pull scattered copies together, and eventually hand the heavy lifting to SortBot and AutoRestore."* A reviewer: *"It doesnt take too long until you pretty much entirely stop manually sorting items."*
- **About five hours.** Median reviewer playtime is 6.0h (mean 7.5h). Reviewers who finished: *"4 hours front to back,"* *"kept me engaged for 4 hours straight,"* *"a four hour experience with at most two additional hours"* for the hard-mode achievement. Lots of *"played it in one sitting"* / *"beat it in one sleepless night."*
- **Some say the story made them cry.** *"your sortslop game made me cry. go to hell."* · *"the final edits you make genuinely made me tear up"* · *"Why did i tear up at a game about putting sprites into folders?"* · *"surprisingly replayable story made me wanna cry."* The story comes in through forum posts and talk-page messages as you sort, and many reviewers say they didn't expect one at all.

Other lines you could swap in:
- **The genre angle.** It's a "tidy up" sorting game, the genre *Tidy Up The Library* kicked off. *"i absolutely loathe the 'organizing' genre, but this game is an exception."* · *"genuinely a rob for this price."*
- **Old internet nostalgia.** *"Reminds me of old internet communities and forums."* The whole game is a 2007-era browser and wiki; one reviewer compares it to Hypnospace Outlaw.
- **No AI slop.** *"Fun, no AI slop. developer cares."* · *"a fantastic departure from the AI crap that this genre seems to be infested with."*
- **10,324 items.** The exact count from the store page, if you want a number in the pitch. (The trailer says "500+ items": that's distinct item types, each with several copies.)
- **Leroy Jenkins.** The forum posts include MMO in-jokes; reviewers mention a Leroy Jenkins reference and "KEEEETTTLEEEBUUURRRN".

## Notes

- **Name to search.** "Deleted Wiki" (12 characters typed in the outro). The full Steam title is "Deleted Wiki: Clean Up the Lost Files"; searching the short name finds it.
- **Criticism I left out**, since the pitch is the high points:
  - It's short: 4–6 hours, and a couple of reviewers wanted more upgrades or more item articles to read.
  - The white main page is bright ("blinding"); dark mode only unlocks after finishing, though one reviewer found a theme switch earlier.
  - Drag-heavy, *"definitely isn't the nicest on the wrist"*; no controller support yet on Steam Deck.
  - One reviewer found the story too sparse until the end.
- **Clip.** The trailer is 55s: a deletion intro (right-click → Delete ~6–11s, the hooded vandal ~12–13s), "500+ ITEMS" ~15–16s, "TRASHED" ~17–18s, "PUT THEM ALL BACK" over the wiki's Trash page ~20–21s, "EARN POINTS" ~22–23s, "UPGRADE YOUR WORK-FLOW" ~24–26s, rows filling ~27–35s, black ~36s, logo from ~52s. `clipStart` is 7.4s and the clip runs 21.25s (7.4–28.65s). "A vandal deleted every item" plays over 500+ ITEMS / TRASHED, "Drag each item out of the trash" lands on PUT THEM ALL BACK, "points buy scripts" over UPGRADE / WORK-FLOW, and the rows fill on "most finish in about five hours". The trailer shows points before rows, the script says rows then points, so the folder/sub-folder/row words run over the EARN POINTS and UPGRADE cards.
- **Voiceover.** Recorded as `voiceover.wav`. Trimmed speech was 34.42s, so `prep_voice.py --length 29.5` sped it up 1.167x (pitch kept), close to Vessels (1.18x). Word times come from whisper-cli (small.en) on slices of the sped-up file. You said "Most finish in about five hours" (no "it"); the caption matches what you said.
- **Ledger.** 5204830 had no earlier row in `data/ledger.csv`, so it has never been featured; `new_video.py` added it as sourced 2026-10-15.
