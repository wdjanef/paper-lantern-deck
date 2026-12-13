# 🏮 Paper Lantern — Deck of the Dead

[![make.fun](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/wdjanef/paper-lantern-deck/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/wdjanef/paper-lantern-deck/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)

A roguelike deckbuilder up a haunted paper tower. Every card is a talisman,
every enemy a restless spirit — paper dolls, a hanged bride, a headless monk,
an opera ghost — and at the top, the Lantern Keeper waits to snuff your light.

![Combat](screenshots/1-combat.jpg)
![Map](screenshots/2-map.jpg)

## How to play

Open `game/index.html` in a desktop browser — static files, no network, no build.

- **Six climbers**: the Lantern Bearer (balanced, Flare starts at 40%), the
  Ash Widow (poison/exhaust starter deck, her Poison applies +2), the
  Paper Crane Monk (Retain/Scry starter deck, draws 6 on turn 1), the
  Gravedigger (block/thorns starter deck, begins each fight with +8 Block
  and 2 Thorns), the Blind Qinist (Weak/Vulnerable starter deck — her
  Opening Note leaves every spirit 1 Weak and 1 Vulnerable before the
  first talisman), and the Effigy Maker (servant/dart starter deck — her
  Paper Household begins every fight with a Paper Crane servant already
  folded and acting each turn) — each with its own portrait, robe and
  starter talismans.
- **Starting-deck variants**: pack the talisman case four ways for any
  climber — 🂠 Classic Case (the hero's own deck), ⚔️ Onslaught (trade
  2 Paper Wards for Falling Beam + Twin Candles), 🛡️ Bastion (trade
  2 Strikes for Bamboo Brace + Mirror Ward), or 🍃 Swift Hands (trade a
  Strike and a Ward for Ancestor's Whisper + Lamp Oil). Same deck size,
  same seed, different opening plan; the title screen lists the exact
  ten talismans before you climb, and the choice is remembered.
- **Hero Resonance**: drafts and shop stock bend toward your climber —
  Flame (combo/burn) for the Bearer, Ash (poison/kindling) for the Widow,
  Crane (Retain/Scry) for the Monk, Grave (block/thorns) for the
  Gravedigger, String (Weak/Vulnerable/multi-hit) for the Blind Qinist,
  Household (servants/darts/mirrors) for the Effigy Maker.
  Every 3+ card draft guarantees at
  least one resonant talisman, marked with a glowing Resonance seal.
- **Lantern Oaths**: before each climb choose Ember (balanced, extra elixir),
  Ashen (68 HP and tougher spirits for richer, rarer rewards), or Blood Moon
  (82 HP, a Doubt curse and an upgraded rare talisman, weakened healing).
  Harder oaths multiply the final score; the best score is stored locally.
  Five **Ascension** levels stack spirit HP/damage and dim healing for
  repeat climbers, each raising the score multiplier.
- **Challenge modifiers**: build your own curse on the title screen —
  five stackable hardships, each worth **+15% final score**: 🕯️ Thin
  Paper (-15 Max HP), 🔥 Glass Lantern (you start every combat +2
  Strength, every spirit +1), 🪙 Empty Purse (begin with 0 gold, gold
  rewards +50%), 👻 Haunted Deck (a Doubt and a Wound in your starter
  deck), 🎲 Sealed Fate (no Fate Dice, no Second Deal). Sworn modifiers
  ride in the top bar, the settlement screen and the Chronicle.
- **Ancestor Blessings**: at the tower door, draft 1 of 3 run-long boons
  from a pool of six — Dawn Thread (+6 on your first attack each combat),
  Paper Skin (+12 Max HP), Greedy Flame (+90 gold, shops -10%), Second
  Breath (revive once at 35% HP with a full Flare), Scholar's Crane
  (+1 card on turn 1, upgrade a card), or Thornheart (3 Thorns every turn).
- **Soul Pacts**: Unknown rooms sometimes unroll a contract instead of an
  event — draft 1 of 3 permanent powers, each with a permanent price
  (Bloodflame: +2 Strength every combat, -8 Max HP; Shadow: draw +1 every
  turn, a Doubt and a Wound join your deck; Gilded: +120 gold and shops
  -25%, healing at 60%; Iron: +12 Block every combat, spirits +1 Strength;
  Lantern: Flare charges 60% faster, a Doubt joins your deck). Up to two
  pacts may be signed per climb — or refuse and keep your soul.
- **Story arcs**: three three-chapter tales — the Paper Crane Girl, the
  Drowned Bell, the Other Climber — threaded through the Unknown rooms.
  A begun tale always continues higher up, and your early choices rewrite
  its later chapters: kindness is repaid with relics, cruelty is collected
  with interest. Progress rides in your save.
- **Tower Deeds**: twelve achievements kept across climbs — first
  banishing, a 40+ single hit, 300 gold held, six relics, a 25-card or
  8-card deck, two signed pacts, defeating the Keeper, reaching Act 2.
  Unlocks ring the banner; the settlement screen shows your deed row.
- **Chronicle of Climbs**: the tower remembers the last eight finished
  climbs (hero, oath, ascension, act/floor reached, kills, deck size,
  score, date, seed) on the title screen, best score crowned — chase
  your own ghost, or replay any tower exactly with `?seed=N`.
- **Last Battle Replay**: every real fight is filmed frame by frame —
  the opening, each talisman played, each new turn, the ending — as
  honest snapshots of HP, Block, Energy, hand size and enemy intents.
  The title screen's 🎞️ button plays the last battle back with
  Prev/Next, autoplay and a scrub bar, so a lost fight can be
  rewatched to the fatal turn. Undo rewinds the film with the table;
  frozen trials and the gauntlet are never filmed.
- **Build Card**: every finished climb — dawn or dark — ends with a
  portrait of the build: school mix as bars (awakened schools ticked),
  talisman types, average cost, upgraded/foil/enchanted counts, relics,
  blessing, pacts and your ace talisman (the one that banished the most
  spirits). **Copy Build Card** puts a plain-text summary with the seed
  on your clipboard, ready to share the exact tower.
- **Ancestral Echo**: a finished climb leaves its three finest
  talismans at the tower door — ranked by rarity, upgrade, foil,
  enchantment and mastery kills. The next climb may carry one in,
  exactly as it was left, before the blessing draft; refusing lets
  the echo fade. Daily and `?seed=` replay climbs skip the echo so
  their towers stay exactly as dealt.
- **Tower Spirit**: every finished climb pays 🕯️ Spirit Wicks — floors
  reached, spirits banished, acts cleared, dawn seen (deeper acts pay
  only the difference, never the same floors twice). The Tower Spirit
  on the title screen trades wicks for six permanent talents, three
  ranks each (10/25/50 wicks): +5 Max HP, +40 starting gold, +15%
  ultimate charge, +3 Block each combat, heal 2 after victories, +10%
  score — refundable in full, any time. Talents sleep on Daily and
  `?seed=` replay climbs so those towers stay exactly as dealt.
- **Lantern Skins**: the flame you carry is yours to colour. Five
  skins — Ember, Jade, Violet, Frost, Gilded — unlock at the Tower
  Codex collection milestones (0/25/50/75/100%) and repaint every
  lantern in the tower from one palette: backdrop lantern strings,
  your hero's pole lantern, drifting embers, lit pagoda windows and
  the ultimate button's fill. Choose at the Tower Spirit; purely
  cosmetic, no numbers move, and the choice persists on this device.
- **Fallen Echo room**: once per act, an Unknown room may hold the
  climber your last finished run left behind — hero, act, floor, kills
  and score read from the Chronicle, wearing a cracked blue lantern
  and a red thread tied to you. Duel it for a relic draft, 45–65 gold
  and Lantern Oil (the higher that climb reached, the more HP and
  Strength the tower kept, capped so a legendary Chronicle is a hard
  duel, never an unfair one); hear its last lesson for 14 healing,
  +1 Lantern Oil and +2 Soul Shards; or leave it in the dark. It
  cannot flee, the room is spent whichever door you take, and a
  brand-new tower keeps a nameless echo so the landing is never empty.
  On Daily and `?seed=` replay climbs the echo is dealt from the seed
  instead of local history, so those towers stay exact for everyone.
- **Puzzle Trials**: six frozen endgames on the title screen — First
  Light, Two Candles, Hold the Door, Poison & Pyre, The Toll, and the
  Keeper's Last Wick. Hand, draw order, spirits, intents and seed are
  dealt exactly the same every attempt, so each trial is a problem to
  solve inside its turn limit, not a dice roll to survive. Earn up to
  three stars per trial (banish them, beat par, walk away untouched),
  kept on this device; trials never touch a climb in progress — no
  save written, no chronicle entry, no deeds, and no spirit flees.
- **Three Bells Gauntlet**: the tower's three tolling doors in one
  sitting — 🔔 Gate Warden, ✂️ Paper Twin elite (an Opera Ghost screened
  behind her), 🌑 Lantern Keeper — fought with one 18-talisman deck, one
  90-HP health bar, three elixirs and two Lantern Oil. Between bells the
  lantern mends 30% of max HP and offers a talisman draft, so the deck
  you draft is the deck that faces the Keeper. Same seed for every
  climber of the same hero and starting-deck variant, so the kept record
  (fewest turns, HP left, S–C grade) is a fair race; like the trials it
  never touches a climb in progress.
- **Tower Weather**: each five-floor band has its own sky and rules —
  🌧️ Rain Veil (floors 1–5: spirits enter with 2 Burn, your Poison ticks
  +1), 🔔 Bell Toll (6–10: draw +1 on turn one, spirits enter with 6
  Block), 🌕 Blood Moon (11–15: you and every spirit +1 Strength,
  victory gold +50%). The current weather rides in the top bar.
- **Tower Decrees**: when the sky turns — the first room of floors 6–10
  and again of floors 11–15 — the tower posts a decree board on the
  landing: choose 1 of 3 laws for the rest of the climb, each a real
  power with a real price (🔔 +1 Strength but spirits enter with +8
  Block, 🪙 victory gold +25% but shop prices +15%, 🌿 healing +30% for
  −6 Max HP, 🛡️ +10 Block a fight while spirits gain +1 Strength, ☠️
  spirits enter Poisoned and Burning while you start Weak, 🏮 your
  ultimate charges 40% faster for a Doubt in the deck). Laws stack
  across bands, never repeat, ride in the top bar and build card, and
  their multipliers live inside the same helpers that quote gold and
  healing — a quoted number is the paid number. A deeper act posts
  fresh boards.
- **Hero's Errand**: every climber carries a private errand written in
  the verb their deck already speaks — 🏮 the Bearer deals 450 then
  1,100 damage, 🕷️ the Widow pours 110 then 260 Poison, 🕊️ the Monk
  draws 85 then 190 talismans, 🪦 the Gravedigger turns aside 170 then
  420 damage with Block, 🎵 the Blind Qinist plays 45 then 110 Weak and
  Vulnerable stacks, 🎎 the Effigy Maker's servants act 18 then 42 times. Progress rides in the top bar (hover for the
  reward), each stage pays the moment it closes — even mid-combat —
  heal, gold, Lantern Oil and ultimate charge first, then +10 Max HP
  and Soul Shards. The errand is recorded on the build card; the
  frozen trials and gauntlet never advance it.
- **Rival Climber**: another lantern is racing the same stairs — Vex
  the Fox-Lantern, Mother Owl, Sister Serpent or Baron Bat, dealt from
  the run seed so Daily and seeded towers race the same rival. Every
  room you enter, the rival moves too (22% rest, 60% one floor, 18%
  sprint — a pure function of seed, act and step). Floors 5, 10 and
  the Keeper's door are race gates: arrive first for +40 gold and +1
  Lantern Oil, or watch the rival claim the gate (taunt included) and
  take ultimate +30% as the underdog. The rival's floor rides in the
  top bar and is marked on the map; banishing the Keeper while the
  rival is still below the top pays +300 score. A deeper act deals a
  fresh race; the frozen trials and gauntlet never race.
- **Speedrun clock & splits**: every climb is timed from the moment
  Begin is pressed. The ⏱️ clock rides in the top bar beside the floor,
  pauses while the tab is hidden, and splits at floors 5, 10 and 15 of
  each act — the same gates the Rival races for. Each split is read
  against the best this device has ever recorded for that act and
  floor (ahead, behind, or a new record, banner included), and the
  final time with its splits rides the settlement screen, the Build
  Card, the share text and the Chronicle. The clock stops when the
  Keeper falls or the light goes out, resumes in a deeper act, and
  survives Save & Continue; the frozen trials and gauntlet are untimed.
- **Talisman Rental**: the Paper Shop lends as well as sells — rent
  any shelf talisman for **40% of its buy price** and it rides in
  your deck for the next **4 rooms entered** (badge counts down;
  entering a fifth hands it back before that room; at most **2
  leases** out, and every lease ends at an act break). Any Paper
  Shop sells the rest of the paper for **75% of the buy price**, so
  rent-then-buyout is 115% of buying outright — commitment still
  wins, but the elite two rooms ahead can be answered tonight. A
  rented talisman cannot be purged, sold to the Peddler or cased in
  the sideboard, and never inks the collection or waits as an
  Ancestral Echo. Haggling reprices rent with the shelf; Paper
  Credit can finance a lease or a buyout like any other purchase.
- **Paper Credit**: the shopkeeper with no reflection also keeps a
  ledger. Arm 📜 credit in a shop and buy what you cannot afford — you
  pay the gold you have, the shortfall is written up at +20% (ledger
  cap 250 debt; restocking stays cash-only). The debt breathes: +5%
  interest for every room you enter, half of all spoils gold is seized
  as repayment before it reaches your purse, and six rooms unpaid
  summons the 🧾 **Debt Collector** — abacus, unpaid bill and all —
  into your next battle or elite fight, stronger the bigger the
  ledger. It cannot flee; banish or bottle it and 40% of the debt is
  struck out with a fresh grace period. Repay in full at any shop;
  the top bar, scout panel and build card all name what you owe. The
  frozen trials and gauntlet never borrow.
- **Feng Shui Terrain**: every combat room was arranged by someone — one
  of five terrains is rolled per fight (seeded, shown in the top bar and
  the battle log): 🪔 Incense Hall (Powers also grant +4 Block and Flare
  +10), 🪞 Mirror Lake (your first Attack each turn +4 damage, preview
  counts it), 🧧 Paper-Money Rain (banishing with an Attack shakes loose
  +8 gold), 🦴 Bone-Bell Array (spirit Poise starts 25% lower), 🌬️
  Yin-Wind Corridor (spirits enter Weak 1, you gain +2 Thorns a turn).
  Read the room before you commit your first card.
- **Save & Continue**: the climb auto-saves to localStorage every time you
  return to the map — close the tab mid-run and the title screen offers
  **Continue** with your floor, hero, oath, HP and deck intact. Death,
  victory or a fresh climb clears the save.
- **Daily Challenge & seeds**: every climb is seeded — the map, drafts,
  shops and enemy rolls all replay exactly from the seed shown in the top
  bar and on the settlement screen. Toggle **Daily Challenge** on the
  title screen to fix the seed to today's date: every climber today faces
  the same tower. Share any climb with a `?seed=N` link, and Save &
  Continue resumes the exact random sequence mid-run. The **Daily
  Ledger** remembers each dated tower on this device — attempts, best
  score, deepest floor and the climber who set it, fourteen days deep.
  The Daily button reads today's best back at you, the settlement
  names the attempt and whether it crowned the day, and the Chronicle
  lists the last seven dated towers under the names it kept. A deeper
  act can raise the day's best but never inflates the attempt count.
- **Weekly Challenge**: one exact tower for the whole ISO week, dealt
  under a rotating law — 🔥 Emberwind, ☠️ Venom Rain, 🛡️ Paper Bastion,
  🕊️ Crane Migration, 🌹 Thorn Festival or 🏮 Lantern Festival. The law
  wakes at every combat door as a real power with a real price (+1
  Strength and burning spirits, but you start Weak; +12 Block, but the
  spirits hit harder…), the score pays **+25%** for climbing under it,
  and talents and echo sleep so the week is the same on every device.
  Daily, Weekly and an armed Challenge Code never stack — arming one
  stands the others down. The **Weekly Ledger** keeps eight weeks of
  attempts and bests in the Chronicle, the Weekly button reads this
  week's law and best back at you, and the settlement, Build Card and
  share text all name the law you climbed under. A forged save cannot
  invent a kinder law: the twist must be the one the week key deals.
- **Challenge Code**: one checksummed line for the whole climb —
  `PL1-QINIST-BLOOD-A5-SWIFT-M31-S…-…` carries hero, oath, ascension,
  deck variant, challenge modifiers and seed. **Roll** a code for the
  setup on the title screen, **Copy** it to a rival, or paste theirs and
  **Apply**: every choice is sworn at once and Begin climbs the exact
  tower (Tower Spirit talents and the Ancestral Echo sleep, as on Daily
  and seeded replays). A mistyped code fails its checksum and changes
  nothing. Every finished climb prints its code on the Build Card, in
  the share text and in the Chronicle, and a `?code=PL1-…` link lands
  on the title with the setup already armed.
- **Generative score**: the tower is scored live in code — 🎵 *Paper Rain*
  on the title, *Tower Stairs* on the map, *Talisman Drums* in combat and
  *Keeper's Bell* for bosses and wardens. A lookahead sequencer lays
  pentatonic guzheng plucks, low drums and temple bells on the audio clock,
  following the same mood signal as the backdrop; the top-bar chip names
  the current track and silences the music with a click.
- **Settings & accessibility**: the ⚙️ button in the top bar opens Lantern
  Settings — real master **volume**, the **generative score** on/off,
  **Reduce motion** (calms screen shake,
  particles, slashes and pulsing effects), **Larger text** for talismans,
  panels, intents and the combat log, **Confirm End Turn**, which asks
  once more before ending a turn with playable talismans and Energy left,
  and **▲●◆■ Shape coding**: no school is read by colour alone — ▲ Ember
  (striped paper), ● Venom (dotted), ◆ Spirit (diamond-woven) and ■ Ward
  (grid-woven) wear a fixed glyph on the talisman's type line and card
  art, and on every Bane, Adapted and synergy badge, so the whole school
  game stays readable in greyscale.
  Choices apply immediately, persist on this device, and can be reset.
  The 1280×800 stage **scales to any window** instead of cropping —
  phone landscape, small laptop or fullscreen (⛶ in Settings) — and
  drag-to-play, fly-cards and damage numbers divide by the same scale,
  so what you point at is what you hit at every size.
- **First-Climb Coach**: a brand-new climber's first battle carries a
  non-blocking lantern guide — five short lessons (read the intent, strike,
  guard the Incoming total, spend Energy then end the turn, charge the
  Flare) that advance as you actually do them. Next walks it manually,
  Skip dismisses it, and either way it is remembered on this device and
  never interrupts a returning climber.
- **Tower Codex & Collection**: from the title screen, browse and search
  every talisman, relic (25, incl. 6 boss relics) and spirit (14) in the
  tower — but the pages start blank. Every talisman that enters your
  deck, every relic you carry and every spirit you face is inked into a
  cross-climb collection; undiscovered entries sit as ？？？ silhouettes
  (search cannot leak their names), the title button and codex header
  track your percentage, and crossing 25/50/75/100% pays 10 Spirit
  Wicks each, once. Cards render with their real in-game numbers,
  spirits list their HP and move patterns.
- **Map**: 15 floors of branching rooms — battles, elites, rests, shops,
  a guaranteed 🎁 treasure room, a 🩸 Blood Altar on most climbs, strange
  events, and the boss. Pick your path.
- **Treasure Mimic**: the guaranteed 🎁 treasure box breathes four
  times in ten — rolled when the tower grows, on the seeded stream, so
  a shared seed hides its teeth in the same room. Open it with open
  eyes: a quiet box drafts 1 of 3 relics, a breathing one unfolds into
  the Treasure Mimic, an elite-weight spirit that snaps, gnaws and
  swallows your gold. Banish it for the relic draft, elite gold and
  Lantern Oil; leave the box sealed and walk away whole. The scout
  quotes the odds honestly — it just cannot tell which box.
- **Blood Altar**: one room, one sacrifice, every price carved on the
  stone — 🩸 16% of your max HP for a relic draft (refused if it would
  kill you), 🔥 burn a talisman you choose to heal 14 and gain Lantern
  Oil, or 🌑 feed it a curse from your deck for 60 gold and Flare +30.
  Walking away is always free. The scout quotes your blood price and
  curse count before you commit, and the compass prices the altar into
  the golden road.
- **Lantern Scout**: hover (or Tab to) any room and the lantern reads it
  before you commit — the exact spirits waiting there (rolled when the
  tower grows, curse-marks and all), their scaled HP span, the hardest
  volley they can throw, a threat rating, what victory pays, the weather
  on that floor, and where the roads lead onward. Entering a scouted
  room meets precisely the spirits the map named; rests quote their
  heal, shops your purse, and the Unknown stays honestly unknown.
- **Lantern Compass**: the scout reads one room; the compass reads the
  whole road. A golden route with numbered steps is planned from the
  rooms you can enter now all the way to the Keeper, weighing each
  room's spoils against the exact spirits the scout named — and it
  feels your wounds and your purse, steering hurt climbers to rests
  and rich ones to shops. Three temperaments (🏮 Balanced, 💰 Greedy,
  🛡️ Safe — buttons or `C`) re-weigh the same honest numbers, the
  Secret Stair is planned both ways (climb and leap, or walk past),
  and the panel tallies the road's elites, rests, expected gold and
  total threat before you take a single step.
- **Lantern Mark**: once per act, answer the tower back. Arm the Mark
  from the compass panel (or press `M` on the map), choose a glowing
  future room, and rewrite a battle, elite, rest, shop or Unknown into
  another of those rooms — an emergency rest, a shop for a full purse,
  or an elite when a relic is worth the blood. The scout and compass
  immediately re-read the new room (a rewritten elite gets its spirits
  and curse-marks rolled then and there), the room keeps a 🏮 badge
  naming what it was, and the Mark renews when a deeper act regrows
  the tower. Fixed doors refuse it: the first room, Gate Warden, final
  rest, Keeper, treasure, Blood Altar, Secret Stair and its landing.
- **Secret Stair**: most climbs hide one 🪜 gilded shortcut, drawn as a
  gold dashed leap on the map. Challenge its affixed guardian spirit in an
  elite fight to land three floors higher with a relic draft and gold —
  or shrug, take the ordinary road, and watch the stair fold away.
- **Haggle & restock**: once per shop, plead with the keeper who has no
  reflection — 🗣️ 60% every unsold price drops 20%, 40% she takes
  offence and everything rises 10%. Or 🔄 restock the unsold shelf
  (cards, relic, potion) for 25 gold, +15 each further time.
- **Wandering Peddler**: some Unknown rooms hold a one-eyed peddler
  instead of a bargain — three talismans at road prices (below the
  Paper Shop, synergy hints included), and once per visit he **buys**
  any one talisman from your deck for cash, curses included, priced by
  rarity and by what you have made of it: upgrades, foil, enchantments
  and banishings all raise the offer, quoted under every card before
  you commit. Sell your worst card to buy his best.
- **Ghost Auction**: once per act an Unknown room auctions one relic
  against your Rival Climber — lot and the rival's hidden ceiling are
  dealt from the run seed, so a shared tower auctions the same relic
  against the same purse. Raise by 10 or 25, 🎭 bluff +50 for a 35%
  chance the rival folds on the spot, or fold: after bidding, spite
  charges your ultimate +15%. Win and you pay your final bid; lose and
  you pay nothing. Gold spent here is gold the Paper Shop never sees.
- **Paper Offering**: the dead were buried with money for a reason.
  Once per combat, burn paper gold for one ordinary spirit — the
  🧧 OFFER price under it is read off its full health (curse-marked
  and elite spirits ask more, a wounded spirit is not cheaper) —
  and it takes the offering and departs, Paper Twin whole instead
  of tearing. No banishing, no Soul Shard, and stolen gold or
  drunk charge stays taken, so paying is for the fight you cannot
  afford to take, not a shortcut past every fight. The Keeper,
  Warden, Nemesis, Debt Collector, Fallen Echo and Treasure Mimic
  refuse paper entirely; frozen trials and the gauntlet seal the
  purse.
- **Ember Spill**: overkill is not wasted. When a blow banishes a
  spirit with damage to spare, half the excess (rounded down, capped
  at 24) spills as embers onto the weakest other spirit standing —
  respecting its Block, never chaining, and never landing on Paper
  Twin halves torn by the same blow. Single-target talisman previews
  quote the spill beside the ☠ LETHAL readout with the same formula
  the settlement pays, so finishing a wounded spirit with your
  biggest talisman is a plan, not a waste; area talismans spill too.
  Frozen Puzzle Trials are priced to the point and seal the spill.
- **Lantern Wager**: bet on your own tempo. Once per combat, stake
  25 gold (button or `W`) that every spirit falls by the end of next
  turn. The payout is priced by how much spirit health still stands
  when you bet — a fresh room pays 60 gold, a nearly-dead one barely
  more than the stake — so waiting for certainty prices itself out,
  and the live button names the deadline and the purse riding on it.
  The stake leaves at once; let the window close or fall and it
  stays in the tower. Placing the bet locks Undo and the Second
  Deal, and frozen trials and the gauntlet seal the purse.
- **Wanted poster**: one elite room per act carries a 🎯 poster, pinned
  when the tower grows on the seeded stream (a shared seed posts it in
  the same room; if the tower dealt no elite in the band, one battle
  is promoted so the poster always has a face). The room is red-ringed
  on the map, the scout names the bounty, and the compass prices the
  detour into the golden road. Banish its spirits for **+70 gold and
  +1 Lantern Oil** over elite spoils. Rewriting that room with the
  Lantern Mark tears the poster down; a room rewritten into an elite
  never gains one.
- **Sideboard**: three talismans can ride in the lantern case instead of
  your deck — press 🗃 Case it on a draft pick to case it rather than
  fold it in (the pick is the price). On the map, scout who waits ahead,
  open your deck (D), click a cased talisman then a deck talisman to
  trade places: **one swap per floor**, so it is a plan, not a second
  deck. Bring the poison answer for the screened bride, bench the card
  the tower has adapted to. The case rides the save; frozen trials and
  the gauntlet keep their decks.
- **Elite affixes**: every elite spirit wears a curse-mark rolled at combat
  start and shown as a badge — 🌵 Thorned (reflects 2 when struck),
  🪨 Armored (14 Block, regains 6 a turn), 🧛 Vampiric (heals 3 per hit
  landed), 💥 Explosive (bursts for 8 when banished), 💨 Swift
  (+2 Strength), 🌑 Cursed (you start Weak and Vulnerable). The banner
  names the mark before the first card is played.
- **Combat**: draw 5, gain 3 energy each turn. Click a card, then its target —
  or **drag the talisman** out of your hand: drop a single-target card on
  the glowing spirit to play it there, pull a self/area card clear of the
  hand and release, and drop anywhere else (or press `Esc` mid-drag) to
  let it settle back unplayed.
  Enemy **intents** show what comes next; Block before the big hits land.
  Hovering a card shows an exact **damage preview** on every enemy (Strength,
  Weak, Vulnerable, Block, multi-hits, combo and relic bonuses included),
  with a pulsing ☠ LETHAL marker when the card kills. The End Turn button
  carries an **incoming-damage readout** — total intent damage vs your Block,
  flashing red when the turn would kill you — and the screen pulses crimson
  below 25% HP. Played cards fly to their target.
  Keys `1–9` play cards, `E` ends turn, `D` views your deck.
- **Spirit bane**: every spirit is weak to one school — the 🎯 Bane badge
  under it shows which. Attacks from that school (🔥 Ember / ☠️ Venom /
  👻 Spirit / 🛡️ Ward) deal **50% more damage**, and the hover preview
  already counts it, so target selection is a real decision every turn.
- **Spirit adaptation**: the tower studies how you win. If one school
  dealt half or more of your school damage (24+) in a victory, the next
  room's spirits wear a 🧠 Adapted badge and resist that school by
  **25%** — lean on it again and the lesson deepens to **40%**. Win with
  a varied hand and the adaptation is forgotten. A spirit's Bane is
  never the school it adapted to, and Poison, Burn, potions and
  ultimates slip past the lesson, so the counterplay is always on the
  badge — a one-school deck must keep a second answer. The lesson
  rides in your save.
- **Signature ultimates**: one run-long charge meter that fills as you
  play cards, banish spirits and take hits (and persists between
  combats) — but a full lantern does something different in each
  climber's hands. At 100%, unleash with the button or `F`: the Bearer
  fires the **Lantern Flare** (18 damage and 3 Burn to every enemy),
  the Widow lands **Widow's Kiss** (10 damage and 8 Poison to all),
  the Monk releases **Thousand Cranes** (draw 3, +2 Energy, heal 6,
  every spirit 2 Weak and 2 Vulnerable), the Gravedigger brings
  down the **Grave Slam** (14 damage to all, +18 Block, 6 Thorns), and
  the Blind Qinist plays the **Finale of Strings** (12 damage to all,
  every spirit 1 Weak and 1 Vulnerable, draw 2), and the Effigy Maker
  leads the **Paper Parade** (8 damage to all, +10 Block, summon or
  empower her Paper Crane, draw 1).
  Save it for elites and the Keeper.
- **Lantern Oil**: S/A battle grades and elite, warden or secret-stair
  victories drip +1 Oil (cap 5, starts at 1). In combat, spend 1 Oil on
  one of three arts — **Rekindle** draw 2, **Brighten** +3 Strength this
  turn, **Ward** +12 Block — each art once per turn, so a full flask is
  three extra decisions in the turns that matter.
- **Blood Wick**: when the hand is one breath short, light the wick
  (button or `B`) — pay HP for **+1 Energy, draw 1 and ultimate
  +10%**, once per turn. The first wick in a combat costs **5 HP**
  and every later one **2 HP more**, so blood buys tempo at a rising
  price; it never takes your last point of HP, the blood counts
  against flawless grades and bounties like any other wound, and
  committing to it locks Undo and the Second Deal. Frozen Puzzle
  Trials refuse the wick — their positions are priced to the point.
- **Lantern Focus**: click a spirit with no talisman selected and the
  lantern's light pins it — **single-target talisman attacks deal +3
  damage per hit** to the focused spirit, and the hover preview counts
  it. The mark is set **once per turn**: move it next turn, or re-mark
  at once if the focused spirit is banished, but the light cannot chase
  around the room mid-turn, so where it sits is a commitment. Area
  damage, Poison, Burn, potions and the ultimate ignore the mark, and
  frozen Puzzle Trials seal it.
- **Relic Fusion**: at a rest site, solder two carried relics into a
  **fused pair** (🔗, orange-welded in the top bar). Both keep every
  effect, set resonance and Relic Art — the weld itself is the bonus:
  each pair opens every combat with **+5 Block and +10% ultimate
  charge**, logged at the door. Boss relics refuse the solder (their
  prices are personal), a relic can be welded only once, and backing
  out of the bench keeps the rest unspent.
- **Fate Dice**: once per combat, shake the bone dice (button or `R`) and
  every spirit must change its mind — all intents reroll with the current
  move forbidden. A wail can become a heavier blow, so spend the dice when
  the shown intents are worse than a fresh roll.
- **Soul Capture**: wear a spirit down to a quarter of its health and a
  pulsing 🫙 CAPTURE seal appears — spend 1 Energy to bottle it instead
  of banishing it (carry up to two; bosses refuse the bottle, a captured
  thief returns its stolen gold, an explosive spirit never bursts).
  Souls ride in the top bar across floors and saves; click one in any
  later combat to uncork it for piercing damage to **every** enemy,
  scaled by the spirit's former health (8–30). Or press 👻 beside the
  jar to **bind it as a Soulbound Servant** instead: it stands beside
  you for the rest of the combat and strikes the weakest spirit for
  half its power (rounded up) at the end of each of your turns, with
  the nature it had in life riding on every blow — a spider's venom
  (+2 Poison), a monk's guard (+5 Block), a bride's wail (+1 Weak), a
  doll's ember (ultimate +6%). One servant at a time, so the second
  jar stays a choice: instant fury against everyone, or patience.
  Weaken, bottle, unleash — or bind.
- **Nemesis**: a spirit worn to a quarter of its health may show
  **👻 Flee & Remember You** — the forecast honestly prices the odds,
  and the intent gives you a full turn to banish, bottle or stagger
  it. Let it go and it escapes with a name ("Hanged Bride, the
  Unfinished"), keeps any gold it stole, and joins the first battle
  or elite fight two floors up: HP scaled by 1 + 35% per Nemesis
  level, Strength up with the grudge, curse-mark intact, scouted
  and priced by the Compass like any
  other road. Settling the grudge pays a **55–95 gold bounty** and
  Lantern Oil; letting it slip again raises the level — but a third
  escape corners it, and then it cannot flee. The tower keeps one
  grudge at a time, and it rides in your save.
- **Paper Twin**: two sisters folded from one sheet, still stitched at
  the seam — and the ✂️ SPLITS IN TWO chip is not decoration. Banish
  the whole and it tears into **two Torn Twins** at 45% HP each, who
  spend a turn unfolding before they can act; area damage that felled
  the whole does not splash the newborn halves. The clean answer is
  the soul jar: wear it to ≤25% HP and **capture it whole**, and
  nothing tears. The halves cannot split again and cannot flee, the
  Scout prices the room's true health pool (halves included), and a
  Twin that escapes and returns as your Nemesis settles its grudge in
  one piece.
- **Bounty Board**: every non-boss battle posts one wanted condition —
  win within 3 turns, win untouched, play 4+ talismans in a turn, land a
  30+ hit, keep the elixir belt dry, or deal 70+ total damage. The 📜 chip
  tracks live progress; meet the condition and the tower pays +30–45 gold
  on top of the spoils.
- **Battle grades & flawless streaks**: every victory is graded S–D by
  turns taken and HP lost. Win untouched to chain a 🔗 flawless streak —
  bonus gold grows with the chain (up to +40), and every third link
  refills half the Lantern Flare. One scratch breaks the chain.
- **Echo Chain**: play three cards of the same type in one turn and the
  tower bell rings — Attacks echo 6 damage to ALL enemies, Skills echo
  +8 Block, Powers echo draw 2 and +1 Energy. The 🔔 chip tracks your chain.
- **Trinity Rite**: the Echo's mirror — light an Attack, a Skill and a
  Power in one turn and the three lanterns answer: +1 Energy, draw 1,
  Lantern Flare +15. The 🪔 chip tracks which types are lit.
- **Venomflame reactions**: Poison and Burn on the same spirit are
  volatile — at 2+ matched pairs they **detonate**, consuming up to 4
  pairs for 5 piercing damage each, splashing 2 per pair onto every
  other spirit and feeding the Flare. A 💥 PRIMED chip warns when a
  spirit is one stack from blowing. The Venomflame Talisman applies
  both at once; Corpse-Oil Catalyst forces a full detonation on demand.
- **Paper servants**: three summon talismans call a companion that acts
  at the end of every turn for the whole combat — 🕊️ Paper Crane pecks
  the weakest spirit, 🦁 Stone Lion guards you with Block, 🐍 Ink
  Serpent poisons every enemy. One servant at a time; summoning the
  same servant again empowers it instead of replacing it.
- **Poise & stagger**: every spirit stands on paper legs — a cyan poise
  bar under its HP (about 45% of its health). Damage wears it down
  (blocked hits count half); empty it and the spirit **staggers**: it
  skips its next action, gains 2 Vulnerable, and feeds the Flare. It
  rises with 40% more poise, so focus fire to break the big intents.
- **Perfect Guard Riposte**: fully absorb a blow of 5+ with Block and
  the lantern answers — half the absorbed force (rounded up) flies back
  at the attacker as piercing damage, once per round, feeding the
  Flare. The incoming readout shows ⚔️ riposte armed when your Block
  covers the whole volley, so over-blocking is an offensive choice.
- **Lantern stance**: toggle Bright (attacks +2) / Dim (Block cards +4)
  once per turn with the stance button or `S` — commit to killing or
  weathering each turn; damage preview follows the stance.
- **Relic sets**: the 18 relics were folded in six families of three —
  🔥 Ember Court, 🏺 Ashen Rites, 🛡️ Paper Bastion, 👑 Thorn Court,
  🪙 Gilded Road, 🎒 Pilgrim's Kit. Carry two of a family for a resonance
  bonus (Flare charge, Block, Thorns, +15% gold…), all three to wake the
  full set (spirits enter Burning, +1 Dexterity/Strength/Energy, a
  guaranteed elixir every victory…). Set pieces glow gold in the top bar,
  drafts and shops show your set progress, and completing a tier rings
  the banner — every relic pick is also a set pick.
- **Relic Arts**: eight relics are not just passives — in combat their
  top-bar icon glows cyan and can be **clicked to unleash an art free**,
  then cools down for its printed turns, counting down on the icon:
  ❤️‍🔥 Stoke (+1 Energy), 🔔 Toll (+10 Block), 🐉 Breathe (heal 6),
  📿 Unroll (draw 2), 🦷 Bite (9 damage to the weakest spirit),
  🏮 Kindle (Flare +30%), 👑 Bristle (+6 Thorns this turn) and
  🫙 Shake the Jar (4 Poison to ALL). Committing to an art locks Undo
  and the Second Deal, like a potion — timing it is the decision the
  passive never asked for.
- **Build**: draft 1 of 3 cards after every battle, **draft 1 of 3 relics**
  from elites and treasure (or skip for 40 gold),
  buy and purge at shops, rest to heal, **Smith** — fork a talisman down
  the Path of Flame (full upgraded numbers) or the Path of Ash (cost −1,
  half the numeric gain), or **Fuse** — burn two
  talismans in the brazier and draft one of higher rarity (two rares fuse
  into an already-upgraded rare). 1329 draftable talismans, 18 relics,
  poison / burn / weak / vulnerable / strength / dexterity / thorns / plated.
- **Talisman enchantments**: at rest sites, seal one talisman forever with
  1 of 3 runes — Gilded Edge (damage/Block +3), Swift Script (cost −1),
  Blood Seal (heal 2 on play), Thorn Seal (+3 Thorns on play), Echo Seal
  (draw 1 on play), Ember Seal (2 Burn to all on play). Enchanted cards
  glow in their rune's color with a named seal badge; drafts occasionally
  arrive pre-enchanted. About one draft in five is **foil** — gold-leaf
  pressed, sheen sweeping the paper, +2 Damage and Block.
- **Kindling archetype**: burn your own talismans — Ember Offering and Ash
  Veil exhaust for value, Cinder Storm scales with your Exhaust pile, Ashen
  Ward and Pyre Heart pay you Block/Strength for every card exhausted, Soul
  Kindling torches curses in hand for Energy. Ash Urn and Cinder Beads relics
  complete the build.
- **Foresight archetype**: **Retain** talismans (Moon Mirror, Held Breath
  Blade, Patient Ghost) stay in hand past turn's end — Patient Ghost even
  refunds Energy if you held it a turn. **Scry** (Foresight Sutra, Star
  Reading, Fate Weaver power) peeks at the top of your draw pile and buries
  the fates you reject in the discard pile.
- **Elixirs**: carry 3 single-use potions on your belt (heal, energy, block,
  22-damage phial, poison, strength, draw, AoE funeral oil) — click anytime,
  targeted ones then click an enemy. Dropped after battles, sold in shops.
  Or press **⚗️ Brew** and pour two plain elixirs into one golden **Grand
  Elixir**: quaffing it fires **both effects at +50%** from a single belt
  slot — the price is the two bottles and the freedom to drink them apart.
  Grand elixirs never drop, never sit in shops, and cannot be brewed
  further; the still is sealed inside frozen Puzzle Trials.
- **Gate Warden**: floor 8 is a toll gate — every road converges on the
  Warden, twin doors for a body and a bronze bell for a head. He tolls
  Weak+Vulnerable, bars the gate with Block, and below half HP the gate
  cracks open: +2 Strength, 12 Block, and a faster, meaner tolling.
  Banishing him pays 60–85 gold and a relic draft.
- **Spirit tricks**: spirits don't just hit you — paper dolls pick your
  pocket (💸 steal gold, recovered only by banishing the thief), brides and
  twin masks sow Doubt into your discard pile, coffin spiders lay Wound
  eggs, headless monks mend their fellow dead, and opera ghosts dim your
  lantern (−1 Energy next turn). Every trick is telegraphed in the intent
  line, never chains two turns running, and the Keeper himself levies a
  Toll of Gold.
- **Wick Moth**: a pale moth grown huge on stolen light haunts the mid and
  late stairs behind the front row — and it hunts the lantern, not you.
  **Drink the Flame** sips 20% of your signature ultimate's charge and
  feeds it +1 Strength per full 10% drunk, so a charged lantern is bait:
  spend the ultimate first, stagger it, or focus it down. Banish or bottle
  it and half the stolen charge spills back; with an empty lantern it
  never wastes the trick, and if it flees the debt rides its Nemesis
  grudge until you settle it. Bottled, its ember nature still kindles
  your ultimate as a Soulbound Servant.
- **Boss**: below half HP the Keeper snuffs his lantern — enraged (+3 Strength,
  20 Block), a darker move set, and two paper effigies folded from his shadow.
  At a quarter HP the **Last Wick** phase begins (+2 Strength, 15 Block):
  four-hit flurries, the Final Toll, a two-wick snuff (−2 Energy), and ash
  pressed into your discard as Wounds. One huge hit can cross both thresholds
  at once — both phases trigger. Enemy patterns are fair: no move three turns
  running, buffs never chain, and the 🔮 forecast always reads the same pool
  the next intent rolls from, phase included.
- **Endless acts**: clearing the Keeper offers **Climb Deeper** — the tower
  regrows around your deck (heal 35%, +80 gold, Flare refilled), but every
  spirit gains +35% HP and +1 Strength per act, and each act reached pays
  +1500 score. How deep can the lantern go?
- **Three Doors at Dawn**: felling the Keeper is not the end of the
  story — the tower asks what the light is for, and each door pays in
  a different currency, quoted exactly before you choose. 🌅 **Carry
  the Dawn Down** (+250 score, +15 Spirit Wicks, your Ancestral Echo
  waits at the door), 🕯️ **Take the Keeper's Chair** (+900 score, no
  bonus wicks, and *no* Ancestral Echo — the tower keeps your
  talismans), or 🔥 **Burn the Tower** (+35 score per relic carried,
  +5 wicks, echo preserved). The ending is written on the settlement,
  the build card and the Chronicle, and a deeper act asks again.
- **Boss relics**: the Keeper's hoard is a draft, not a drop — climbing
  deeper offers 1 of 3 from six run-defining relics, each with a permanent
  price: 🫀 Keeper's Heart (+1 Energy, rest sites cannot heal), 🖤 Black
  Lantern (Flare full every combat, spirits +1 Strength), ♛ Ash Crown
  (+2 Strength, −10 Max HP), 🦴 Jade Spine (+1 Dexterity and 6 Plated,
  draw 1 fewer on turn 1), 🪭 Golden Seal (+50% gold, shops +25%),
  🌹 Thornheart Idol (8 Thorns every turn, healing halved) — or refuse
  the hoard for 100 gold. Boss relics never appear in shops or drafts.

- **Talisman mastery**: a card that personally banishes spirits earns
  inscription strokes on its back — every 3 banishings raise a mastery
  tier (max 3), each tier adding +1 Damage and Block forever. Your
  oldest Strike literally grows stronger with every ghost it puts down;
  kills ride on the card through saves and deeper acts. At tier II
  (6 banishings) the talisman **evolves**: after the fight it chooses
  one form forever — 🔥 Potent (+4 Damage and Block), 🍃 Swift
  (costs 1 less), or 🌿 Vital (heal 3 HP when played) — or defers to
  the next tier. The form rides saves, mirrors and Ancestral Echoes.
- **Painted talismans**: every card wears its own procedural paper-charm
  art — school palette (Ember/Venom/Spirit/Ward), type motif (slash arcs,
  ward rings, lantern rays), seeded calligraphy strokes, a red seal stamp,
  and gold sun-rays on rares. Deterministic per card, zero image assets;
  the same face follows the card through hand, drafts, shop and codex.
- **Combat log scroll**: the tower scribe writes every battle down —
  cards played, damage dealt and blocked, banishes, staggers, potions,
  stance flips, Flares and every hit you take, turn by turn. The scroll
  sits open beside the hero, auto-scrolls to the newest line, and folds
  away with the 📜 Log button or the L key, so a lost fight can be read
  back blow by blow.
- **Paper-dart archetype**: fold your ammunition mid-battle — Fold the
  Storm, Dart and Dagger and the Thousand-Fold Fan stuff your hand with
  0-cost **Paper Darts** (3 damage, Exhaust, gone if unthrown at turn's
  end, never in your deck). They feed Combo and Echo chains for free,
  the Origami Box relic opens every fight with two, and the Thousand
  Cranes power makes every dart hit +2 and folds a fresh one each turn.
- **Mirror archetype**: replay your best talisman — **Glass Double**
  reflects the last talisman you played, **Second Image** mirrors a
  random one in hand, and the **Hall of Mirrors** power reflects the
  first Attack or Skill of every turn. Copies are **Ephemeral**: they
  keep the original's upgrade, enchantment, foil and branch, exhaust
  when played, vanish unplayed at turn's end, and never join your deck.
  Mirrors never reflect mirrors, so copies cannot chain — but
  **Reflected Edge** and **Shard Storm** grow with every copy played.
- **Fuse archetype**: light it now, it answers later — **Slow Bell**,
  **Paper Bomb**, **Dawn Ward**, **Twin Charge** and **Hundred Bells**
  do nothing the turn they are played. They queue on the fuse chip,
  tick down at each of your turn starts, and fire on schedule for
  numbers no instant talisman their cost could afford; damage reads
  your Strength, Bane, Adaptation and the back-row screen at fire
  time, and a single-target fuse whose spirit is already gone seeks
  the weakest left. The **Clocktower Heart** power pays draw + Block
  at every detonation. Planning two turns out is the whole build.
- **Shed archetype**: some talismans are worth more thrown away.
  **Paper Cocoon**, **Ember Chrysalis** and **Golden Molt** carry a
  🦋 Shed line that pays only when an effect discards them — Block,
  a sting into the weakest spirit, Energy and a card. **Paper Molt**
  and **Shedding Blade** discard one talisman at random; **Moltstorm**
  discards your whole hand and redraws it larger, every Shed line
  firing in hand order. The end-of-turn sweep never wakes a Shed
  line and Shed effects never discard, so a molt cannot chain —
  choosing what leaves your hand, and when, is the whole build.
- **Two-faced talismans**: one sheet of paper, inked on both sides.
  **Coin of Two Faces**, **Day Blade** and **Sun-and-Moon Seal** flip in
  your discard pile after you play them — next cycle the attack returns as
  **Coin Ward**, the day blade as **Night Veil**, the seal as **Moon Mend**,
  and playing that face flips it back. Upgrade, foil, enchantment,
  evolution and mastery kills ride the instance across the flip, and each
  face counts toward its own school, so a deck's school balance breathes
  as the coins turn. Only the front faces are drafted; discarding a
  two-faced talisman unplayed never turns it over, and Undo rewinds a
  flip exactly.
- **Vow talismans**: a modest talisman carrying a written promise.
  While it rides in your deck — the sideboard case pauses the count —
  the climb itself tallies it: **Vow of Ashes** counts spirits
  banished or bottled (6, pays +50 gold), **Vow of Venom** counts
  Poison applied (24, pays +4 Max HP and heal 14), **Vow of Echoes**
  counts talismans played (20, pays +1 Lantern Oil and upgrades a
  random talisman). The card face and badge read the tally live; the
  reward pays the moment the vow is fulfilled, and when the fight
  ends the talisman burns away and leaves your deck for good — a kept
  promise is also deck-thinning. Progress rides saves and Undo;
  mirror copies carry no vow, and frozen trials and the gauntlet
  never count.
- **Sealed talismans**: patience, weaponised. **Sealed Blade**,
  **Sealed Ward**, **Sealed Venom**, **Sealed Sweep** and the rare
  **Grand Seal** are Retain, and every turn they end still in your hand
  the seal drinks lantern-light: +1 charge (cap 3), each charge adding
  its printed bonus to damage, Block or Poison. The card face always
  quotes the charged number through the same `cardVal` settlement, so
  holding is a priced decision — play it modest now, or feed it turns
  while the spirits hit you. Playing spends the charge and the next
  cycle starts unsealed; the **Sealed Heart** power charges every seal
  1 extra at end of turn and raises the cap by 1. Mirror copies arrive
  uncharged, charge never leaves the combat, and forged save charge is
  stripped on Continue.
- **Dance archetype**: the lantern stance is a step, not a switch.
  **Wick Step**, **Flare Dance**, **Veil Step**, **Moon Step** and
  **Ember Waltz** pay a different line in 🏮 Bright than in 🌑 Dim —
  energy, extra damage, a draw, Weak and Burn on the bright step;
  Block, Thorns and healing on the dim one — quoted on the face with
  a badge naming the line your current stance will pay, and settled
  through the same preview formula, so the Bright number shown is
  the number dealt. Playing a Dance talisman **unlocks the stance
  toggle again this turn**: toggle Dim for the ward, dance, toggle
  Bright for the kill, dance, toggle back — while ordinary talismans
  cash each step. The **Dance Heart** power pays draw 1 and +4 Block
  on every toggle, turning the waltz itself into an engine.
- **Edge archetype**: where a talisman sits in your hand is a resource.
  **Edge Blade**, **Edge Ward**, **Edge Venom**, **Edge Step** and
  **Edge Sweep** pay their printed line anywhere, but played from the
  **leftmost or rightmost slot** of your hand they pay a second line
  too — extra damage, Block, Poison, Energy, Burn and a draw. The
  badge reads **◀▶ EDGE LIVE** on the rim and *edge · middle* in
  between, and the damage preview quotes the rim number only when the
  card truly stands there, so the order you play the rest of the hand
  is the setup: spend the middle first to walk an Edge talisman out
  to the rim, or cash it modest now. A lone talisman is both edges at
  once. The **Framing Heart** power pays draw 1 and +4 Block at every
  rim trigger, turning hand geometry into an engine.
- **Blood-price archetype**: the lantern accepts a second currency.
  **Blood Blade**, **Blood Ward**, **Blood Venom**, **Blood Step** and
  **Blood Tide** are priced in your own **HP** on top of their Energy —
  the badge quotes every price — for numbers no ordinary talisman its
  Energy could afford: 10 damage or 11 Block for 0 Energy and 3 HP,
  7 Poison for 4 HP, a 16-damage burning tide for 6 HP. **Block never
  pays**; only real blood does, so a wall of Block cannot subsidise
  the price, and a price that would kill you is **refused** — the card
  will not play at that HP or less, its badge reads *price refused*,
  and click, drag, preview and the end-turn warning all agree. The
  **Blood Heart** power turns every price paid — its own included —
  into 5 Block and +10% Lantern Flare, so a fat health bar and a
  little healing turn the second currency into an engine, while a
  thin one makes every play a wager. Undo rewinds the price exactly.
- **All-In archetype**: the whole lantern, poured out at once.
  **All-In Blade**, **All-In Ward**, **All-In Venom**, **All-In Step**
  and **All-In Tide** cost **X — every point of Energy you hold** — and
  their printed number pays **per point spent** (5 damage, 6 Block,
  3 Poison, draw 1, or 4 damage and 1 Burn to ALL, each per Energy).
  The badge quotes the live pour (`X=4 → 20 dmg`), the damage preview
  agrees, and cost-shaving marks never shave an X, so the decision is
  the moment: cash a modest X now, or bank Energy, Blood Wicks and
  relic arts into one enormous pour and end the turn empty-handed.
  At **0 Energy** the empty pour is **refused** — badge, click, drag
  and preview all agree. The **All-In Heart** power refunds 1 Energy
  and 6 Block whenever a pour spends 3 or more, turning the biggest
  plays into the start of the next one. Undo rewinds the pour exactly.
- **Finale archetype**: save the last word for last. **Finale Blade**,
  **Finale Ward**, **Finale Venom**, **Finale Step** and **Finale Sweep**
  pay their printed line anywhere, but played as the **last talisman
  in your hand** — or **spending your last Energy** — a second line
  pays too (+6 damage, +7 Block, +4 Poison, draw 2 and +1 Energy, or
  3 Burn to ALL and draw 1). The badge reads **FINALE LIVE** only when
  the play truly closes the turn, and the damage preview quotes the
  closing number only then, so sequencing the whole turn around one
  closing note is the decision. The **Curtain Heart** power pays draw 1
  and +5 Block at every curtain. Undo rewinds the curtain exactly.
- **Archive archetype**: the discard pile is a ledger. **Ledger Blade**,
  **Ledger Ward**, **Ledger Venom**, **Ledger Step** and **Ledger Sweep**
  grow with it — every **2 shelved talismans are 1 Archive step**
  (cap 6): +1 damage or Block a step, +1 Poison per 2 steps, draw 1
  more at 3+ steps and +1 Energy at 6, 1 Burn to ALL per 3 steps. The
  badge quotes **ARCHIVE +N** live and the damage preview quotes the
  ledger number; steps are counted before the played talisman joins
  the pile, so it never counts itself. Cycle a fat deck first, or hold
  the ledger card until the pile is deep. The **Archivist Heart** power
  shelves +2 phantom steps and pays draw 1 and +4 Block whenever an
  Archive talisman is played at 3+ steps. Undo rewinds the ledger
  exactly.
- **Opening archetype**: the first word, spoken first — Finale's
  mirror. **Dawn Blade**, **First Ward**, **Dawn Venom**, **Dawn
  Step** and **Dawn Sweep** pay their printed line anywhere, but
  played as the **very first talisman of your turn** a second line
  pays too (+6 damage, +7 Block, +4 Poison, draw 1 more and +1
  Energy, or 3 Burn to ALL and draw 1). Only one talisman can open
  a turn, so a hand holding two must choose which voice speaks
  first; potions and relic arts do not spend the opening. The
  badge reads **OPENING LIVE** only before anything is played, and
  the damage preview quotes the dawn number only then. The **First
  Light Heart** power pays draw 1 and +5 Block at every opening —
  its own included. Undo rewinds the dawn exactly.
- **Wall archetype**: your Block is a weapon, not just a shield.
  **Wall Blade**, **Wall Ward**, **Wall Venom**, **Wall Step** and
  **Wall Sweep** pay their printed line anywhere, but their Wall
  line grows with the Block you hold when you play them (+1 damage
  per 2 Block, +1 Block per 3 already held, +1 Poison per 4, draw
  1 more behind 12+ Block and +1 Energy behind 24+, +1 damage to
  ALL per 3 Block) — and Wall Sweep then **spends ALL your Block**,
  so the biggest swing leaves you bare. The badge quotes the live
  wall (**WALL N**, or wall · bare) and the damage preview quotes
  the wall number; Block a card gains itself never counts toward
  its own Wall line. Build the wall first, then strike from it.
  The **Wall Heart** power pays draw 1 and +4 Block on any Wall
  play made behind 10 or more Block, its own included. Undo
  rewinds the wall exactly.
- **Last Stand archetype**: the river at your back. **Last Blade**,
  **Last Ward**, **Last Venom**, **Last Step** and **Last Sweep**
  pay their printed line at full health, but their Last Stand line
  grows with the HP you are missing when you play them (+1 damage
  per 5 HP missing, +1 Block per 6, +1 Poison per 8, draw 1 more
  missing 18+ HP and +1 Energy missing 36+, +1 damage to ALL per
  7) — and Last Sweep then **mends 5 HP**, spending the stance it
  struck from. The badge quotes the missing HP (**LAST −N HP**,
  or last · hale) and the damage preview quotes the number;
  healing before the play honestly shrinks the line, so mending
  is a real choice, not a free one. The **River Heart** power
  pays draw 1 and +4 Block on any Last Stand play made at half HP
  or less, its own included. Undo rewinds the river exactly.
- **Purse archetype**: gold is a weapon, not just shop money.
  **Purse Blade**, **Purse Ward**, **Purse Venom**, **Purse Step**
  and **Purse Sweep** pay their printed line empty-handed, but
  their Purse line grows with the gold you carry when you play
  them, counted up to 200 (+1 damage per 25 gold, +1 Block per
  30, +1 Poison per 40, draw 1 more carrying 75+ gold and
  +1 Energy carrying 150+, +1 damage to ALL per 35) — and Purse
  Sweep then **throws 40 gold** into its swing. The badge quotes
  the live purse (**PURSE Ng**, or purse · empty) and the damage
  preview quotes the number; every shop purchase honestly
  shrinks the line, so hoarding for power and spending for the
  deck pull against each other. The **Merchant Heart** power
  pays draw 1 and +4 Block on any Purse play made carrying 100
  or more gold, its own included. Undo rewinds the purse exactly.
- **Cabinet archetype**: the collection is a weapon, not just a
  shelf. **Cabinet Blade**, **Cabinet Ward**, **Cabinet Venom**,
  **Cabinet Step** and **Cabinet Sweep** pay their printed line
  with bare shelves, but their Cabinet line grows with the relics
  you carry when you play them, counted up to 8 (+1 damage per
  relic, +1 Block per relic, +1 Poison per 2 relics, draw 1 more
  carrying 4+ relics and +1 Energy carrying 7+, +1 damage to ALL
  per 2 relics) — and Cabinet Sweep then **shuts the doors** for
  Block equal to your relics. The badge quotes the live shelves
  (**CABINET N**, or cabinet · bare) and the damage preview
  quotes the number; skipping a relic for gold honestly shrinks
  the line, so collecting and cashing in pull against each
  other. Fused relics still count. The **Curator Heart** power
  pays draw 1 and +4 Block on any Cabinet play made carrying 4
  or more relics, its own included. Undo rewinds the shelves
  exactly.
- **Altitude archetype**: height is a weapon, not just a floor
  number. **Altitude Blade**, **Altitude Ward**, **Altitude
  Venom**, **Altitude Step** and **Altitude Sweep** pay their
  printed line at the tower's foot, but their Altitude line grows
  with how high you stand when you play them — the floor reached,
  plus 3 per deeper act, counted up to 18 (+1 damage per 2 height,
  +1 Block per 2 height, +1 Poison per 3 height, draw 1 more at
  height 6+ and +1 Energy at height 11+, +1 damage to ALL per 3
  height) — and Altitude Sweep then **breathes the thin air**,
  charging your ultimate by your height. The badge quotes the
  live height (**ALTITUDE N**, or altitude · foot) and the damage
  preview quotes the number; a fresh climb honestly starts thin,
  so the secret stair and every floor survived sharpen the
  family. The **Summit Heart** power pays draw 1 and +4 Block on
  any Altitude play made at height 8 or more, its own included.
  Undo rewinds the height exactly.
- **Handful archetype**: a full hand is a weapon, not just
  options. **Handful Blade**, **Handful Ward**, **Handful
  Venom**, **Handful Step** and **Handful Sweep** pay their
  printed line alone, but their Handful line grows with the
  OTHER talismans beside them in your hand when you play them,
  counted up to 8 (+1 damage per other talisman, +1 Block per
  other, +1 Poison per 2 others, draw 1 more holding 4+ others
  and +1 Energy holding 7+, +1 damage to ALL per 2 others) —
  and Handful Sweep then **fans the hand open**, gaining Block
  equal to the talismans still held. The badge quotes the live
  count (**HAND +N**, or handful · alone) and the damage
  preview quotes the number; spending the hand first honestly
  shrinks the swing, so draw, retain and scry feed the family
  while tempo starves it. The **Open Palm Heart** power pays
  draw 1 and +4 Block on any Handful play made holding 4 or
  more other talismans, its own included. Undo rewinds the
  fan exactly.
- **Lean archetype**: a small deck is a sharp deck. **Lean
  Blade**, **Lean Ward**, **Lean Venom**, **Lean Step** and
  **Lean Sweep** pay their printed line in a bloated deck, but
  their Lean line grows with your leanness — 14 minus your
  deck size, counted up to 6 (+1 damage per point, +1 Block
  per point, +1 Poison per 2 points, draw 1 more at leanness
  3+ and +1 Energy at 5+, +1 damage to ALL per 2 points) —
  and Lean Sweep then **threads the needle**, gaining Block
  equal to your leanness. The badge quotes it live (**LEAN
  +N**, or lean · bloated) and the damage preview quotes the
  number; every talisman folded in honestly dulls the swing,
  so purging, skipping drafts and burning vows feed the
  family while drafting starves it. The **Needle Heart**
  power pays draw 1 and +4 Block on any Lean play at leanness
  4 or more, its own included. Undo rewinds the needle
  exactly.
- **Ashfall archetype**: what you burned still fights.
  **Ashfall Blade**, **Ashfall Ward**, **Ashfall Venom**,
  **Ashfall Step** and **Ashfall Sweep** pay their printed
  line over a cold Exhaust pile, but their Ashfall line
  grows with the talismans already exhausted this combat,
  counted up to 8 (+1 damage per exhausted talisman, +1
  Block per, +1 Poison per 2, draw 1 more with 4+ exhausted
  and +1 Energy with 7+, +1 damage to ALL per 2) — and
  Ashfall Sweep then **scatters the ashes**, gaining Block
  equal to the count before exhausting itself into the
  pile. The badge quotes it live (**ASHES N**, or ashfall ·
  cold pile) and the damage preview quotes the number; the
  pile is per-combat, so kindling, offerings and one-shot
  talismans feed the family while hoarding them starves
  it. The **Urn Heart** power pays draw 1 and +4 Block on
  any Ashfall play made with 4 or more talismans exhausted,
  its own included. Undo rewinds the ashes exactly.
- **Borrowed archetype**: the blow aimed at you is a weapon.
  **Borrowed Blade**, **Borrowed Ward**, **Borrowed Venom**,
  **Borrowed Step** and **Borrowed Sweep** pay their printed
  line in a calm room, but their Borrowed line grows with
  **Momentum** — 1 step per full 6 telegraphed incoming
  damage, counted up to 8 steps, read from the same gross
  volley the incoming readout quotes (multi-hit, Strength,
  Weak and your Vulnerable included; staggered spirits aim
  nothing, and Block you already hold does not spend the
  wind): +1 damage per step, +1 Block per step, +1 Poison
  per 2 steps, draw 1 more at 3+ Momentum and +1 Energy at
  6+, +1 damage to ALL per 2 steps — and Borrowed Sweep
  then **turns the blow**, gaining Block equal to your
  Momentum. The badge quotes it live (**MOMENTUM +N**, or
  borrowed · calm) and the damage preview quotes the
  number; killing, staggering or weakening an attacker
  first honestly shrinks the wind, so the family rewards
  striking before the volley is spent. The **Wind Heart**
  power pays draw 1 and +4 Block on any Borrowed play made
  under 18 or more incoming damage, its own included. Undo
  rewinds the wind exactly.
- **Apothecary archetype**: the belt you refuse to drink is
  a weapon. **Apothecary Blade**, **Apothecary Ward**,
  **Apothecary Venom**, **Apothecary Step** and
  **Apothecary Sweep** pay their printed line over an empty
  belt, but their Apothecary line grows with **Tincture** —
  2 steps per bottle on your elixir belt, a golden Grand
  Elixir counts 4 (two elixirs in one slot), counted up to
  8 steps: +1 damage per step, +1 Block per step, +1 Poison
  per 2 steps, draw 1 more at 3+ Tincture and +1 Energy at
  6+, +1 damage to ALL per 2 steps — and Apothecary Sweep
  then **uncorks the vapours**, gaining Block equal to your
  Tincture and spending no bottle. The badge quotes it live
  (**TINCTURE +N**, or apoth · empty belt) and the damage
  preview quotes the number; quaffing a bottle or brewing
  two into one honestly shrinks the tincture, so the family
  rewards hoarding the belt full and striking before you
  drink. The **Still Heart** power pays draw 1 and +4 Block
  on any Apothecary play made with 2 or more bottles on the
  belt, its own included. Undo rewinds the belt exactly.
- **Soul Shard archetype**: the shards you refuse to forge
  are a weapon. **Soul Shard Blade**, **Soul Shard Ward**,
  **Soul Shard Venom**, **Soul Shard Step** and
  **Soul Shard Sweep** pay their printed line over an empty
  lantern, but their Soul Shard line grows with **Facets** —
  1 step per Soul Shard carried, counted up to 8 steps:
  +1 damage per step, +1 Block per step, +1 Poison per
  2 steps, draw 1 more at 3+ Facets and +1 Energy at 6+,
  +1 damage to ALL per 2 steps — and Soul Shard Sweep then
  **rings the shards**, gaining Block equal to your Facets
  and spending none of them. The badge quotes it live
  (**FACETS +N**, or shard · empty lantern) and the damage
  preview quotes the number; melting four or eight shards
  at a rest-site forge honestly shrinks the facets, so the
  family rewards saving toward the Master Forge and
  striking before you melt. The **Facet Heart** power pays
  draw 1 and +4 Block on any Soul Shard play made while
  carrying 4 or more shards, its own included. Undo
  rewinds the lantern exactly.
- **Kindled archetype**: the ultimate you refuse to unleash
  is a weapon. **Kindled Blade**, **Kindled Ward**,
  **Kindled Venom**, **Kindled Step** and **Kindled Sweep**
  pay their printed line over a cold wick, but their
  Kindled line grows with **Kindling** — 1 step per full
  10% of signature-ultimate charge held, counted up to
  8 steps: +1 damage per step, +1 Block per step,
  +1 Poison per 2 steps, draw 1 more at 3+ Kindling and
  +1 Energy at 6+, +1 damage to ALL per 2 steps — and
  Kindled Sweep then **fans the held flame**, gaining
  Block equal to your Kindling and spending no charge.
  The badge quotes it live (**KINDLED +N**, or kindled ·
  cold wick) and the damage preview quotes the number;
  unleashing the ultimate, or a Wick Moth drinking it,
  honestly shrinks the kindling, so the family rewards
  nursing the lantern toward full and striking before you
  spend it. The **Kindled Heart** power pays draw 1 and
  +4 Block on any Kindled play made at 40% or more
  charge, its own included. Undo rewinds the charge
  exactly.
- **Brimful archetype**: the lantern oil you refuse to
  burn is a weapon. **Brimful Blade**, **Brimful Ward**,
  **Brimful Venom**, **Brimful Step** and **Brimful Sweep**
  pay their printed line over a dry lamp, but their
  Brimful line grows with **Sheen** — 2 steps per flask
  of Lantern Oil in reserve, counted up to 8 steps:
  +1 damage per step, +1 Block per step, +1 Poison per
  2 steps, draw 1 more at 3+ Sheen and +1 Energy at 6+,
  +1 damage to ALL per 2 steps — and Brimful Sweep then
  **lets the sheen catch the light**, gaining Block equal
  to your Sheen and burning no oil. The badge quotes it
  live (**BRIMFUL +N**, or brimful · dry lamp) and the
  damage preview quotes the number; burning an oil art
  honestly dims the sheen, so the family rewards hoarding
  oil toward the cap and striking before you spend it.
  The **Brim Heart** power pays draw 1 and +4 Block on
  any Brimful play made while holding 2 or more Lantern
  Oil, its own included. Undo rewinds the reserve
  exactly.
- **Crescendo archetype**: the turn itself gets louder.
  **Crescendo Blade**, **Crescendo Ward**,
  **Crescendo Venom**, **Crescendo Step** and
  **Crescendo Sweep** pay their printed line as the
  first note, but their Crescendo line grows with the
  talismans already played this turn — 1 step each,
  counted up to 8 steps: +1 damage per step, +1 Block
  per step, +1 Poison per 2 steps, draw 1 more at 3+
  Crescendo and +1 Energy at 6+, +1 damage to ALL per
  2 steps — and Crescendo Sweep then **lets the
  drumroll settle**, gaining Block equal to your
  Crescendo and spending no combo. The badge quotes
  it live (**CRESCENDO +N**, or crescendo · first note)
  and the damage preview quotes the number; cheap
  openers, paper darts and draw chains feed it, so
  the family rewards sequencing the turn and striking
  late. The **Crescendo Heart** power pays draw 1 and
  +4 Block on any Crescendo play made after 3 or more
  talismans already played this turn, its own
  included. Undo rewinds the combo exactly.
- **Miasma archetype**: the poison already in their
  paper is a weapon. **Miasma Blade**, **Miasma Ward**,
  **Miasma Venom**, **Miasma Step** and
  **Miasma Sweep** pay their printed line in a clean
  room, but their Miasma line grows with the Poison
  stacked across living spirits — 1 step per 3 Poison,
  counted up to 8 steps: +1 damage per step, +1 Block
  per step, +1 Poison per 2 steps, draw 1 more at 3+
  Miasma and +1 Energy at 6+, +1 damage to ALL per
  2 steps — and Miasma Sweep then **stirs the fog**,
  gaining Block equal to your Miasma and spending no
  poison. The badge quotes it live (**MIASMA +N**, or
  miasma · clean room) and the damage preview quotes
  the number; banishing a poisoned spirit shrinks the
  fog, so the family rewards poisoning first and
  striking second. The **Miasma Heart** power pays
  draw 1 and +4 Block on any Miasma play made while
  living spirits carry 9 or more Poison between them,
  its own included. Undo rewinds the fog exactly.
- **Scar archetype**: the wounds already torn in their
  paper are a weapon. **Scar Blade**, **Scar Ward**,
  **Scar Venom**, **Scar Step** and
  **Scar Sweep** pay their printed line in an unscarred
  room, but their Scar line grows with the HP missing
  across living spirits — 1 step per 10 missing HP,
  counted up to 8 steps: +1 damage per step, +1 Block
  per step, +1 Poison per 2 steps, draw 1 more at 3+
  Scar and +1 Energy at 6+, +1 damage to ALL per
  2 steps — and Scar Sweep then **tears the scars
  wider**, gaining Block equal to your Scar. The badge
  quotes it live (**SCAR +N**, or
  scar · unscarred) and the damage preview quotes
  the number; banishing a torn spirit removes its
  wounds from the count, so the family rewards wounding
  first and striking second. The **Scar Heart** power pays
  draw 1 and +4 Block on any Scar play made while
  living spirits are missing 30 or more HP between them,
  its own included. Undo rewinds the wounds exactly.
- **Pyre archetype**: the fire already eating their
  paper is a weapon. **Pyre Blade**, **Pyre Ward**,
  **Pyre Venom**, **Pyre Step** and
  **Pyre Sweep** pay their printed line in an unlit
  room, but their Pyre line grows with the Burn
  stacked across living spirits — 1 step per 3 Burn,
  counted up to 8 steps: +1 damage per step, +1 Block
  per step, printed Burn plus +1 Burn per 2 steps, draw 1 more at 3+
  Pyre and +1 Energy at 6+, +1 damage to ALL per
  2 steps — and Pyre Sweep then **fans the flames**,
  gaining Block equal to your Pyre and spending no
  Burn. The badge
  quotes it live (**PYRE +N**, or
  pyre · unlit) and the damage preview quotes
  the number; banishing a burning spirit takes its
  fire out of the count, so the family rewards lighting
  first and striking second. The **Pyre Lung** power pays
  draw 1 and +4 Block on any Pyre play made while
  living spirits carry 9 or more Burn between them,
  its own included. Undo rewinds the flames exactly.
- **Unravel archetype**: the loose threads already
  hanging off their paper are a weapon. **Unravel Blade**,
  **Unravel Ward**, **Unravel Venom**, **Unravel Step** and
  **Unravel Sweep** pay their printed line in a tidy
  room, but their Unravel line grows with the Weak +
  Vulnerable stacked across living spirits — 1 step per 2,
  counted up to 8 steps: +1 damage per step, +1 Block
  per step, printed Vulnerable plus +1 Vulnerable per 2 steps, draw 1 more at 3+
  Unravel and +1 Energy at 6+, +1 damage to ALL per
  2 steps — and Unravel Sweep then **pulls the threads**,
  gaining Block equal to your Unravel and spending no
  curse. The badge
  quotes it live (**UNRAVEL +N**, or
  unravel · tidy) and the damage preview quotes
  the number; banishing a cursed spirit takes its
  threads out of the count, so the family rewards cursing
  first and pulling second. The **Unravel Heart** power pays
  draw 1 and +4 Block on any Unravel play made while
  living spirits carry 6 or more Weak + Vulnerable between them,
  its own included. Undo rewinds the threads exactly.
- **Throng archetype**: the crowd itself is a weapon.
  **Throng Blade**, **Throng Ward**, **Throng Venom**,
  **Throng Step** and **Throng Sweep** pay their printed
  line against a lone spirit, but their Throng line grows
  with the living spirits past the first — 3 steps each,
  counted up to 8 steps: +1 damage per step, +1 Block
  per step, printed Poison plus +1 Poison per 2 steps, draw 1 more at 3+
  Throng and +1 Energy at 6+, +1 damage to ALL per
  2 steps — and Throng Sweep then **gathers the crowd**,
  gaining Block equal to your Throng. The badge
  quotes it live (**THRONG +N**, or
  throng · lone) and the damage preview quotes
  the number; banishing one thins the crowd it reads, so
  the family rewards leaving the room full and striking
  second. The **Throng Heart** power pays
  draw 1 and +4 Block on any Throng play made while
  3 or more spirits stand living,
  its own included. Undo rewinds the crowd exactly.
- **Reserve archetype**: the Energy you refuse to spend
  first is a weapon. **Reserve Blade**, **Reserve Ward**,
  **Reserve Venom**, **Reserve Step** and **Reserve Sweep**
  pay their printed line on a spent lantern, but their
  Reserve line grows with the Energy held when played —
  2 steps each, counted up to 8 steps, read before their
  own cost leaves: +1 damage per step, +1 Block per step,
  printed Poison plus +1 Poison per 2 steps, draw 1 more at 3+
  Reserve and +1 Energy at 6+, +1 damage to ALL per
  2 steps — and Reserve Sweep then **banks the surplus**,
  gaining Block equal to your Reserve and spending no
  extra Energy. The badge quotes it live (**RESERVE +N**, or
  reserve · spent) and the damage preview quotes
  the number; spending down first honestly starves it, so
  the family rewards leading at a full lantern.
  The **Reserve Heart** power pays
  draw 1 and +4 Block on any Reserve play made while
  holding 3 or more Energy,
  its own included. Undo rewinds the lantern exactly.
- **Patience archetype**: the long night itself is a
  weapon. **Patience Blade**, **Patience Ward**,
  **Patience Venom**, **Patience Step** and **Patience Sweep**
  pay their printed line on the first bell, but their
  Patience line grows with every turn already survived
  past the first — 1 step each, counted up to 8 steps:
  +1 damage per step, +1 Block per step,
  printed Poison plus +1 Poison per 2 steps, draw 1 more at 3+
  Patience and +1 Energy at 6+, +1 damage to ALL per
  2 steps — and Patience Sweep then **lets the night settle**,
  gaining Block equal to your Patience. The badge quotes it
  live (**PATIENCE +N**, or
  patience · first bell) and the damage preview quotes
  the number; a swift kill honestly starves it, so
  the family rewards letting the fight drag — while the
  Midnight Toll from turn 9 races anyone who waits.
  The **Patience Heart** power pays
  draw 1 and +4 Block on any Patience play made on
  turn 4 or later,
  its own included. Undo rewinds the night exactly.
- **Well archetype**: the draw pile itself is a
  weapon. **Well Blade**, **Well Ward**,
  **Well Venom**, **Well Step** and **Well Sweep**
  pay their printed line over a shallow well, but their
  Well line grows with the talismans still waiting in
  your draw pile — 1 step per 2, counted up to 8 steps:
  +1 damage per step, +1 Block per step,
  printed Poison plus +1 Poison per 2 steps, draw 1 more at 3+
  Well and +1 Energy at 6+, +1 damage to ALL per
  2 steps — and Well Sweep then **scoops the well**,
  gaining Block equal to your Well. The badge quotes it
  live (**WELL +N**, or
  well · shallow) and the damage preview quotes
  the number; drawing the pile shallow honestly starves it
  until the discard reshuffles back in, so
  the family rewards striking while the well is deep.
  The **Well Heart** power pays
  draw 1 and +4 Block on any Well play made while
  8 or more talismans wait in your draw pile,
  its own included. Undo rewinds the well exactly.
- **Craft archetype**: the work already done on
  your deck is a weapon. **Craft Blade**, **Craft Ward**,
  **Craft Venom**, **Craft Step** and **Craft Sweep**
  pay their printed line in a raw unworked deck, but their
  Craft line grows with the upgraded talismans riding
  in your deck — 1 step each, counted up to 8 steps,
  cased sideboard talismans excluded:
  +1 damage per step, +1 Block per step,
  printed Poison plus +1 Poison per 2 steps, draw 1 more at 3+
  Craft and +1 Energy at 6+, +1 damage to ALL per
  2 steps — and Craft Sweep then **polishes the deck**,
  gaining Block equal to your Craft. The badge quotes it
  live (**CRAFT +N**, or
  craft · unworked) and the damage preview quotes
  the number; smithing at rest sites, fusing and drafting
  already-upgraded rares feed it, so
  the family rewards working the deck you carry.
  The **Craft Heart** power pays
  draw 1 and +4 Block on any Craft play made while
  4 or more talismans in your deck are upgraded,
  its own included. Undo rewinds the craft exactly.
- **Tally talismans**: the climb's own record is a weapon.
  **Tally Blade**, **Tally Ward**,
  **Tally Venom**, **Tally Step** and **Tally Sweep**
  pay their printed line over a blank post, but their
  Tally line grows with the spirits banished this run
  — 1 step per 4 banished, counted up to 8 steps,
  captures notch and paper-offering departures do not:
  +1 damage per step, +1 Block per step,
  printed Poison plus +1 Poison per 2 steps, draw 1 more at 3+
  Tally and +1 Energy at 6+, +1 damage to ALL per
  2 steps — and Tally Sweep then **carves the record**,
  gaining Block equal to your Tally. The badge quotes it
  live (**TALLY +N**, or
  tally · blank post) and the damage preview quotes
  the number; the family starts honest on floor 1
  and grows teeth as the post fills, so
  it rewards a deep record. The **Tally Heart** power pays
  draw 1 and +4 Block on any Tally play made after
  banishing 16 or more spirits this climb,
  its own included. Undo rewinds the tally exactly.
- **Gleam talismans**: the gold leaf in your deck is a weapon.
  **Gleam Blade**, **Gleam Ward**,
  **Gleam Venom**, **Gleam Step** and **Gleam Sweep**
  pay their printed line from a matte deck, but their
  Gleam line grows with the foil talismans riding in
  your deck — 1 step per foil, counted up to 8 steps,
  cased sideboard foils do not count:
  +1 damage per step, +1 Block per step,
  printed Poison plus +1 Poison per 2 steps, draw 1 more at 3+
  Gleam and +1 Energy at 6+, +1 damage to ALL per
  2 steps — and Gleam Sweep then **turns the shine outward**,
  gaining Block equal to your Gleam. The badge quotes it
  live (**GLEAM +N**, or
  gleam · matte) and the damage preview quotes
  the number; draft the gilded rares and keep them
  in the deck, so
  it rewards a shining deck. The **Gleam Heart** power pays
  draw 1 and +4 Block on any Gleam play made while
  4 or more talismans in your deck are foil,
  its own included. Undo rewinds the gleam exactly.
- **Prism talismans**: the schools in your deck sing as a chord.
  **Prism Blade**, **Prism Ward**,
  **Prism Venom**, **Prism Step** and **Prism Sweep**
  pay their printed line from a one-school deck, but their
  Prism line grows with the distinct schools riding in
  your deck — 2 steps per school past the first
  (2 schools = 2, 3 = 4, all four = 6),
  cased sideboard schools do not count:
  +1 damage per step, +1 Block per step,
  printed Poison plus +1 Poison per 2 steps, draw 1 more at 4+
  Prism and +1 Energy at 6, +1 damage to ALL per
  2 steps — and Prism Sweep then **refracts the chord**,
  gaining Block equal to your Prism. The badge quotes it
  live (**PRISM +N**, or
  prism · one school) and the damage preview quotes
  the number; draft across schools — the same spread
  answers every spirit's Bane and starves Adaptation, so
  it rewards a rainbow deck over a one-school commitment.
  The **Prism Heart** power pays
  draw 1 and +4 Block on any Prism play made while
  3 or more schools ride in your deck,
  its own included. Undo rewinds the prism exactly.
- **Breach talismans**: the wall they hide behind is a weapon.
  **Breach Blade**, **Breach Ward**,
  **Breach Venom**, **Breach Step** and **Breach Sweep**
  pay their printed line against bare paper, but their
  Breach line grows with the Block standing across
  living spirits — 1 step per 4 Block, counted up to 8:
  +1 damage per step, +1 Block per step,
  printed Poison plus +1 Poison per 2 steps, draw 1 more at 3+
  Breach and +1 Energy at 6, +1 damage to ALL per
  2 steps — and Breach Sweep then **shatters the wall**,
  gaining Block equal to your Breach. The badge quotes it
  live (**BREACH +N**, or
  breach · no wall) and the damage preview quotes
  the number; cracking their Block first honestly shrinks
  it, so ram before the wall falls — armored affixes and
  boss phases feed it.
  The **Breach Heart** power pays
  draw 1 and +4 Block on any Breach play made while
  living spirits hold 12 or more Block between them,
  its own included. Undo rewinds the breach exactly.
- **Hexbound talismans**: the curses you carry are a weapon.
  **Hex Blade**, **Hex Ward**,
  **Hex Venom**, **Hex Step** and **Hex Sweep**
  pay their printed line from a clean deck, but their
  Hex line grows with the curses riding in your deck
  — 3 steps per curse, counted up to 8:
  +1 damage per step, +1 Block per step,
  printed Poison plus +1 Poison per 2 steps, draw 1 more at 3+
  Hex and +1 Energy at 6, +1 damage to ALL per
  2 steps — and Hex Sweep then **turns the curse outward**,
  gaining Block equal to your Hex and spending no curse.
  The badge quotes it
  live (**HEX +N**, or
  hex · clean deck) and the damage preview quotes
  the number; purging a curse honestly shrinks it,
  so take the relic and the Doubt, drink and the Wound,
  and strike before you clean the deck — event bargains
  and trick intents feed it.
  The **Hex Heart** power pays
  draw 1 and +4 Block on any Hexbound play made while
  2 or more curses ride in your deck,
  its own included. Undo rewinds the hex exactly.
- **Debtbound talismans**: the ledger you owe is a weapon.
  **Debt Blade**, **Debt Ward**,
  **Debt Venom**, **Debt Step** and **Debt Sweep**
  pay their printed line with a clear ledger, but their
  Debt line grows with your Paper Credit debt
  — 1 step per 25 gold owed, counted up to 8:
  +1 damage per step, +1 Block per step,
  printed Poison plus +1 Poison per 2 steps, draw 1 more at 3+
  Debt and +1 Energy at 6, +1 damage to ALL per
  2 steps — and Debt Sweep then **shows the ledger**,
  gaining Block equal to your Debt and repaying nothing.
  The badge quotes it
  live (**DEBT +N**, or
  debt · clear ledger) and the damage preview quotes
  the number; repaying honestly shrinks it,
  so buy on credit, let interest breathe, and
  strike before you clear the ledger — the Collector
  is coming either way.
  The **Debt Heart** power pays
  draw 1 and +4 Block on any Debtbound play made while
  75 or more gold is owed,
  its own included. Undo rewinds the debt exactly.
- **Briar talismans**: the thorns you wear are a weapon.
  **Briar Blade**, **Briar Ward**,
  **Briar Venom**, **Briar Step** and **Briar Sweep**
  pay their printed line bare-skinned, but their
  Briar line grows with the Thorns standing on you
  — 1 step per 2 Thorns, counted up to 8:
  +1 damage per step, +1 Block per step,
  printed Poison plus +1 Poison per 2 steps, draw 1 more at 3+
  Briar and +1 Energy at 6, +1 damage to ALL per
  2 steps — and Briar Sweep then **fans the hedge**,
  gaining Block equal to your Briar and spending no thorn.
  The badge quotes it
  live (**BRIAR +N**, or
  briar · bare skin) and the damage preview quotes
  the number; the hedge only grows from thorn sources —
  the Gravedigger's start, the Thorn Crown, thorn seals,
  Veil Step in the dim — so grow it first and strike
  from inside.
  The **Briar Heart** power pays
  draw 1 and +4 Block on any Briar play made while
  wearing 6 or more Thorns,
  its own included. Undo rewinds the hedge exactly.
- **Might talismans**: your Strength counts twice.
  **Might Blade**, **Might Ward**,
  **Might Venom**, **Might Step** and **Might Sweep**
  pay their printed line weak-armed, but their
  Might line grows with the Strength standing on you
  — 1 step per point, counted up to 8, on top of
  the Strength every attack already adds:
  +1 damage per step, +1 Block per step,
  printed Poison plus +1 Poison per 2 steps, draw 1 more at 3+
  Might and +1 Energy at 6, +1 damage to ALL per
  2 steps — and Might Sweep then **flexes**,
  gaining Block equal to your Might and spending no Strength.
  The badge quotes it
  live (**MIGHT +N**, or
  might · weak arms) and the damage preview quotes
  the number; Strength only grows from its sources —
  the Ember oath, relics, wound whispers,
  temp Strength — so raise it first and strike
  with both hands. Negative Strength never arms it.
  The **Might Heart** power pays
  draw 1 and +4 Block on any Might play made with
  3 or more Strength,
  its own included. Undo rewinds the arms exactly.
- **Grace talismans**: your Dexterity counts twice.
  **Grace Blade**, **Grace Ward**,
  **Grace Venom**, **Grace Step** and **Grace Sweep**
  pay their printed line stiff-footed, but their
  Grace line grows with the Dexterity standing on you
  — 1 step per point, counted up to 8, on top of
  the Dexterity every Block card already adds:
  +1 damage per step, +1 Block per step,
  printed Poison plus +1 Poison per 2 steps, draw 1 more at 3+
  Grace and +1 Energy at 6, +1 damage to ALL per
  2 steps — and Grace Sweep then **pirouettes**,
  gaining Block equal to your Grace and spending no Dexterity.
  The badge quotes it
  live (**GRACE +N**, or
  grace · stiff feet) and the damage preview quotes
  the number; Dexterity only grows from its sources —
  paper armor, jade spine, the bastion set —
  so raise it first and dance. Negative Dexterity never arms it.
  The **Grace Heart** power pays
  draw 1 and +4 Block on any Grace play made with
  3 or more Dexterity,
  its own included. Undo rewinds the feet exactly.
- **Tyrant talismans**: their Strength turned against them.
  **Tyrant Blade**, **Tyrant Ward**,
  **Tyrant Venom**, **Tyrant Step** and **Tyrant Sweep**
  pay their printed line in a meek room, but their
  Tyrant line grows with the total Strength standing on
  living spirits — 1 step per point, counted up to 8:
  +1 damage per step, +1 Block per step,
  printed Poison plus +1 Poison per 2 steps, draw 1 more at 3+
  Tyrant and +1 Energy at 6, +1 damage to ALL per
  2 steps — and Tyrant Sweep then **bows to no one**,
  gaining Block equal to your Tyrant and spending none of
  their Strength. The badge quotes it
  live (**TYRANT +N**, or
  tyrant · meek room) and the damage preview quotes
  the number; enraged bosses, buffing spirits, elite
  affixes and the Midnight Toll feed it, while banishing
  a strong spirit honestly shrinks it — strike before you
  topple the strong one. The dead never count. The
  **Tyrant Heart** power pays
  draw 1 and +4 Block on any Tyrant play made while
  living spirits hold 3 or more total Strength,
  its own included. Undo rewinds the crown exactly.
- **Burden talismans**: the curses on you are carried,
  not merely suffered.
  **Burden Blade**, **Burden Ward**,
  **Burden Venom**, **Burden Step** and **Burden Sweep**
  pay their printed line with clean shoulders, but their
  Burden line grows with your own Weak and Vulnerable
  combined — 2 steps per stack, counted up to 8:
  +1 damage per step, +1 Block per step,
  printed Poison plus +1 Poison per 2 steps, draw 1 more at 3+
  Burden and +1 Energy at 6, +1 damage to ALL per
  2 steps — and Burden Sweep then **shoulders the load**,
  gaining Block equal to your Burden and cleansing
  neither curse. The badge quotes it
  live (**BURDEN +N**, or
  burden · clean shoulders) and the damage preview quotes
  the number; enemy hexes, weekly laws and stance
  prices load the pack, while letting the stacks fade
  honestly lightens it — strike while you still carry
  them. Weak still cuts the whole blow by a quarter
  and Vulnerable still makes their answers land harder:
  Burden compensates, it does not erase either. The
  **Burden Heart** power pays
  draw 1 and +4 Block on any Burden play made while
  you carry 2 or more stacks combined,
  its own included. Undo rewinds the pack exactly.
- **Plate talismans**: the armor standing on you is a
  weapon, not only a wall.
  **Plate Blade**, **Plate Ward**,
  **Plate Venom**, **Plate Step** and **Plate Sweep**
  pay their printed line unarmored, but their
  Plate line grows with your Plated Armor
  — 1 step per point, counted up to 8:
  +1 damage per step, +1 Block per step,
  printed Poison plus +1 Poison per 2 steps, draw 1 more at 3+
  Plate and +1 Energy at 6, +1 damage to ALL per
  2 steps — and Plate Sweep then **rings the plates**,
  gaining Block equal to your Plate and spending
  no Plated Armor, which still pays its Block at
  end of turn. The badge quotes it
  live (**PLATE +N**, or
  plate · unarmored) and the damage preview quotes
  the number; Plated Armor only grows from Stone
  Skin Sutra, Aegis of Dawn and the jade spine, so
  plate yourself first and strike from inside. The
  **Plate Heart** power pays
  draw 1 and +4 Block on any Plate play made wearing
  4 or more Plated Armor,
  its own included. Undo rewinds the plates exactly.
- **Household talismans**: the servants standing beside
  you are a weapon, not only end-of-turn help.
  **Household Blade**, **Household Ward**,
  **Household Venom**, **Household Step** and
  **Household Sweep**
  pay their printed line in an empty room, but their
  Household line grows with the combined power of your
  paper servant and your Soulbound Servant
  — 1 step per 2 total power, counted up to 8:
  +1 damage per step, +1 Block per step,
  printed Poison plus +1 Poison per 2 steps, draw 1 more at 3+
  Household and +1 Energy at 6, +1 damage to ALL per
  2 steps — and Household Sweep then **calls them to
  witness**, gaining Block equal to your Household and
  spending none of their power, and they still act at
  end of turn. The badge quotes it
  live (**HOUSEHOLD +N**, or
  household · empty room) and the damage preview quotes
  the number; servant power only grows by summoning,
  empowering the same servant again, or binding a
  bottled soul — the Effigy Maker starts every combat
  with her Paper Crane already standing — so fill the
  house first and strike with everyone behind you. The
  **Household Heart** power pays
  draw 1 and +4 Block on any Household play made while
  your servants hold 8 or more total power,
  its own included. Undo rewinds the household exactly.
- **Topple talismans**: their cracked paper legs are a
  weapon. **Topple Blade**, **Topple Ward**,
  **Topple Venom**, **Topple Step** and
  **Topple Sweep**
  pay their printed line on steady legs, but their
  Topple line grows with the total Poise already worn
  away across living spirits
  — 1 step per 6 missing Poise, counted up to 8:
  +1 damage per step, +1 Block per step,
  printed Poison plus +1 Poison per 2 steps, draw 1 more at 3+
  Topple and +1 Energy at 6, +1 damage to ALL per
  2 steps — and Topple Sweep then **leans on the
  sway**, gaining Block equal to your Topple and
  spending no Poise. The badge quotes it
  live (**TOPPLE +N**, or
  topple · steady legs) and the damage preview quotes
  the number; every hit wears the cyan Poise bar down,
  blocked hits at half, so crack their stance first and
  cash the wobble before a stagger resets the bar
  taller. The **Topple Heart** power pays
  draw 1 and +4 Block on any Topple play made while
  living spirits miss 18 or more total Poise,
  its own included. Undo rewinds the sway exactly.
- **Decree talismans**: the laws you signed are a
  weapon. **Decree Blade**, **Decree Ward**,
  **Decree Venom**, **Decree Step** and
  **Decree Sweep**
  pay their printed line on a lawless climb, but their
  Decree line grows with every Tower Decree and Soul
  Pact standing on your climb
  — 2 steps per signed law, counted up to 8:
  +1 damage per step, +1 Block per step,
  printed Poison plus +1 Poison per 2 steps, draw 1 more at 3+
  Decree and +1 Energy at 6, +1 damage to ALL per
  2 steps — and Decree Sweep then **reads the laws
  aloud**, gaining Block equal to your Decree and
  repealing none of them. The badge quotes it
  live (**DECREE +N**, or
  decree · no law signed) and the damage preview quotes
  the number; decrees are posted at the stair before
  floors 6 and 11 and pacts offered in unknown rooms,
  so every price you already paid keeps paying you
  back. The **Decree Heart** power pays
  draw 1 and +4 Block on any Decree play made while
  2 or more laws stand signed,
  its own included. Undo rewinds the statute exactly.
- **Ordeal talismans**: the hardships you swore are a
  weapon. **Ordeal Blade**, **Ordeal Ward**,
  **Ordeal Venom**, **Ordeal Step** and
  **Ordeal Sweep**
  pay their printed line on a gentle climb, but their
  Ordeal line grows with every hardship standing on
  your climb
  — 1 step per Ascension level and per challenge
  modifier, counted up to 8:
  +1 damage per step, +1 Block per step,
  printed Poison plus +1 Poison per 2 steps, draw 1 more at 3+
  Ordeal and +1 Energy at 6, +1 damage to ALL per
  2 steps — and Ordeal Sweep then **shoulders the
  climb**, gaining Block equal to your Ordeal and
  shedding none of its hardships. The badge quotes it
  live (**ORDEAL +N**, or
  ordeal · gentle climb) and the damage preview quotes
  the number; Ascension and the five modifiers are
  sworn on the title screen before the climb,
  so every price you chose keeps paying you
  back. The **Ordeal Heart** power pays
  draw 1 and +4 Block on any Ordeal play made while
  3 or more hardships stand,
  its own included. Undo rewinds the road exactly.
- **Flawless talismans**: the untouched chain is a
  weapon. **Flawless Blade**, **Flawless Ward**,
  **Flawless Venom**, **Flawless Step** and
  **Flawless Sweep**
  pay their printed line with no streak standing, but
  their Flawless line grows with your flawless streak
  — battles won without losing HP, chained back to
  back — 2 steps per link, counted up to 8:
  +1 damage per step, +1 Block per step,
  printed Poison plus +1 Poison per 2 steps, draw 1 more at 3+
  Flawless and +1 Energy at 6, +1 damage to ALL per
  2 steps — and Flawless Sweep then **keeps the
  chain**, gaining Block equal to your Flawless and
  spending none of the streak. The badge quotes it
  live (**FLAWLESS +N**, or
  flawless · no streak) and the damage preview quotes
  the number; block the big hits, heal back to the
  line and finish untouched to grow the chain,
  because one wounded win breaks it to zero —
  protect the streak, then strike with every link
  you kept. The **Flawless Heart** power pays
  draw 1 and +4 Block on any Flawless play made while
  a streak of 2 or more stands,
  its own included. Undo rewinds the chain exactly.
- **Pace talismans**: the lead over your rival climber is a
  weapon. **Pace Blade**, **Pace Ward**,
  **Pace Venom**, **Pace Step** and
  **Pace Sweep**
  pay their printed line tied or trailing, but
  their Pace line grows with how many floors you stand
  above the rival on the same stairs — 2 steps per
  floor of lead, counted up to 8:
  +1 damage per step, +1 Block per step,
  printed Poison plus +1 Poison per 2 steps, draw 1 more at 3+
  Pace and +1 Energy at 6, +1 damage to ALL per
  2 steps — and Pace Sweep then **plants the
  flag**, gaining Block equal to your Pace and
  spending none of the lead. The badge quotes it
  live (**PACE +N**, or
  pace · no lead) and the damage preview quotes
  the number; take the secret stair, claim the race
  gates first and stay ahead, because the rival moves
  every room you enter and a lead left unspent is a
  lead they close. Frozen trials and the gauntlet
  never race, so no lead stands there. The **Pace Heart**
  power pays draw 1 and +4 Block on any Pace play made while
  you lead by 2 or more floors,
  its own included. Undo rewinds the race exactly.
- **Arsenal talismans**: the relic arts still glowing are a
  weapon. **Arsenal Blade**, **Arsenal Ward**,
  **Arsenal Venom**, **Arsenal Step** and
  **Arsenal Sweep**
  pay their printed line with a cold rack, but
  their Arsenal line grows with how many active relic arts
  stand ready off cooldown — 3 steps per
  ready art, counted up to 8:
  +1 damage per step, +1 Block per step,
  printed Poison plus +1 Poison per 2 steps, draw 1 more at 3+
  Arsenal and +1 Energy at 6, +1 damage to ALL per
  2 steps — and Arsenal Sweep then **salutes the
  rack**, gaining Block equal to your Arsenal and
  cooling nothing down. The badge quotes it
  live (**ARSENAL +N**, or
  arsenal · cold rack) and the damage preview quotes
  the number; strike from a full rack before you
  spend the arts, because a spent art cools for
  turns and a rack left cold is only printed
  lines. The **Arsenal Heart**
  power pays draw 1 and +4 Block on any Arsenal play made while
  2 or more relic arts stand ready,
  its own included. Undo rewinds the rack exactly.
- **Spotlight talismans**: how long the lantern's Focus has
  burned on one spirit is a weapon. **Spotlight Blade**,
  **Spotlight Ward**, **Spotlight Venom**, **Spotlight Step**
  and **Spotlight Sweep**
  pay their printed line unlit, but
  their Spotlight line grows with the turns the mark
  has held — 2 steps per
  turn, counted up to 8:
  +1 damage per step, +1 Block per step,
  printed Poison plus +1 Poison per 2 steps, draw 1 more at 3+
  Spotlight and +1 Energy at 6, +1 damage to ALL per
  2 steps — and Spotlight Sweep then **basks in the
  beam**, gaining Block equal to your Spotlight and
  dimming no mark. The badge quotes it
  live (**SPOTLIGHT +N**, or
  spotlight · unlit) and the damage preview quotes
  the number, on top of the Focus +3 a single-target
  hit already earns; pin the light early and let it
  cook, because moving the mark or banishing the
  spirit resets the age. The **Spotlight Heart**
  power pays draw 1 and +4 Block on any Spotlight play made while
  the Focus has held for 2 or more turns,
  its own included. Undo rewinds the beam exactly.
- **Cased talismans**: what you set aside in the sideboard
  case is a weapon. **Cased Blade**,
  **Cased Ward**, **Cased Venom**, **Cased Step**
  and **Cased Sweep**
  pay their printed line with an empty case, but
  their Cased line grows with the talismans riding
  in the case — 3 steps per
  cased talisman, counted up to 8:
  +1 damage per step, +1 Block per step,
  printed Poison plus +1 Poison per 2 steps, draw 1 more at 3+
  Cased and +1 Energy at 6, +1 damage to ALL per
  2 steps — and Cased Sweep then **answers the
  case**, gaining Block equal to your Cased and
  emptying nothing. The badge quotes it
  live (**CASED +N**, or
  cased · empty case) and the damage preview quotes
  the number; case the answers you are not drawing,
  because swapping one back into the deck honestly
  shrinks the count. The **Cased Heart**
  power pays draw 1 and +4 Block on any Cased play made while
  2 or more talismans ride in the case,
  its own included. Undo rewinds the case exactly.
- **Seasoned talismans**: the inscriptions your deck has
  earned are a weapon. **Seasoned Blade**,
  **Seasoned Ward**, **Seasoned Venom**, **Seasoned Step**
  and **Seasoned Sweep**
  pay their printed line in a green deck, but
  their Seasoned line grows with the total mastery tiers
  standing in your deck — 2 steps per
  tier, counted up to 8:
  +1 damage per step, +1 Block per step,
  printed Poison plus +1 Poison per 2 steps, draw 1 more at 3+
  Seasoned and +1 Energy at 6, +1 damage to ALL per
  2 steps — and Seasoned Sweep then **salutes the
  veterans**, gaining Block equal to your Seasoned and
  spending no tier. The badge quotes it
  live (**SEASONED +N**, or
  seasoned · green deck) and the damage preview quotes
  the number; let old talismans finish kills,
  because purging a veteran honestly
  shrinks the count. The **Seasoned Heart**
  power pays draw 1 and +4 Block on any Seasoned play made while
  your deck stands at 3 or more total mastery tiers,
  its own included. Undo rewinds the veterans exactly.
- **Momentum talismans**: the damage already dealt is a
  weapon. **Momentum Blade**,
  **Momentum Ward**, **Momentum Venom**, **Momentum Step**
  and **Momentum Sweep**
  pay their printed line standing still, but
  their Momentum line grows with the real HP removed
  since you last ended a turn — 1 step per
  6 damage dealt, counted up to 8, and
  blocked or overkill damage never count:
  +1 damage per step, +1 Block per step,
  printed Poison plus +1 Poison per 2 steps, draw 1 more at 3+
  Momentum and +1 Energy at 6, +1 damage to ALL per
  2 steps — and Momentum Sweep then **rides the
  wave**, gaining Block equal to your Momentum and
  spending none of it. The badge quotes it
  live (**MOMENTUM +N**, or
  momentum · standing still) and the damage preview quotes
  the number; strike first and spend the wave
  before the turn ends and it breaks, though
  poison and burn ticking as the spirits stir, a
  riposte, thorns and lit fuses all feed the
  next turn's wave. The **Momentum Heart**
  power pays draw 1 and +4 Block on any Momentum play made while
  36 or more damage stands dealt,
  its own included. Undo rewinds the wave exactly.
- **Flow talismans**: the cards already drawn are a
  weapon. **Flow Blade**,
  **Flow Ward**, **Flow Venom**, **Flow Step**
  and **Flow Sweep**
  pay their printed line with a still hand, but
  their Flow line grows with the extra cards drawn
  beyond the opening five since you last ended a turn — 2 steps per
  extra card, counted up to 8, and generated Paper Darts,
  mirrored copies and a Second Deal never count:
  +1 damage per step, +1 Block per step,
  printed Poison plus +1 Poison per 2 steps, draw 1 more at 3+
  Flow and +1 Energy at 6, +1 damage to ALL per
  2 steps — and Flow Sweep then **banks the
  current**, gaining Block equal to your Flow and
  spending none of it. The badge quotes it
  live (**FLOW +N**, or
  flow · still hand) and the damage preview quotes
  the number; draw first and spend the current
  before the turn ends and it settles. The **Flow Heart**
  power pays draw 1 and +4 Block on any Flow play made while
  3 or more extra cards stand drawn,
  its own included. Undo rewinds the current exactly.
- **Retort talismans**: the wound already taken is a
  weapon. **Retort Blade**,
  **Retort Ward**, **Retort Venom**, **Retort Step**
  and **Retort Sweep**
  pay their printed line on an unmarked turn, but
  their Retort line grows with the real HP lost to spirits
  since you last ended a turn — 1 step per 3 HP,
  counted up to 8, and blocked blows and blood you pay
  yourself (Blood Price, Blood Wick, a Doubt's sting)
  never count:
  +1 damage per step, +1 Block per step,
  printed Poison plus +1 Poison per 2 steps, draw 1 more at 3+
  Retort and +1 Energy at 6, +1 damage to ALL per
  2 steps — and Retort Sweep then **answers in
  kind**, gaining Block equal to your Retort and
  spending none of the hurt. The badge quotes it
  live (**RETORT +N**, or
  retort · unmarked) and the damage preview quotes
  the number; let the small hit through, block the
  killing one, and answer before the turn ends and
  the wound cools, though the spirits' phase writes
  the next turn's answer. The **Retort Heart**
  power pays draw 1 and +4 Block on any Retort play made while
  9 or more HP stands lost,
  its own included. Undo rewinds the wound exactly.
- **Litwick talismans**: the fuses already burning are a
  weapon. **Litwick Blade**,
  **Litwick Ward**, **Litwick Venom**, **Litwick Step**
  and **Litwick Sweep**
  pay their printed line in an unlit room, but
  their Litwick line grows with the lit fuses still
  ticking toward their turn — 3 steps per fuse,
  counted up to 8, and a fuse that already fired
  feeds nothing:
  +1 damage per step, +1 Block per step,
  printed Poison plus +1 Poison per 2 steps, draw 1 more at 3+
  Litwick and +1 Energy at 6, +1 damage to ALL per
  2 steps — and Litwick Sweep then **stands in
  the sparks**, gaining Block equal to your Litwick and
  shortening no fuse. The badge quotes it
  live (**LITWICK +N**, or
  litwick · unlit room) and the damage preview quotes
  the number; light the Slow Bell and Paper Mine first,
  spend the sparks while they hiss, and let the
  detonations land on schedule. The **Litwick Heart**
  power pays draw 1 and +4 Block on any Litwick play made while
  2 or more fuses stand lit,
  its own included. Undo rewinds the fuse-line exactly.
- **Glassbound talismans**: the reflections already standing in
  your hand are a weapon. **Glassbound Blade**,
  **Glassbound Ward**, **Glassbound Venom**, **Glassbound Step**
  and **Glassbound Sweep**
  pay their printed line in a hand with no reflections, but
  their Glass line grows with the Ephemeral copies still
  unplayed — 3 steps per reflection,
  counted up to 8, and a copy already played or vanished at
  turn's end feeds nothing:
  +1 damage per step, +1 Block per step,
  printed Poison plus +1 Poison per 2 steps, draw 1 more at 3+
  Glass and +1 Energy at 6, +1 damage to ALL per
  2 steps — and Glassbound Sweep then **bows to
  the hall**, gaining Block equal to your Glass and
  shattering no copy early. The badge quotes it
  live (**GLASS +N**, or
  glass · no reflections) and the damage preview quotes
  the number; mirror first, spend the glass while the
  reflections stand, and only then play the copies
  themselves. The **Glassbound Heart**
  power pays draw 1 and +4 Block on any Glassbound play made while
  2 or more copies stand unplayed,
  its own included. Undo rewinds the hall exactly.
- **Quiver talismans**: the Paper Darts still unthrown in
  your hand are a weapon. **Quiver Blade**,
  **Quiver Ward**, **Quiver Venom**, **Quiver Step**
  and **Quiver Sweep**
  pay their printed line with an empty quiver, but
  their Quiver line grows with the darts riding in the
  quiver — 3 steps per dart,
  counted up to 8, and a dart already thrown or unfolded
  into scraps at turn's end feeds nothing:
  +1 damage per step, +1 Block per step,
  printed Poison plus +1 Poison per 2 steps, draw 1 more at 3+
  Quiver and +1 Energy at 6, +1 damage to ALL per
  2 steps — and Quiver Sweep then **rattles the
  quiver**, gaining Block equal to your Quiver and
  throwing no dart. The badge quotes it
  live (**QUIVER +N**, or
  quiver · empty quiver) and the damage preview quotes
  the number; fold first, spend the quiver while the
  darts ride, and only then throw them. The **Quiver Heart**
  power pays draw 1 and +4 Block on any Quiver play made while
  2 or more darts ride unthrown,
  its own included. Undo rewinds the quiver exactly.
- **Banner talismans**: every Power raised this combat is
  a banner still flying. **Banner Blade**,
  **Banner Ward**, **Banner Venom**, **Banner Step**
  and **Banner Sweep**
  pay their printed line under bare poles, but
  their Banner line grows with the banners raised — 3 steps per banner,
  counted up to 8, and a Power still in hand flies nothing:
  +1 damage per step, +1 Block per step,
  printed Poison plus +1 Poison per 2 steps, draw 1 more at 3+
  Banner and +1 Energy at 6, +1 damage to ALL per
  2 steps — and Banner Sweep then **salutes the
  banners**, gaining Block equal to your Banner and
  lowering none of them. The badge quotes it
  live (**BANNER +N**, or
  banner · bare poles) and the damage preview quotes
  the number; raise your banners first and spend under
  them, knowing a fresh fight starts with bare poles. The **Banner Heart**
  power is itself a banner and pays draw 1 and +4 Block on any Banner play made while
  2 or more banners fly,
  its own included. Undo rewinds the banners exactly.
- **Reap talismans**: every spirit reaped this combat,
  banished or bottled, is a sheaf in the basket. **Reap Blade**,
  **Reap Ward**, **Reap Venom**, **Reap Step**
  and **Reap Sweep**
  pay their printed line over an empty field, but
  their Reap line grows with the harvest gathered — 3 steps per sheaf,
  counted up to 8, and one that took a paper offering fills no basket:
  +1 damage per step, +1 Block per step,
  printed Poison plus +1 Poison per 2 steps, draw 1 more at 3+
  Reap and +1 Energy at 6, +1 damage to ALL per
  2 steps — and Reap Sweep then **gathers the
  harvest**, gaining Block equal to your Reap and
  unbinding no sheaf. The badge quotes it
  live (**REAP +N**, or
  reap · empty field) and the damage preview quotes
  the number; reap the wounded first and spend over the
  harvest, knowing a fresh fight starts with an empty field. The **Reap Heart**
  power pays draw 1 and +4 Block on any Reap play made while
  2 or more spirits have been reaped,
  its own included. Undo rewinds the harvest exactly.
- **Chorus talismans**: every different talisman sung this combat
  is a voice in the chorus. **Chorus Blade**,
  **Chorus Ward**, **Chorus Venom**, **Chorus Step**
  and **Chorus Sweep**
  pay their printed line in a silent hall, but
  their Chorus line grows with the voices gathered — 1 step per distinct
  card played, counted up to 8, and singing the same talisman again
  adds no voice:
  +1 damage per step, +1 Block per step,
  printed Poison plus +1 Poison per 2 steps, draw 1 more at 3+
  Chorus and +1 Energy at 6, +1 damage to ALL per
  2 steps — and Chorus Sweep then **lets the choir
  swell**, gaining Block equal to your Chorus and
  silencing no voice. The badge quotes it
  live (**CHORUS +N**, or
  chorus · silent hall) and the damage preview quotes
  the number; vary the song first and spend over the full
  choir, knowing a fresh fight starts with a silent hall. The **Chorus Heart**
  power pays draw 1 and +4 Block on any Chorus play made while
  4 or more different talismans have been sung,
  its own voice included. Undo rewinds the voices exactly.
- **Shieldwall talismans**: the blow your Block already swallowed
  is a weapon. **Shieldwall Blade**,
  **Shieldwall Ward**, **Shieldwall Venom**, **Shieldwall Step**
  and **Shieldwall Sweep**
  pay their printed line behind an untested wall, but
  their Shieldwall line grows with the real damage your Block has
  absorbed since you last ended a turn — 1 step per 3 damage
  blocked, counted up to 8, and damage that lands and Block that
  never meets a blow raise no wall:
  +1 damage per step, +1 Block per step,
  printed Poison plus +1 Poison per 2 steps, draw 1 more at 3+
  Shieldwall and +1 Energy at 6, +1 damage to ALL per
  2 steps — and Shieldwall Sweep then **braces
  behind the wall**, gaining Block equal to your Shieldwall and
  lowering no stone. The badge quotes it
  live (**SHIELDWALL +N**, or
  shieldwall · untested wall) and the damage preview quotes
  the number; over-block the killing hit, let the wall drink it,
  and spend before the turn ends and the wall comes down. The
  **Shieldwall Heart**
  power pays draw 1 and +4 Block on any Shieldwall play made while
  12 or more damage stands blocked,
  its own included. Undo rewinds the wall exactly.
- **Mending talismans**: the wound that closed
  is a weapon. **Mending Blade**,
  **Mending Ward**, **Mending Venom**, **Mending Step**
  and **Mending Sweep**
  pay their printed line on an unmended body, but
  their Mending line grows with the real HP you have actually
  healed this combat — 1 step per 3 HP
  mended, counted up to 8, and overheal past full health
  mends nothing:
  +1 damage per step, +1 Block per step,
  printed Poison plus +1 Poison per 2 steps, draw 1 more at 3+
  Mending and +1 Energy at 6, +1 damage to ALL per
  2 steps — and Mending Sweep then **binds
  the wound**, gaining Block equal to your Mending and
  unclosing nothing. The badge quotes it
  live (**MENDING +N**, or
  mending · unmended) and the damage preview quotes
  the number; take the hit first, then mend, then spend while
  the scar is fresh, knowing a fresh fight starts unmended. The
  **Mending Heart**
  power pays draw 1 and +4 Block on any Mending play made while
  12 or more HP has been mended,
  its own included. Undo rewinds the scar exactly.
- **Furnace talismans**: the Energy already spent
  is a weapon. **Furnace Blade**,
  **Furnace Ward**, **Furnace Venom**, **Furnace Step**
  and **Furnace Sweep**
  pay their printed line from a cold opening, but
  their Furnace line grows with the real Energy you have actually
  paid for talismans this turn — 2 steps per Energy
  spent, counted up to 8, and Energy still held
  feeds nothing:
  +1 damage per step, +1 Block per step,
  printed Poison plus +1 Poison per 2 steps, draw 1 more at 3+
  Furnace and +1 Energy at 6, +1 damage to ALL per
  2 steps — and Furnace Sweep then **stokes
  the coals**, gaining Block equal to your Furnace and
  cooling nothing. The badge quotes it
  live (**FURNACE +N**, or
  furnace · cold) and the damage preview quotes
  the number; spend the expensive voices first, then strike
  from the heat before the turn ends, knowing a fresh
  turn starts cold and no talisman feeds its own line. The
  **Furnace Heart**
  power pays draw 1 and +4 Block on any Furnace play made while
  3 or more Energy has been spent this turn,
  its own cost included. Undo rewinds the heat exactly.
- **Crossfire talismans**: every raised weapon
  is a weapon. **Crossfire Blade**,
  **Crossfire Ward**, **Crossfire Venom**, **Crossfire Step**
  and **Crossfire Sweep**
  pay their printed line in a quiet room, but
  their Crossfire line grows with the spirits telegraphing
  attacks right now — 3 steps per attacker,
  counted up to 8, and one blow is one voice however
  hard or often it lands, while Weak silences none
  and a staggered spirit aims nothing:
  +1 damage per step, +1 Block per step,
  printed Poison plus +1 Poison per 2 steps, draw 1 more at 3+
  Crossfire and +1 Energy at 6, +1 damage to ALL per
  2 steps — and Crossfire Sweep then **stands
  in the crossfire**, gaining Block equal to your Crossfire
  and turning no weapon aside. The badge quotes it
  live (**CROSSFIRE +N**, or
  crossfire · quiet room) and the damage preview quotes
  the number; strike while every weapon is raised,
  knowing banishing, staggering or rerolling an attacker
  honestly thins the crossfire. The
  **Crossfire Heart**
  power pays draw 1 and +4 Block on any Crossfire play made while
  2 or more spirits telegraph attacks,
  its own included. Undo rewinds the raised weapons exactly.
- **Reeling talismans**: a spirit on its knees
  is a weapon. **Reeling Blade**,
  **Reeling Ward**, **Reeling Venom**, **Reeling Step**
  and **Reeling Sweep**
  pay their printed line on steady feet, but
  their Reeling line grows with the living spirits
  staggered right now — 3 steps per reeling spirit,
  counted up to 8:
  +1 damage per step, +1 Block per step,
  printed Poison plus +1 Poison per 2 steps, draw 1 more at 3+
  Reeling and +1 Energy at 6, +1 damage to ALL per
  2 steps — and Reeling Sweep then **steadies
  itself**, gaining Block equal to your Reeling
  and setting no spirit upright. The badge quotes it
  live (**REELING +N**, or
  reeling · steady feet) and the damage preview quotes
  the number; Topple cashes the wobble before the
  stagger, Reeling cashes the stagger itself while
  the spirit loses its action and wears +2 Vulnerable,
  so break their poise first and strike before they
  rise, knowing banishing a reeling spirit honestly
  steadies the room and a talisman that staggers a
  spirit feeds the next talisman, never itself. The
  **Reeling Heart**
  power pays draw 1 and +4 Block on any Reeling play made while
  2 or more spirits are staggered,
  its own included. Undo rewinds the stagger exactly.
- **Scheme talismans**: a whispered plan
  is a weapon. **Scheme Blade**,
  **Scheme Ward**, **Scheme Venom**, **Scheme Step**
  and **Scheme Sweep**
  pay their printed line in an honest room, but
  their Scheme line grows with the living spirits
  telegraphing a scheme right now — a buff, debuff,
  block or trick, never an attack and never a
  flight — 3 steps per schemer,
  counted up to 8:
  +1 damage per step, +1 Block per step,
  printed Poison plus +1 Poison per 2 steps, draw 1 more at 3+
  Scheme and +1 Energy at 6, +1 damage to ALL per
  2 steps — and Scheme Sweep then **listens
  in**, gaining Block equal to your Scheme
  and exposing no plan. The badge quotes it
  live (**SCHEME +N**, or
  scheme · honest room) and the damage preview quotes
  the number; Crossfire cashes the raised weapons,
  Scheme cashes the lowered ones, so strike while
  they whisper, knowing banishing, staggering or
  rerolling a schemer honestly thins the web. The
  **Scheme Heart**
  power pays draw 1 and +4 Block on any Scheme play made while
  2 or more spirits are telegraphing schemes,
  its own included. Undo rewinds the whisper exactly.
- **Affliction talismans**: a marked spirit
  is a weapon. **Affliction Blade**,
  **Affliction Ward**, **Affliction Venom**, **Affliction Step**
  and **Affliction Sweep**
  pay their printed line in a healthy room, but
  their Afflict line grows with the living spirits
  carrying an affliction right now — Poison, Burn,
  Weak or Vulnerable, any one of them, counted
  once however deep the stacks run — 3 steps
  per afflicted spirit,
  counted up to 8:
  +1 damage per step, +1 Block per step,
  printed Poison plus +1 Poison per 2 steps, draw 1 more at 3+
  Afflict and +1 Energy at 6, +1 damage to ALL per
  2 steps — and Affliction Sweep then **breathes
  it in**, gaining Block equal to your Afflict
  and cleansing nothing. The badge quotes it
  live (**AFFLICT +N**, or
  afflict · healthy room) and the damage preview quotes
  the number; Miasma, Pyre and Unravel cash the
  stacks, Affliction cashes the spread, so mark
  a fresh spirit rather than deepening a marked
  one, knowing banishing an afflicted spirit
  honestly thins the sickness. The
  **Affliction Heart**
  power pays draw 1 and +4 Block on any Affliction play made while
  2 or more spirits are afflicted,
  its own included. Undo rewinds the sickness exactly.
- **Rearguard talismans**: the sheltered rank
  is a weapon. **Rearguard Blade**,
  **Rearguard Ward**, **Rearguard Venom**, **Rearguard Step**
  and **Rearguard Sweep**
  pay their printed line in a front-only room, but
  their Rearguard line grows with the living spirits
  standing in the back row right now — screened
  behind the front rank, counted once each — 3 steps
  per spirit in the rear,
  counted up to 8:
  +1 damage per step, +1 Block per step,
  printed Poison plus +1 Poison per 2 steps, draw 1 more at 3+
  Rearguard and +1 Energy at 6, +1 damage to ALL per
  2 steps — and Rearguard Sweep then **peers
  past the screen**, gaining Block equal to your Rearguard
  and moving nobody. The badge quotes it
  live (**REARGUARD +N**, or
  rearguard · front only) and the damage preview quotes
  the number; Throng cashes every living spirit,
  Rearguard cashes only the sheltered ones, so
  felling the front rank leaves the rear standing
  and the steps untouched, while banishing a spirit
  in the rear honestly thins them — and a screened
  spirit still takes reduced single-target damage
  while the front rank stands. The
  **Rearguard Heart**
  power pays draw 1 and +4 Block on any Rearguard play made while
  2 or more spirits stand in the back row,
  its own included. Undo rewinds the rank exactly.
- **Cull talismans**: a spirit at half health
  or below is a weapon. **Cull Blade**,
  **Cull Ward**, **Cull Venom**, **Cull Step**
  and **Cull Sweep**
  pay their printed line in an unwounded room, but
  their Cull line grows with the living spirits
  standing wounded right now — at or below half
  their health, exactly half included, counted
  once however deep the wound runs — 3 steps
  per wounded spirit, counted up to 8:
  +1 damage per step, +1 Block per step,
  printed Poison plus +1 Poison per 2 steps, draw 1 more at 3+
  Cull and +1 Energy at 6, +1 damage to ALL per
  2 steps — and Cull Sweep then **marks
  the wounded**, gaining Block equal to your Cull
  and healing nobody. The badge quotes it
  live (**CULL +N**, or
  cull · no wounded) and the damage preview quotes
  the number; Scar cashes the total missing health,
  Cull cashes the spread, so wound a fresh spirit
  past halfway rather than deepening a wounded one,
  knowing banishing or healing a wounded spirit
  honestly thins the hunt. The
  **Cull Heart**
  power pays draw 1 and +4 Block on any Cull play made
  while 2 or more spirits stand at half health or below,
  its own included. Undo rewinds the hunt exactly.
- **Vigil talismans**: a kept talisman
  is a weapon. **Vigil Blade**,
  **Vigil Ward**, **Vigil Venom**, **Vigil Step**
  and **Vigil Sweep**
  pay their printed line over an empty watch, but
  their Vigil line grows with the Retain talismans
  standing unplayed in your hand right now — 3 steps
  per kept talisman, counted up to 8:
  +1 damage per step, +1 Block per step,
  printed Poison plus +1 Poison per 2 steps, draw 1 more at 3+
  Vigil and +1 Energy at 6, +1 damage to ALL per
  2 steps — and Vigil Sweep then **keeps
  the watch**, gaining Block equal to your Vigil
  and spending no kept talisman. The badge quotes it
  live (**VIGIL +N**, or
  vigil · empty watch) and the damage preview quotes
  the number; Sealed talismans cash their own charge
  as they wait, Vigil cashes the watch itself, so hold
  a Retain talisman through the night rather than
  spending it early, knowing playing or discarding a
  kept talisman honestly thins the watch. The
  **Vigil Heart**
  power pays draw 1 and +4 Block on any Vigil play made
  while 2 or more Retain talismans stand unplayed in
  your hand, its own included. Undo rewinds the watch exactly.
- **Harmony talismans**: four schools,
  one chord. **Harmony Blade**,
  **Harmony Ward**, **Harmony Venom**, **Harmony Step**
  and **Harmony Sweep**
  pay their printed line over silent strings, but
  their Harmony line grows with the different schools
  sung this combat — 2 steps
  per school sounded, counted up to 8:
  +1 damage per step, +1 Block per step,
  printed Poison plus +1 Poison per 2 steps, draw 1 more at 3+
  Harmony and +1 Energy at 6, +1 damage to ALL per
  2 steps — and Harmony Sweep then **tunes
  the chord**, gaining Block equal to your Harmony
  and silencing no school. The badge quotes it
  live (**HARMONY +N**, or
  harmony · silent strings) and the damage preview quotes
  the number; Chorus cashes every different talisman,
  Harmony cashes the spread of schools, so sound
  a fresh school rather than repeating a sounded one,
  knowing a fresh fight starts with silent strings and
  a school this very talisman sounds feeds the next one. The
  **Harmony Heart**
  power pays draw 1 and +4 Block on any Harmony play made
  while 3 or more different schools have been sung,
  its own included. Undo rewinds the chord exactly.
- **Tithe talismans**: blood you chose to
  pay is a weapon. **Tithe Blade**,
  **Tithe Ward**, **Tithe Venom**, **Tithe Step**
  and **Tithe Sweep**
  pay their printed line over an unpaid ledger, but
  their Tithe line grows with the HP you have
  voluntarily paid this combat — 1 step
  per 3 HP paid to Blood Price talismans or the
  Blood Wick, counted up to 8, and spirit damage
  and a Doubt's sting pay no tithe:
  +1 damage per step, +1 Block per step,
  printed Poison plus +1 Poison per 2 steps, draw 1 more at 3+
  Tithe and +1 Energy at 6, +1 damage to ALL per
  2 steps — and Tithe Sweep then **presents
  the receipt**, gaining Block equal to your Tithe
  and refunding no blood. The badge quotes it
  live (**TITHE +N**, or
  tithe · unpaid ledger) and the damage preview quotes
  the number; Retort cashes the wound they gave you,
  Tithe cashes the price you named yourself, so pay
  first and spend over the receipt, knowing a fresh
  fight opens an unpaid ledger. The
  **Tithe Heart**
  power pays draw 1 and +4 Block on any Tithe play made
  while 9 or more HP has been paid. Undo rewinds the
  ledger exactly.
- **Quaff talismans**: the empty bottle is
  a weapon. **Quaff Blade**,
  **Quaff Ward**, **Quaff Venom**, **Quaff Step**
  and **Quaff Sweep**
  pay their printed line over a dry throat, but
  their Quaff line grows with the elixirs you have
  actually drunk this combat — 3 steps
  per plain bottle, a Grand Elixir counts 6,
  counted up to 8, and brewing two bottles into
  one is not drinking:
  +1 damage per step, +1 Block per step,
  printed Poison plus +1 Poison per 2 steps, draw 1 more at 3+
  Quaff and +1 Energy at 6, +1 damage to ALL per
  2 steps — and Quaff Sweep then **drains
  the dregs**, gaining Block equal to your Quaff
  and refilling no bottle. The badge quotes it
  live (**QUAFF +N**, or
  quaff · dry throat) and the damage preview quotes
  the number; Apothecary cashes the belt you
  refuse to drink,
  Quaff cashes the drinking itself, so drink
  first and strike while the elixir still burns, knowing a
  fresh fight opens with a dry throat. The
  **Quaff Heart**
  power pays draw 1 and +4 Block on any Quaff play made
  while 2 or more bottles have been drunk. Undo rewinds the
  burn exactly.
- **Omen talismans**: a fate read is
  a weapon. **Omen Blade**,
  **Omen Ward**, **Omen Venom**, **Omen Step**
  and **Omen Sweep**
  pay their printed line over an unread fate, but
  their Omen line grows with the talismans you have
  actually scried this combat — 2 steps
  per fate looked at, counted up to 8, and only
  fates truly peeked count: a shallow draw pile
  reads fewer, drawing sight unseen reads
  nothing, and a buried fate was still read:
  +1 damage per step, +1 Block per step,
  printed Poison plus +1 Poison per 2 steps, draw 1 more at 3+
  Omen and +1 Energy at 6, +1 damage to ALL per
  2 steps — and Omen Sweep then **reads
  the omen aloud**, gaining Block equal to your Omen
  and unseeing no fate. The badge quotes it
  live (**OMEN +N**, or
  omen · unread fate) and the damage preview quotes
  the number; Vigil cashes the talismans you
  keep, Omen cashes the ones you have seen
  coming, so read first and strike over the
  reading, knowing a fresh fight opens unread. The
  **Omen Heart**
  power pays draw 1 and +4 Block on any Omen play made
  while 3 or more talismans have been scried. Undo rewinds the
  reading exactly.
- **Shedfall talismans**: what you
  threw away is a weapon. **Shedfall Blade**,
  **Shedfall Ward**, **Shedfall Venom**, **Shedfall Step**
  and **Shedfall Sweep**
  pay their printed line over an unthrown hand, but
  their Shedfall line grows with the talismans an effect
  has discarded this combat — 2 steps
  per fallen talisman, counted up to 8, and only
  true throws count: the end-of-turn sweep, a scry
  burial and a played talisman landing in the pile
  throw nothing, while a thrown dart or mirror copy
  still fell:
  +1 damage per step, +1 Block per step,
  printed Poison plus +1 Poison per 2 steps, draw 1 more at 3+
  Shedfall and +1 Energy at 6, +1 damage to ALL per
  2 steps — and Shedfall Sweep then **gathers
  the fallen**, gaining Block equal to your Shedfall
  and recalling none of them. The badge quotes it
  live (**SHEDFALL +N**, or
  shedfall · nothing thrown) and the damage preview quotes
  the number; Archive cashes the pile as it stands,
  Shedfall cashes the throwing itself, so throw first
  and strike over the fallen, knowing a fresh fight
  opens unthrown. The
  **Shedfall Heart**
  power pays draw 1 and +4 Block on any Shedfall play made
  while 3 or more talismans have been discarded by
  effects. Undo rewinds the
  fall exactly.
- **Venomflow talismans**: the poison
  already ticked is a weapon. **Venomflow Blade**,
  **Venomflow Ward**, **Venomflow Venom**, **Venomflow Step**
  and **Venomflow Sweep**
  pay their printed line over still blood, but
  their Venomflow line grows with the real HP
  poison ticks have removed this combat — 1 step
  per 6 HP, counted up to 8, and only
  the end-of-turn tick writes the ledger:
  applying poison is a promise, a Venomflame
  detonation spends the stacks without ticking,
  and overkill past a spirit's last HP removes
  nothing:
  +1 damage per step, +1 Block per step,
  printed Poison plus +1 Poison per 2 steps, draw 1 more at 3+
  Venomflow and +1 Energy at 6, +1 damage to ALL per
  2 steps — and Venomflow Sweep then **drinks
  deep**, gaining Block equal to your Venomflow
  and draining no poison. The badge quotes it
  live (**VENOMFLOW +N**, or
  venomflow · still blood) and the damage preview quotes
  the number; Miasma cashes the poison still standing,
  Venomflow cashes the ticking itself, so poison
  first, let it tick, then strike over the flow,
  knowing a fresh fight
  opens with still blood. The
  **Venomflow Heart**
  power pays draw 1 and +4 Block on any Venomflow play made
  while poison ticks have removed 18 or more
  HP. Undo rewinds the
  flow exactly.
- **Burnflow talismans**: the fire
  already burned through is a weapon. **Burnflow Blade**,
  **Burnflow Ward**, **Burnflow Brand**, **Burnflow Step**
  and **Burnflow Sweep**
  pay their printed line over cold ash, but
  their Burnflow line grows with the real HP
  burn ticks have removed this combat — 1 step
  per 6 HP, counted up to 8, and only
  the end-of-turn tick writes the ledger:
  applying Burn is a promise, a Venomflame
  detonation spends the stacks without ticking,
  and overkill past a spirit's last HP removes
  nothing:
  +1 damage per step, +1 Block per step,
  printed Burn plus +1 Burn per 2 steps, draw 1 more at 3+
  Burnflow and +1 Energy at 6, +1 damage to ALL per
  2 steps — and Burnflow Sweep then **stokes
  the coals**, gaining Block equal to your Burnflow
  and spending no Burn. The badge quotes it
  live (**BURNFLOW +N**, or
  burnflow · cold ash) and the damage preview quotes
  the number; Pyre cashes the Burn still standing,
  Burnflow cashes the burning itself, so light
  them first, let it burn, then strike over the
  flow, knowing a fresh fight
  opens over cold ash. The
  **Burnflow Heart**
  power pays draw 1 and +4 Block on any Burnflow play made
  while burn ticks have removed 18 or more
  HP. Undo rewinds the
  flow exactly.
- **Blast talismans**: the blast
  already blown is a weapon. **Blast Blade**,
  **Blast Ward**, **Blast Venom**, **Blast Step**
  and **Blast Sweep**
  pay their printed line in an unprimed room, but
  their Blast line grows with the real HP
  Venomflame detonations have removed this combat —
  main blast and splash, 1 step
  per 6 HP, counted up to 8, and only
  the detonation writes the ledger:
  priming poison or burn blows nothing, ticks feed
  Venomflow and Burnflow instead, and overkill past
  a spirit's last HP removes
  nothing:
  +1 damage per step, +1 Block per step,
  printed Poison plus +1 Poison per 2 steps, draw 1 more at 3+
  Blast and +1 Energy at 6, +1 damage to ALL per
  2 steps — and Blast Sweep then **rides
  the shockwave**, gaining Block equal to your Blast
  and spending no stacks. The badge quotes it
  live (**BLAST +N**, or
  blast · unprimed room) and the damage preview quotes
  the number; the tick flows call a detonation
  nothing, Blast cashes the detonation itself, so
  prime poison and burn together, blow them early,
  then strike over the shockwave, knowing a fresh
  fight opens in an unprimed room. The
  **Blast Heart**
  power pays draw 1 and +4 Block on any Blast play made
  while detonations have removed 18 or more
  HP. Undo rewinds the
  shockwave exactly.
- **Thornflow talismans**: the thorns
  that have already bitten are a weapon.
  **Thornflow Blade**,
  **Thornflow Ward**, **Thornflow Venom**,
  **Thornflow Step**
  and **Thornflow Sweep**
  pay their printed line over an unbitten hedge, but
  their Thornflow line grows with the real HP
  your Thorns have removed this combat when spirits
  struck you — 1 step
  per 6 HP, counted up to 8, and only
  the thorn answer writes the ledger:
  growing thorns nobody touches is a hedge, not a
  bite, a Perfect Guard riposte is lantern-light
  rather than thorn, and overkill past
  a spirit's last HP removes
  nothing beyond the real Ember Spill it throws:
  +1 damage per step, +1 Block per step,
  printed Poison plus +1 Poison per 2 steps, draw 1 more at 3+
  Thornflow and +1 Energy at 6, +1 damage to ALL per
  2 steps — and Thornflow Sweep then **gathers
  the bitten hedge**, gaining Block equal to your Thornflow
  and spending no thorn. The badge quotes it
  live (**THORNFLOW +N**, or
  thornflow · unbitten hedge) and the damage preview quotes
  the number; Briar cashes the thorns still standing,
  Thornflow cashes the biting itself, so
  invite the blow, let every hit answer,
  then strike over the bitten hedge, knowing a
  fresh fight opens over an unbitten hedge. The
  **Thornflow Heart**
  power pays draw 1 and +4 Block on any Thornflow play made
  while your Thorns have removed 18 or more
  HP. Undo rewinds the
  bitten hedge exactly.
- **Servantflow talismans**: the blows
  your household has already landed are a weapon.
  **Servantflow Blade**,
  **Servantflow Ward**, **Servantflow Venom**,
  **Servantflow Step**
  and **Servantflow Sweep**
  pay their printed line over an idle household, but
  their Servantflow line grows with the real HP
  your servants have removed this combat — 1 step
  per 6 HP, counted up to 8, and only
  the Paper Crane's peck and the Soulbound Servant's
  strike write the ledger: a Stone Lion guarding and
  an Ink Serpent poisoning land no blow, releasing a
  bottled soul is your hand rather than theirs, and
  overkill past a spirit's last HP removes
  nothing beyond the real Ember Spill it throws:
  +1 damage per step, +1 Block per step,
  printed Poison plus +1 Poison per 2 steps, draw 1 more at 3+
  Servantflow and +1 Energy at 6, +1 damage to ALL per
  2 steps — and Servantflow Sweep then **musters
  the household**, gaining Block equal to your Servantflow
  and spending none of their strength. The badge quotes it
  live (**SERVANTFLOW +N**, or
  servantflow · idle household) and the damage preview quotes
  the number; Household cashes the power still standing,
  Servantflow cashes the striking itself, so
  fold the crane, bind the soul, let them work,
  then strike behind them, knowing a fresh fight opens
  over an idle household. The
  **Servantflow Heart**
  power pays draw 1 and +4 Block on any Servantflow play made
  while your servants have removed 18 or more
  HP. Undo rewinds the
  landed blows exactly.
- **Riposteflow talismans**: the answers your lantern has
  already thrown back are a weapon. Riposteflow Blade,
  Ward, Venom, Step and Sweep pay their printed line over
  an unanswered blow, but their Riposteflow line grows
  with the real HP your Perfect Guard ripostes have
  removed this combat — 1 step per 6 HP, counted up to 8,
  and only the riposte itself writes the ledger: a blow
  that lands throws nothing back, a blow too light to
  answer throws nothing back, thorns are the hedge
  answering rather than the lantern, and overkill past a
  spirit's last HP removes nothing beyond the real Ember
  Spill it throws: +1 damage per step, +1 Block per step,
  printed Poison plus +1 Poison per 2 steps, draw 1 more
  at 3+ Riposteflow and +1 Energy at 6, +1 damage to ALL
  per 2 steps — and Riposteflow Sweep then **answers
  again**, gaining Block equal to your Riposteflow and
  spending no answer. The badge quotes it live
  (**RIPOSTEFLOW +N**, or riposteflow · unanswered blow)
  and the damage preview quotes the number; Shieldwall
  cashes the blow the wall swallowed and fades at turn
  end, Riposteflow cashes the answering itself, so
  over-block the heavy swing, let the lantern throw half
  of it back, then strike behind the answer, knowing a
  fresh fight opens over an unanswered blow. The
  **Riposteflow Heart** power pays draw 1 and +4 Block on
  any Riposteflow play made while your Perfect Guard
  ripostes have removed 18 or more HP. Undo rewinds the
  answers exactly.
- **Oilflow talismans**: the oil already burned is a
  weapon. Oilflow Blade, Ward, Venom, Step and Sweep pay
  their printed line over an unburned reserve, but their
  Oilflow line grows with the bottles of Lantern Oil
  spent on oil arts this combat — 3 steps per bottle,
  counted up to 8, and only spending writes the ledger:
  oil gained burns nothing, oil still held burns
  nothing, and a second press of an art already used
  this turn burns nothing: +1 damage per step, +1 Block
  per step, printed Poison plus +1 Poison per 2 steps,
  draw 1 more at 3+ Oilflow and +1 Energy at 6, +1
  damage to ALL per 2 steps — and Oilflow Sweep then
  **breathes the smoke**, gaining Block equal to your
  Oilflow and refilling no bottle. The badge quotes it
  live (**OILFLOW +N**, or oilflow · unburned reserve)
  and the damage preview quotes the number; Brimful
  cashes the reserve still riding full and shrinks as
  you spend, Oilflow cashes the burning itself, so pour
  first and strike over the smoke, knowing a fresh
  fight opens over an unburned reserve. The
  **Oilflow Heart** power pays draw 1 and +4 Block on
  any Oilflow play made while 2 or more bottles have
  been burned. Undo rewinds the smoke exactly.
- **Artflow talismans**: the arts already unleashed are a
  weapon. Artflow Blade, Ward, Venom, Step and Sweep pay
  their printed line over a silent rack, but their
  Artflow line grows with the relic arts spent this
  combat — 3 steps per art, counted up to 8, and only
  unleashing writes the ledger: an art still ready
  unleashes nothing, a press on a cooling icon
  unleashes nothing, and a passive relic unleashes
  nothing: +1 damage per step, +1 Block
  per step, printed Poison plus +1 Poison per 2 steps,
  draw 1 more at 3+ Artflow and +1 Energy at 6, +1
  damage to ALL per 2 steps — and Artflow Sweep then
  **bows to the rack**, gaining Block equal to your
  Artflow and shortening no cooldown. The badge quotes it
  live (**ARTFLOW +N**, or artflow · silent rack)
  and the damage preview quotes the number; Arsenal
  cashes the rack still standing ready and shrinks as
  you spend, Artflow cashes the spending itself, so spend
  the rack first and strike behind the echo, knowing a
  fresh fight opens over a silent rack. The
  **Artflow Heart** power pays draw 1 and +4 Block on
  any Artflow play made while 2 or more arts have
  been unleashed. Undo rewinds the echo exactly.
- **Afterglow talismans**: the ultimate already unleashed
  is a weapon. Afterglow Blade, Ward, Venom, Step and
  Sweep pay their printed line over an unspent dawn, but
  their Afterglow line grows with the signature ultimates
  spent this combat — 6 steps per unleashing, counted up
  to 8, and only unleashing writes the ledger: charge
  still held unleashes nothing, even riding at 100%, and
  a press below full unleashes nothing: +1 damage per
  step, +1 Block per step, printed Poison plus +1 Poison
  per 2 steps, draw 1 more at 3+ Afterglow and +1 Energy
  at 6, +1 damage to ALL per 2 steps — and Afterglow
  Sweep then **basks in the glow**, gaining Block equal
  to your Afterglow and refilling no charge. The badge
  quotes it live (**AFTERGLOW +N**, or afterglow ·
  unspent dawn) and the damage preview quotes the
  number; Kindled cashes the charge you refuse to spend
  and starves when you loose it, Afterglow cashes the
  spending itself, so loose the flare first and strike
  in its afterglow, knowing a fresh fight opens over an
  unspent dawn. The **Afterglow Heart** power pays draw
  1 and +4 Block on any Afterglow play made after an
  unleashing. Undo rewinds the glow exactly.
- **Stanceflow talismans**: the flips already swung
  are a weapon. Stanceflow Blade, Ward, Venom, Step and
  Sweep pay their printed line over a still lantern, but
  their Stanceflow line grows with the lantern stance
  flips swung this combat — 3 steps per flip, counted up
  to 8, and only a true swing writes the ledger:
  standing in Bright or Dim feeds nothing, and a press
  on a locked toggle flips nothing: +1 damage per
  step, +1 Block per step, printed Poison plus +1 Poison
  per 2 steps, draw 1 more at 3+ Stanceflow and +1 Energy
  at 6, +1 damage to ALL per 2 steps — and Stanceflow
  Sweep then **rides the swing**, gaining Block equal
  to your Stanceflow and moving no stance. The badge
  quotes it live (**STANCEFLOW +N**, or stanceflow ·
  still lantern) and the damage preview quotes the
  number; Dance cashes the stance you stand in,
  Stanceflow cashes the swinging itself, so flip early,
  let a dance unlock the toggle again, and strike over
  the swing, knowing a fresh fight opens over a
  still lantern. The **Stanceflow Heart** power pays draw
  1 and +4 Block on any Stanceflow play made over
  2 or more flips. Undo rewinds the swing exactly.
- **Weakflow talismans**: the Weak already laid
  is a weapon. Weakflow Blade, Ward, Venom, Step and
  Sweep pay their printed line over strong arms, but
  their Weakflow line grows with the Weak stacks your
  talismans and finales applied this combat — 2 steps
  per stack, counted up to 8, and only Weak laid by
  your own hand writes the ledger: Weak from an
  opening note, terrain, a relic art or a servant
  writes nothing, and Vulnerable is not Weak: +1
  damage per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 3+
  Weakflow and +1 Energy at 6, +1 damage to ALL per
  2 steps — and Weakflow Sweep then **leans on the
  sag**, gaining Block equal to your Weakflow and
  clearing no Weak. The badge quotes it live
  (**WEAKFLOW +N**, or weakflow · strong arms) and
  the damage preview quotes the number; Unravel
  cashes the debuffs still standing and shrinks as
  they decay, Weakflow cashes the laying itself, so
  weaken early and strike over the sagging arms,
  knowing a fresh fight opens over strong arms. The
  **Weakflow Heart** power pays draw 1 and +4 Block
  on any Weakflow play made while 3 or more Weak
  has been applied. Undo rewinds the sag exactly.
- **Vulnflow talismans**: the Vulnerable already
  laid is a weapon. Vulnflow Blade, Ward, Venom,
  Step and Sweep pay their printed line over an
  unopened wound, but their Vulnflow line grows
  with the Vulnerable stacks your talismans and
  finales applied this combat — 2 steps per
  stack, counted up to 8, and only Vulnerable
  laid by your own hand writes the ledger:
  Vulnerable from an opening note, a stagger, a
  relic art or a servant writes nothing, and
  Weak is not Vulnerable: +1 damage per step,
  +1 Block per step, printed Poison plus +1
  Poison per 2 steps, draw 1 more at 3+
  Vulnflow and +1 Energy at 6, +1 damage to
  ALL per 2 steps — and Vulnflow Sweep then
  **presses the wound**, gaining Block equal
  to your Vulnflow and closing no Vulnerable.
  The badge quotes it live (**VULNFLOW +N**,
  or vulnflow · unopened wound) and the damage
  preview quotes the number; Unravel cashes
  the debuffs still standing and shrinks as
  they decay, Vulnflow cashes the laying
  itself, so open the wound early and strike
  into it, knowing a fresh fight opens
  unopened. The **Vulnflow Heart** power pays
  draw 1 and +4 Block on any Vulnflow play
  made while 3 or more Vulnerable has been
  applied. Undo rewinds the wound exactly.
- **Poisonflow talismans**: the Poison already
  poured is a weapon. Poisonflow Blade, Ward, Venom,
  Step and Sweep pay their printed line over a
  dry vial, but their Poisonflow line grows
  with the Poison poured this combat — 1 step
  per 3 Poison, counted up to 8, and only Poison
  poured through your own hand writes the ledger:
  Poison merely standing there from a soul jar,
  terrain or a blessing pours nothing, and
  Burn is not Poison: +1 damage per step,
  +1 Block per step, printed Poison plus +1
  Poison per 2 steps, draw 1 more at 3+
  Poisonflow and +1 Energy at 6, +1 damage to
  ALL per 2 steps — and Poisonflow Sweep then
  **drinks from the vial**, gaining Block equal
  to your Poisonflow and draining no Poison.
  The badge quotes it live (**POISONFLOW +N**,
  or poisonflow · dry vial) and the damage
  preview quotes the number; Miasma cashes
  the Poison still standing, Venomflow cashes
  the ticking, Poisonflow cashes the pouring
  itself, so pour early and strike over the
  vial, knowing a fresh fight opens dry. The
  **Poisonflow Heart** power pays
  draw 1 and +4 Block on any Poisonflow play
  made while 9 or more Poison has been
  applied. Undo rewinds the vial exactly.
- **Brandflow talismans**: the Burn already
  branded is a weapon. Brandflow Blade, Ward, Brand,
  Step and Sweep pay their printed line over a
  cold iron, but their Brandflow line grows
  with the Burn laid this combat — 1 step
  per 3 Burn, counted up to 8, and only Burn
  laid through your own hand writes the ledger:
  Burn merely standing there from terrain or a
  blessing brands nothing, and
  Poison is not Burn: +1 damage per step,
  +1 Block per step, printed Burn plus +1
  Burn per 2 steps, draw 1 more at 3+
  Brandflow and +1 Energy at 6, +1 damage to
  ALL per 2 steps — and Brandflow Sweep then
  **fans the embers**, gaining Block equal
  to your Brandflow and dousing no Burn.
  The badge quotes it live (**BRANDFLOW +N**,
  or brandflow · cold iron) and the damage
  preview quotes the number; Pyre cashes
  the Burn still standing, Burnflow cashes
  the ticking, Brandflow cashes the branding
  itself, so brand early and strike over the
  iron, knowing a fresh fight opens cold. The
  **Brandflow Heart** power pays
  draw 1 and +4 Block on any Brandflow play
  made while 9 or more Burn has been
  applied. Undo rewinds the iron exactly.
- **Overflow talismans**: the damage already
  poured past a spirit's last HP is a weapon.
  Overflow Blade, Ward, Venom, Step and Sweep
  pay their printed line over clean kills, but
  their Overflow line grows with the overkill
  poured this combat — 1 step per 6 overkill,
  counted up to 8, and only what lands past
  the standing HP after Block and Vulnerable
  writes the ledger: a blow the Block
  swallows, an exact kill and a mere wound
  pour nothing: +1 damage per step,
  +1 Block per step, printed Poison plus +1
  Poison per 2 steps, draw 1 more at 3+
  Overflow and +1 Energy at 6, +1 damage to
  ALL per 2 steps — and Overflow Sweep then
  **pours the excess out**, gaining Block equal
  to your Overflow and spending none of it.
  The badge quotes it live (**OVERFLOW +N**,
  or overflow · clean kills) and the damage
  preview quotes the number; Ember Spill
  throws half the excess at the weakest
  spirit, Overflow cashes the pouring
  itself, so finish wounded spirits with huge
  talismans, knowing a fresh fight opens clean.
  The **Overflow Heart** power pays
  draw 1 and +4 Block on any Overflow play
  made while 18 or more overkill damage has
  been poured. Undo rewinds the excess exactly.
- **Diceflow talismans**: a spirit forced
  to change its mind is a weapon.
  Diceflow Blade, Ward, Venom, Step and Sweep
  pay their printed line over unrolled dice, but
  their Diceflow line grows with the spirits
  whose intent the Fate Dice actually changed
  this combat — 3 steps per changed mind,
  counted up to 8, and only a mind that truly
  moved writes the ledger: a spirit that keeps
  its intent, a staggered spirit and a banished
  one change no mind: +1 damage per step,
  +1 Block per step, printed Poison plus +1
  Poison per 2 steps, draw 1 more at 3+
  Diceflow and +1 Energy at 6, +1 damage to
  ALL per 2 steps — and Diceflow Sweep then
  **gathers the changed minds**, gaining Block
  equal to your Diceflow and unrolling nothing.
  The badge quotes it live (**DICEFLOW +N**,
  or diceflow · unrolled dice) and the damage
  preview quotes the number; the dice roll
  once, so shake them over a full room or hold
  them for the blow you cannot take, knowing a
  fresh fight opens unrolled. The
  **Diceflow Heart** power pays
  draw 1 and +4 Block on any Diceflow play
  made while 2 or more spirits have changed
  their minds. Undo rewinds the dice exactly.
- **Jarflow talismans**: a bottled spirit
  is a weapon.
  Jarflow Blade, Ward, Venom, Step and Sweep
  pay their printed line over empty jars, but
  their Jarflow line grows with the spirits
  captured into a soul jar this combat —
  4 Jarflow steps per capture,
  counted up to 8, and only bottling
  writes the ledger: a soul carried in
  from an earlier fight was bottled then,
  not now, and banishing a spirit or
  paying it a paper offering bottles
  nothing, while releasing or binding a
  jar spends the soul but never shrinks
  the ledger: +1 damage per step,
  +1 Block per step, printed Poison plus +1
  Poison per 2 steps, draw 1 more at 4+
  Jarflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Jarflow Sweep then
  **raises the jars**, gaining Block
  equal to your Jarflow and uncorking none.
  The badge quotes it live (**JARFLOW +N**,
  or jarflow · empty jars) and the damage
  preview quotes the number; wear a spirit
  down to a quarter and bottle it instead
  of finishing it, then strike behind the
  glass, knowing a fresh fight opens with
  empty jars however full the shelf you
  carried in. The **Jarflow Heart** power pays
  draw 1 and +4 Block on any Jarflow play
  made while 1 or more spirits have been
  captured. Undo rewinds the jars exactly.
- **Dartflow talismans**: a dart already thrown
  is a weapon.
  Dartflow Blade, Ward, Venom, Step and Sweep
  pay their printed line over an unthrown storm, but
  their Dartflow line grows with the Paper Darts
  thrown this combat —
  2 Dartflow steps per throw,
  counted up to 8, and only truly playing a
  Paper Dart writes the ledger: folding a dart
  throws nothing, a dart riding unthrown in hand
  feeds the Quiver not this, and a dart discarded
  by an effect or scattered at end of turn was
  never thrown: +1 damage per step,
  +1 Block per step, printed Poison plus +1
  Poison per 2 steps, draw 1 more at 4+
  Dartflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Dartflow Sweep then
  **gathers the thrown darts**, gaining Block
  equal to your Dartflow and recalling none.
  The badge quotes it live (**DARTFLOW +N**,
  or dartflow · unthrown storm) and the damage
  preview quotes the number; fold early and throw
  before you strike, knowing a fresh fight opens
  with an unthrown storm however many darts you
  folded last time. The **Dartflow Heart** power pays
  draw 1 and +4 Block on any Dartflow play
  made while 2 or more Paper Darts have been
  thrown. Undo rewinds the storm exactly.
- **Releaseflow talismans**: a soul set free
  is a weapon.
  Releaseflow Blade, Ward, Venom, Step and Sweep
  pay their printed line over sealed jars, but
  their Releaseflow line grows with the bottled
  souls released this combat —
  4 Releaseflow steps per release,
  counted up to 8, and only truly releasing a
  bottled soul writes the ledger: a soul still
  riding in its jar frees nothing, a soul bound
  to serve was spent the other way, and a spirit
  merely captured is Jarflow's business: +1 damage
  per step, +1 Block per step, printed Poison plus
  +1 Poison per 2 steps, draw 1 more at 4+
  Releaseflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Releaseflow Sweep then
  **waves the freed souls on**, gaining Block
  equal to your Releaseflow and corking none.
  The badge quotes it live (**RELEASEFLOW +N**,
  or releaseflow · sealed jars) and the damage
  preview quotes the number; uncork early and
  strike behind the departing soul, knowing a
  fresh fight opens with sealed jars however many
  souls you freed last time. The **Releaseflow
  Heart** power pays draw 1 and +4 Block on any
  Releaseflow play made while 1 or more bottled
  souls have been released.
- **Bindflow talismans**: a soul bound to serve
  is a weapon.
  Bindflow Blade, Ward, Venom, Step and Sweep
  pay their printed line over an unbound soul, but
  their Bindflow line grows with the bottled
  souls bound as servants this combat —
  8 Bindflow steps per binding,
  counted up to 8, and only truly binding a
  bottled soul writes the ledger: a soul still
  riding in its jar binds nothing, a soul set
  free was spent the other way, and a spirit
  merely captured is Jarflow's business: +1 damage
  per step, +1 Block per step, printed Poison plus
  +1 Poison per 2 steps, draw 1 more at 4+
  Bindflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Bindflow Sweep then
  **takes the chain's weight**, gaining Block
  equal to your Bindflow and unbinding none.
  The badge quotes it live (**BINDFLOW +N**,
  or bindflow · unbound soul) and the damage
  preview quotes the number; chain the soul
  early and strike beside your servant, knowing a
  fresh fight opens with an unbound soul however many
  souls you chained last time. The **Bindflow
  Heart** power pays draw 1 and +4 Block on any
  Bindflow play made while 1 or more bottled
  souls have been bound.
- **Offeringflow talismans**: paper money burned
  for a departing spirit is a weapon.
  Offeringflow Blade, Ward, Venom, Step and Sweep
  pay their printed line over unburned paper, but
  their Offeringflow line grows with the gold
  truly paid in a Paper Offering this combat —
  1 Offeringflow step per 5 gold,
  counted up to 8, and only truly burning an
  offering writes the ledger: gold merely held
  is the Purse's business, gold staked on the
  Lantern Wager is a bet not a bribe, and gold
  spent in a shop buys goods not departures: +1 damage
  per step, +1 Block per step, printed Poison plus
  +1 Poison per 2 steps, draw 1 more at 4+
  Offeringflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Offeringflow Sweep then
  **breathes the ash**, gaining Block
  equal to your Offeringflow and recalling no
  departed spirit.
  The badge quotes it live (**OFFERINGFLOW +N**,
  or offeringflow · unburned paper) and the damage
  preview quotes the number; bribe the dearer
  spirit away early and strike the rest through
  the smoke, knowing a fresh fight opens with
  unburned paper however much you burned last
  time. The **Offeringflow
  Heart** power pays draw 1 and +4 Block on any
  Offeringflow play made while 20 or more gold
  has been burned.
- **Wagerflow talismans**: gold staked on your
  own tempo is a weapon.
  Wagerflow Blade, Ward, Venom, Step and Sweep
  pay their printed line with no bet laid, but
  their Wagerflow line grows with the payout
  the tower promised when this combat's Lantern
  Wager was laid —
  1 Wagerflow step per 10 gold promised,
  counted up to 8, and only truly laying the
  wager writes the ledger: gold merely held
  is the Purse's business, gold burned in a
  Paper Offering buys a departure not a
  deadline, and gold spent in a shop buys
  goods, while winning or losing the bet never
  shrinks the promise: +1 damage
  per step, +1 Block per step, printed Poison plus
  +1 Poison per 2 steps, draw 1 more at 3+
  Wagerflow and +1 Energy at 6, +1 damage to
  ALL per 2 steps — and Wagerflow Sweep then
  **rides the odds**, gaining Block
  equal to your Wagerflow and settling no bet.
  The badge quotes it live (**WAGERFLOW +N**,
  or wagerflow · no bet laid) and the damage
  preview quotes the number; bet on a fresh
  room early and strike inside the window it
  bought, knowing a fresh fight opens with no
  bet laid however bold you were last time.
  The **Wagerflow
  Heart** power pays draw 1 and +4 Block on any
  Wagerflow play made while 40 or more gold
  stands promised.
- **Pinflow talismans**: a lantern light pinned
  onto a spirit is a weapon.
  Pinflow Blade, Ward, Venom, Step and Sweep
  pay their printed line with an unpinned
  lantern, but their Pinflow line grows with
  every spirit the lantern light is truly
  pinned onto this combat —
  3 Pinflow steps per pin,
  counted up to 8, and only truly pinning a
  new spirit writes the ledger: a mark merely
  standing, re-clicking the lit spirit and a
  locked same-turn move pin nothing, while
  Spotlight reads how long the mark has
  rested and shrinks when it moves: +1 damage
  per step, +1 Block per step, printed Poison plus
  +1 Poison per 2 steps, draw 1 more at 3+
  Pinflow and +1 Energy at 6, +1 damage to
  ALL per 2 steps — and Pinflow Sweep then
  **gathers the light**, gaining Block
  equal to your Pinflow and moving no mark.
  The badge quotes it live (**PINFLOW +N**,
  or pinflow · unpinned lantern) and the damage
  preview quotes the number; pin early, move
  the light next turn and strike in it,
  knowing a fresh fight opens with an
  unpinned lantern however bright you were
  last time.
  The **Pinflow
  Heart** power pays draw 1 and +4 Block on any
  Pinflow play made after 2 or more spirits
  have been pinned.
- **Kneelflow talismans**: a spirit brought to
  its knees is a weapon.
  Kneelflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on steady feet, but
  their Kneelflow line grows with every spirit
  truly staggered this combat —
  4 Kneelflow steps per stagger,
  counted up to 8, and only poise truly
  breaking writes the ledger: wearing poise
  down without breaking it, a killing blow and
  a spirit already kneeling kneel nothing,
  while Topple reads the wobble before the
  stagger and Reeling the spirits kneeling
  now, Kneelflow reads the kneeling itself and
  never shrinks when they rise: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Kneelflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Kneelflow Sweep then
  **stands over them**, gaining Block
  equal to your Kneelflow and setting no spirit
  upright.
  The badge quotes it live (**KNEEFLOW +N**,
  or kneelflow · steady feet) and the damage
  preview quotes the number; break their poise
  first and strike over them, knowing a fresh
  fight opens on steady feet however many
  knelt last time.
  The **Kneelflow
  Heart** power pays draw 1 and +4 Block on any
  Kneelflow play made after 1 or more spirits
  have been brought to their knees.
- **Shuffleflow talismans**: the deck turning
  over is a weapon.
  Shuffleflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on an unturned deck, but
  their Shuffleflow line grows with every
  true reshuffle of your discard pile this
  combat —
  4 Shuffleflow steps per reshuffle,
  counted up to 8, and only the draw pile truly
  emptying and the discard truly turning over
  writes the ledger: the opening shuffle, a
  Second Deal mulligan and drawing without
  emptying the pile reshuffle nothing,
  while Well reads the talismans still waiting
  and shrinks as you draw, Shuffleflow reads
  the cycle itself and never shrinks: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Shuffleflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Shuffleflow Sweep then
  **rides the cycle**, gaining Block
  equal to your Shuffleflow and shuffling
  nothing.
  The badge quotes it live (**SHUFFLEFLOW +N**,
  or shuffleflow · unturned deck) and the damage
  preview quotes the number; cycle a lean deck
  fast and strike on the turn-over, knowing a
  fresh fight opens on an unturned deck however
  often it turned last time.
  The **Shuffleflow
  Heart** power pays draw 1 and +4 Block on any
  Shuffleflow play made after 1 or more
  reshuffles.
- **Summonflow talismans**: a paper servant folded
  into the fight is a weapon.
  Summonflow Blade, Ward, Venom, Step and Sweep
  pay their printed line over unfolded paper, but
  their Summonflow line grows with every
  paper servant truly folded or empowered this
  combat —
  3 Summonflow steps per folding,
  counted up to 8, and only a true folding
  writes the ledger: the household already
  standing when the fight opens, a bound soul and
  a servant merely acting fold nothing,
  while Household reads the power standing beside
  you and Servantflow reads the blows it lands,
  Summonflow reads the folding itself and never
  shrinks: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 3+
  Summonflow and +1 Energy at 6+, +1 damage to
  ALL per 2 steps — and Summonflow Sweep then
  **bows to the household**, gaining Block
  equal to your Summonflow and folding
  nothing.
  The badge quotes it live (**SUMMONFLOW +N**,
  or summonflow · unfolded paper) and the damage
  preview quotes the number; fold early and
  strike behind the household, knowing a
  fresh fight opens on unfolded paper however
  busy the last household was.
  The **Summonflow
  Heart** power pays draw 1 and +4 Block on any
  Summonflow play made after 2 or more
  foldings.
- **Mirrorflow talismans**: a talisman mirrored
  is a weapon.
  Mirrorflow Blade, Ward, Venom, Step and Sweep
  pay their printed line over unmirrored glass, but
  their Mirrorflow line grows with every
  Ephemeral copy truly mirrored into your hand this
  combat —
  3 Mirrorflow steps per mirroring,
  counted up to 8, and only a true mirroring
  writes the ledger: Glass Double, Second Image and
  Hall of Mirrors all pass through the one door,
  while a copy already standing in hand, a copy
  played and a mirror that finds nothing to reflect
  mirror nothing,
  while Glassbound reads the copies still
  unplayed and Shard Storm reads copies played,
  Mirrorflow reads the mirroring itself and never
  shrinks: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 3+
  Mirrorflow and +1 Energy at 6+, +1 damage to
  ALL per 2 steps — and Mirrorflow Sweep then
  **steps through the glass**, gaining Block
  equal to your Mirrorflow and mirroring
  nothing.
  The badge quotes it live (**MIRRORFLOW +N**,
  or mirrorflow · unmirrored glass) and the damage
  preview quotes the number; mirror early and
  strike through the glass, knowing a
  fresh fight opens on unmirrored glass however
  busy the last hall was.
  The **Mirrorflow
  Heart** power pays draw 1 and +4 Block on any
  Mirrorflow play made after 2 or more
  mirrorings.
- **Crownflow talismans**: a crown taken
  is a weapon.
  Crownflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on an uncrowned climb, but
  their Crownflow line grows with every
  crowned victory this run — elite,
  Gate Warden, secret guardian, mimic
  or fallen echo —
  3 Crownflow steps per crown,
  counted up to 8, and only a crowned victory
  writes the ledger: ordinary rooms and a
  crowned fight still unwon crown nothing,
  trials and the gauntlet crown nothing,
  while Tally reads every spirit banished
  this run,
  Crownflow reads only the crowns and never
  shrinks: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 3+
  Crownflow and +1 Energy at 6+, +1 damage to
  ALL per 2 steps — and Crownflow Sweep then
  **wears the crowns**, gaining Block
  equal to your Crownflow and crowning
  nothing.
  The badge quotes it live (**CROWNFLOW +N**,
  or crownflow · uncrowned climb) and the damage
  preview quotes the number; hunt elites and
  strike under the crowns, knowing a fresh
  climb opens uncrowned however crowned the
  last one ended.
  The **Crownflow
  Heart** power pays draw 1 and +4 Block on any
  Crownflow play made after 2 or more
  crowns.
- **Roadflow talismans**: the road behind you
  is a weapon.
  Roadflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on an unwalked road, but
  their Roadflow line grows with every
  room truly entered this run —
  1 Roadflow step per 2 rooms walked,
  counted up to 8, and only entering a room
  writes the ledger: floors leapt by the
  secret stair were never walked and walk
  nothing, trials and the gauntlet walk nothing,
  while Altitude reads the floor you stand on,
  Roadflow reads the road behind you and never
  shrinks: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 3+
  Roadflow and +1 Energy at 6+, +1 damage to
  ALL per 2 steps — and Roadflow Sweep then
  **walks the road home**, gaining Block
  equal to your Roadflow and entering
  nothing.
  The badge quotes it live (**ROADFLOW +N**,
  or roadflow · unwalked road) and the damage
  preview quotes the number; walk the ordinary
  road and strike off it, knowing a fresh
  climb opens on an unwalked road however far the
  last one went.
  The **Roadflow
  Heart** power pays draw 1 and +4 Block on any
  Roadflow play made after entering 12 or more
  rooms.
- **Relicflow talismans**: a relic taken
  is a weapon.
  Relicflow Blade, Ward, Venom, Step and Sweep
  pay their printed line over a bare shelf, but
  their Relicflow line grows with every
  relic truly gained this run —
  2 Relicflow steps per relic taken,
  counted up to 8, and only gaining a relic
  writes the ledger: a relic skipped for gold
  was never taken and takes
  nothing, trials and the gauntlet take nothing,
  while Cabinet reads the relics standing on
  the shelf and welding two into one honestly
  shrinks it,
  Relicflow reads the taking itself and never
  shrinks: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 3+
  Relicflow and +1 Energy at 6+, +1 damage to
  ALL per 2 steps — and Relicflow Sweep then
  **bows to the shelf**, gaining Block
  equal to your Relicflow and gaining
  nothing.
  The badge quotes it live (**RELICFLOW +N**,
  or relicflow · bare shelf) and the damage
  preview quotes the number; take the relic
  over the gold and strike off the taking,
  knowing a fresh
  climb opens on a bare shelf however full the
  last one stood.
  The **Relicflow
  Heart** power pays draw 1 and +4 Block on any
  Relicflow play made after gaining 2 or more
  relics.
- **Brewflow talismans**: a brew finished
  is a weapon.
  Brewflow Blade, Ward, Venom, Step and Sweep
  pay their printed line over a cold still, but
  their Brewflow line grows with every
  Grand Elixir truly brewed this run —
  4 Brewflow steps per brew,
  counted up to 8, and only finishing a brew
  writes the ledger: bottles merely held,
  picked up and put back, or drunk brew
  nothing, the still is sealed in trials and
  the gauntlet,
  while Apothecary reads the bottles standing
  on the belt and brewing two into one honestly
  shrinks it, and Quaff reads bottles drunk,
  Brewflow reads the brewing itself and never
  shrinks: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Brewflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Brewflow Sweep then
  **sips the steam**, gaining Block
  equal to your Brewflow and brewing
  nothing.
  The badge quotes it live (**BREWFLOW +N**,
  or brewflow · cold still) and the damage
  preview quotes the number; brew early and
  strike off the brewing, knowing a fresh
  climb opens on a cold still however full the
  belt stands.
  The **Brewflow
  Heart** power pays draw 1 and +4 Block on any
  Brewflow play made after brewing 1 or more
  Grand Elixirs.
- **Weldflow talismans**: a seam welded
  is a weapon.
  Weldflow Blade, Ward, Venom, Step and Sweep
  pay their printed line over an unwelded shelf, but
  their Weldflow line grows with every
  relic pair truly soldered this run —
  4 Weldflow steps per weld,
  counted up to 8, and only welding
  writes the ledger: relics merely
  carried or newly gained weld
  nothing,
  while Cabinet reads the standing
  shelf and welding two into one honestly
  shrinks it, and Relicflow reads relics
  gained,
  Weldflow reads the welding itself and never
  shrinks: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Weldflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Weldflow Sweep then
  **leans on the seam**, gaining Block
  equal to your Weldflow and welding
  nothing.
  The badge quotes it live (**WELDFLOW +N**,
  or weldflow · unwelded shelf) and the damage
  preview quotes the number; weld early and
  strike off the seam, knowing a fresh
  climb opens on an unwelded shelf however full it
  stands.
  The **Weldflow
  Heart** power pays draw 1 and +4 Block on any
  Weldflow play made after welding 1 or more
  relic pairs.
- **Inkflow talismans**: your own hand
  is a weapon.
  Inkflow Blade, Ward, Venom, Step and Sweep
  pay their printed line over a blank page, but
  their Inkflow line grows with every
  talisman truly inscribed by you and folded
  into your deck this run —
  4 Inkflow steps per inscription,
  counted up to 8, and only the fold
  writes the ledger: a talisman merely
  drafted, bought or carried in as an
  Ancestral Echo was never written by
  you and writes
  nothing,
  while Craft reads the upgraded
  talismans standing in the deck,
  Inkflow reads the writing itself and never
  shrinks, even if the inscribed
  talisman is later purged: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Inkflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Inkflow Sweep then
  **reads the page back**, gaining Block
  equal to your Inkflow and inscribing
  nothing.
  The badge quotes it live (**INKFLOW +N**,
  or inkflow · blank page) and the damage
  preview quotes the number; write early and
  strike off the page, knowing a fresh
  climb opens on a blank page however full the
  deck stands.
  The **Inkflow
  Heart** power pays draw 1 and +4 Block on any
  Inkflow play made after inscribing 1 or more
  talismans.
- **Fuseflow talismans**: two burned,
  one born.
  Fuseflow Blade, Ward, Venom, Step and Sweep
  pay their printed line over a cold brazier, but
  their Fuseflow line grows with every pair truly
  burned together in the brazier this run —
  4 Fuseflow steps per fusion,
  counted up to 8, and only the burning
  writes the ledger: choosing the first or
  second talisman, or backing out, burns
  nothing, and a rare merely drafted or
  bought was never fused by you and writes
  nothing,
  while Lean reads the deck standing small,
  Fuseflow reads the burning itself and never
  shrinks, even if the fused talisman is
  later purged: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Fuseflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Fuseflow Sweep then
  **stands in the ash**, gaining Block
  equal to your Fuseflow and fusing
  nothing.
  The badge quotes it live (**FUSEFLOW +N**,
  or fuseflow · cold brazier) and the damage
  preview quotes the number; fuse early and
  strike off the ash, knowing a fresh climb
  opens over a cold brazier however rare the
  deck stands.
  The **Fuseflow
  Heart** power pays draw 1 and +4 Block on any
  Fuseflow play made after fusing 1 or more
  pairs.
- **Enchflow talismans**: a seal pressed
  is a weapon.
  Enchflow Blade, Ward, Venom, Step and Sweep
  pay their printed line with an unpressed seal, but
  their Enchflow line grows with every talisman truly
  sealed by your own hand at a rest site this run —
  4 Enchflow steps per sealing,
  counted up to 8, and only the rune click
  writes the ledger: choosing which talisman to
  seal, or reading the three runes and walking
  away, seals nothing, and a talisman that
  arrives pre-enchanted from a draft or the
  Shard Forge was never sealed by you and writes
  nothing,
  while Craft reads the upgraded talismans standing
  in the deck,
  Enchflow reads the sealing itself and never
  shrinks, even if the sealed talisman is
  later purged: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Enchflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Enchflow Sweep then
  **touches the seals**, gaining Block
  equal to your Enchflow and sealing
  nothing.
  The badge quotes it live (**ENCHFLOW +N**,
  or enchflow · unpressed seal) and the damage
  preview quotes the number; seal early and
  strike off the seals, knowing a fresh climb
  opens with an unpressed seal however enchanted the
  deck stands.
  The **Enchflow
  Heart** power pays draw 1 and +4 Block on any
  Enchflow play made after sealing 1 or more
  talismans.
- **Branchflow talismans**: a fork chosen
  is a weapon.
  Branchflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on an unforked road, but
  their Branchflow line grows with every talisman truly
  forked at the smith's brazier this run —
  4 Branchflow steps per forking,
  counted up to 8, and only the future click
  writes the ledger: reading the two futures and
  walking away forks nothing, and a talisman that
  arrives already forked was never forked by you and writes
  nothing,
  while Craft reads the upgraded talismans standing
  in the deck,
  Branchflow reads the forking itself and never
  shrinks, even if the forked talisman is
  later purged: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Branchflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Branchflow Sweep then
  **walks both roads**, gaining Block
  equal to your Branchflow and forking
  nothing.
  The badge quotes it live (**BRANCHFLOW +N**,
  or branchflow · unforked road) and the damage
  preview quotes the number; fork early and
  strike off the chosen future, knowing a fresh climb
  opens on an unforked road however forked the
  deck stands.
  The **Branchflow
  Heart** power pays draw 1 and +4 Block on any
  Branchflow play made after forking 1 or more
  talismans.
- **Forgeflow talismans**: shards melted
  are a weapon.
  Forgeflow Blade, Ward, Venom, Step and Sweep
  pay their printed line over a cold forge, but
  their Forgeflow line grows with every talisman truly
  forged from Soul Shards at the Shard Forge this run —
  4 Forgeflow steps per forging,
  counted up to 8, and only claiming a forged
  talisman writes the ledger: opening the forge and
  backing out keeps every shard and forges nothing, and a
  talisman that arrives already forged was never forged by you and writes
  nothing,
  while Shardborn reads the shards still
  carried,
  Forgeflow reads the forging itself and never
  shrinks, even if the forged talisman is
  later purged: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Forgeflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Forgeflow Sweep then
  **strikes the anvil**, gaining Block
  equal to your Forgeflow and forging
  nothing.
  The badge quotes it live (**FORGEFLOW +N**,
  or forgeflow · cold forge) and the damage
  preview quotes the number; forge early and
  strike off the anvil, knowing a fresh climb
  opens over a cold forge however many shards
  ride in the lantern.
  The **Forgeflow
  Heart** power pays draw 1 and +4 Block on any
  Forgeflow play made after forging 1 or more
  talismans.
- **Purgeflow talismans**: dead weight cut
  is a weapon.
  Purgeflow Blade, Ward, Venom, Step and Sweep
  pay their printed line over an unpurged deck, but
  their Purgeflow line grows with every talisman deliberately
  purged from the deck this run —
  4 Purgeflow steps per purge,
  counted up to 8, and only a purge paid at the Paper
  Shop, a talisman burned at the Blood Altar, or a curse
  fed to its flame writes the ledger: selling to the
  Peddler is a sale, not a purge, fusing belongs to
  Fuseflow, and a card taken by chance was never cut
  by your hand,
  while Lean reads the deck standing
  small,
  Purgeflow reads the cutting itself and never
  shrinks, even as the deck grows again: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Purgeflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Purgeflow Sweep then
  **washes clean**, gaining Block
  equal to your Purgeflow and purging
  nothing.
  The badge quotes it live (**PURGEFLOW +N**,
  or purgeflow · unpurged deck) and the damage
  preview quotes the number; cut early and
  strike off the cutting, knowing a fresh climb
  opens with an unpurged deck however lean it
  stands.
  The **Purgeflow
  Heart** power pays draw 1 and +4 Block on any
  Purgeflow play made after purging 1 or more
  talismans.
- **Sellflow talismans**: a talisman sold
  is a weapon.
  Sellflow Blade, Ward, Venom, Step and Sweep
  pay their printed line over an unsold blanket, but
  their Sellflow line grows with every talisman truly
  sold to the Wandering Peddler this run —
  4 Sellflow steps per sale,
  counted up to 8, and only his buy writes the
  ledger: purging is a cut, not a sale, and belongs to
  Purgeflow, buying from his blanket spends gold the
  other way, opening the sell picker and walking away
  sells nothing, and a rented talisman was never
  yours to sell,
  while Purse reads the gold standing in
  hand,
  Sellflow reads the selling itself and never
  shrinks, even after the coins are spent again: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Sellflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Sellflow Sweep then
  **counts the coins**, gaining Block
  equal to your Sellflow and selling
  nothing.
  The badge quotes it live (**SELLFLOW +N**,
  or sellflow · unsold blanket) and the damage
  preview quotes the number; sell your worst card early and
  strike off the coins, knowing a fresh climb
  opens on an unsold blanket however full the purse
  stands.
  The **Sellflow
  Heart** power pays draw 1 and +4 Block on any
  Sellflow play made after selling 1 or more
  talismans.
- **Restflow talismans**: a rest taken
  is a weapon.
  Restflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on an unrested climb, but
  their Restflow line grows with every rest truly
  taken at a rest site this run —
  4 Restflow steps per rest,
  counted up to 8, and only the Rest choice writes the
  ledger: smithing, fusing, enchanting, forging,
  inscribing and welding spend the same brazier on
  work, not rest, a potion, an event or a combat heal
  mends without resting, and the Keeper's Heart
  forbids the rest outright,
  while Mending reads HP closed in combat and
  Last Stand reads the HP still missing,
  Restflow reads the resting itself and never
  shrinks, even after the next wound opens: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Restflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Restflow Sweep then
  **banks the quiet**, gaining Block
  equal to your Restflow and resting
  nothing.
  The badge quotes it live (**RESTFLOW +N**,
  or restflow · unrested climb) and the damage
  preview quotes the number; take the brazier's quiet early and
  strike off the calm, knowing a fresh climb
  opens unrested however full the health
  stands.
  The **Restflow
  Heart** power pays draw 1 and +4 Block on any
  Restflow play made after resting 1 or more
  times.
- **Haggleflow talismans**: a discount won
  is a weapon.
  Haggleflow Blade, Ward, Venom, Step and Sweep
  pay their printed line off an unhaggled shelf, but
  their Haggleflow line grows with every haggle truly
  won at a Paper Shop this run —
  4 Haggleflow steps per smile,
  counted up to 8, and only the keeper's smile writes the
  ledger: a haggle that gives offence wins nothing, a
  second plea goes unheard, and buying, renting,
  restocking or credit spend gold the other way.
  While Purse reads the gold still held and
  Sellflow reads the talisman sold,
  Haggleflow reads the winning itself and never
  shrinks, even after the savings are spent: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Haggleflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Haggleflow Sweep then
  **pockets the difference**, gaining Block
  equal to your Haggleflow and haggling
  nothing.
  The badge quotes it live (**HAGGLEFLOW +N**,
  or haggleflow · unhaggled shelf) and the damage
  preview quotes the number; plead early and
  strike off the savings, knowing a fresh climb
  opens off an unhaggled shelf however full the purse
  stands.
  The **Haggleflow
  Heart** power pays draw 1 and +4 Block on any
  Haggleflow play made after winning 1 or more
  haggles.
- **Leaseflow talismans**: a lease signed
  is a weapon.
  Leaseflow Blade, Ward, Venom, Step and Sweep
  pay their printed line off an unleased shelf, but
  their Leaseflow line grows with every talisman truly
  rented from a Paper Shop this run —
  4 Leaseflow steps per key,
  counted up to 8, and only rentShelfCard writes the
  ledger: buying outright, buying a lease out,
  handing one back and browsing sign nothing.
  While Purse reads the gold still held and
  Haggleflow reads the discount won,
  Leaseflow reads the renting itself and never
  shrinks, even after the paper goes back: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Leaseflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Leaseflow Sweep then
  **counts the keys**, gaining Block
  equal to your Leaseflow and renting
  nothing.
  The badge quotes it live (**LEASEFLOW +N**,
  or leaseflow · unleased shelf) and the damage
  preview quotes the number; rent the answer early and
  strike off the lease, knowing a fresh climb
  opens off an unleased shelf however full the purse
  stands.
  The **Leaseflow
  Heart** power pays draw 1 and +4 Block on any
  Leaseflow play made after renting 1 or more
  talismans.
- **Buyflow talismans**: paper bought outright
  is a weapon.
  Buyflow Blade, Ward, Venom, Step and Sweep
  pay their printed line off an unbought shelf, but
  their Buyflow line grows with every talisman truly
  bought off a Paper Shop shelf this run —
  4 Buyflow steps per receipt,
  counted up to 8, and only buyShelfCard writes the
  ledger: renting, buying a lease out, the peddler's
  blanket, relics, potions and drafted rewards sign
  no receipt.
  While Purse reads the gold still held and
  Leaseflow reads the renting,
  Buyflow reads the buying itself and never
  shrinks, even after the paper is purged: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Buyflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Buyflow Sweep then
  **counts the receipts**, gaining Block
  equal to your Buyflow and buying
  nothing.
  The badge quotes it live (**BUYFLOW +N**,
  or buyflow · unbought shelf) and the damage
  preview quotes the number; buy the answer early and
  strike off the receipt, knowing a fresh climb
  opens off an unbought shelf however full the purse
  stands.
  The **Buyflow
  Heart** power pays draw 1 and +4 Block on any
  Buyflow play made after buying 1 or more
  talismans outright.
- **Draftflow talismans**: a talisman drafted
  is a weapon.
  Draftflow Blade, Ward, Venom, Step and Sweep
  pay their printed line off an undrafted reward, but
  their Draftflow line grows with every talisman truly
  drafted into the deck from a victory reward this run —
  2 Draftflow steps per pick,
  counted up to 8, and only draftRewardCard writes the
  ledger: skipping the reward, casing a card in the
  sideboard, buying, renting and relic drafts pick
  nothing.
  While Lean reads the small deck still standing and
  Buyflow reads the buying,
  Draftflow reads the drafting itself and never
  shrinks, even after the paper is purged: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Draftflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Draftflow Sweep then
  **fans the picks**, gaining Block
  equal to your Draftflow and drafting
  nothing.
  The badge quotes it live (**DRAFTFLOW +N**,
  or draftflow · undrafted reward) and the damage
  preview quotes the number; take the answer and
  strike off the pick, knowing a fresh climb
  opens off an undrafted reward however lean the deck
  stands.
  The **Draftflow
  Heart** power pays draw 1 and +4 Block on any
  Draftflow play made after drafting 2 or more
  talismans.
- **Skipflow talismans**: a reward refused
  is a weapon.
  Skipflow Blade, Ward, Venom, Step and Sweep
  pay their printed line off an unskipped reward, but
  their Skipflow line grows with every victory-reward
  draft truly skipped this run —
  2 Skipflow steps per refusal,
  counted up to 8, and only skipRewardDraft writes the
  ledger: drafting a card, casing one in the
  sideboard, skipping a relic for gold and walking
  away from other choices refuse nothing here.
  While Lean reads the small deck still standing and
  Draftflow reads the picks taken,
  Skipflow reads the refusal itself and never
  shrinks, even after later drafts fill the deck: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Skipflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Skipflow Sweep then
  **walks past the refused paper**, gaining Block
  equal to your Skipflow and skipping
  nothing.
  The badge quotes it live (**SKIPFLOW +N**,
  or skipflow · unskipped reward) and the damage
  preview quotes the number; refuse the wrong paper
  and strike off the refusal, knowing a fresh climb
  opens off an unskipped reward however lean the deck
  stands.
  The **Skipflow
  Heart** power pays draw 1 and +4 Block on any
  Skipflow play made after skipping 2 or more
  victory-reward drafts.
- **Caseflow talismans**: an answer set aside
  is a weapon.
  Caseflow Blade, Ward, Venom, Step and Sweep
  pay their printed line off an unopened case, but
  their Caseflow line grows with every talisman truly
  cased in the sideboard this run —
  3 Caseflow steps per casing,
  counted up to 8, and only caseDraftCard writes the
  ledger: drafting a card, skipping the reward,
  swapping the case on the map and a case already
  full case nothing here.
  While Cased reads the talismans still riding in
  the case and shrinks when one swaps back,
  Caseflow reads the casing itself and never
  shrinks, even after the case stands empty: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Caseflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Caseflow Sweep then
  **closes the lid**, gaining Block
  equal to your Caseflow and casing
  nothing.
  The badge quotes it live (**CASEFLOW +N**,
  or caseflow · unopened case) and the damage
  preview quotes the number; set the answer aside
  and strike off the casing, knowing a fresh climb
  opens off an unopened case however full the case
  stands.
  The **Caseflow
  Heart** power pays draw 1 and +4 Block on any
  Caseflow play made after casing 2 or more
  talismans.
- **Swapflow talismans**: the answer traded in
  is a weapon.
  Swapflow Blade, Ward, Venom, Step and Sweep
  pay their printed line off an unswapped case, but
  their Swapflow line grows with every sideboard
  swap truly made on the map this run —
  3 Swapflow steps per swap,
  counted up to 8, and only swapSideboard writes the
  ledger: casing a card, drafting, skipping and a
  refused swap swap nothing here.
  While Cased reads the talismans still riding in
  the case and Caseflow reads the casing,
  Swapflow reads the trading itself and never
  shrinks, even after the case stands empty: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Swapflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Swapflow Sweep then
  **trades places**, gaining Block
  equal to your Swapflow and swapping
  nothing.
  The badge quotes it live (**SWAPFLOW +N**,
  or swapflow · unswapped case) and the damage
  preview quotes the number; trade the answer in
  and strike off the trading, knowing a fresh climb
  opens off an unswapped case however full the case
  stands.
  The **Swapflow
  Heart** power pays draw 1 and +4 Block on any
  Swapflow play made after swapping the sideboard 2 or more
  times.
- **Refuseflow talismans**: the relic refused
  is a weapon.
  Refuseflow Blade, Ward, Venom, Step and Sweep
  pay their printed line off an unrefused draft, but
  their Refuseflow line grows with every relic
  draft truly skipped for its 40 gold this run —
  4 Refuseflow steps per refusal,
  counted up to 8, and only the skiprelic door writes the
  ledger: claiming a relic, skipping a card draft and
  refusing the boss hoard refuse nothing here.
  While Cabinet reads the relics standing on
  the shelf and Relicflow reads the taking,
  Refuseflow reads the refusing itself and never
  shrinks, even after the gold is spent: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Refuseflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Refuseflow Sweep then
  **weighs the refusal**, gaining Block
  equal to your Refuseflow and refusing
  nothing.
  The badge quotes it live (**REFUSEFLOW +N**,
  or refuseflow · unrefused draft) and the damage
  preview quotes the number; refuse the relic
  and strike off the refusing, knowing a fresh climb
  opens off an unrefused draft however full the shelf
  stands.
  The **Refuseflow
  Heart** power pays draw 1 and +4 Block on any
  Refuseflow play made after refusing 1 or more
  relic drafts.
- **Chestflow talismans**: the box opened
  is a weapon.
  Chestflow Blade, Ward, Venom, Step and Sweep
  pay their printed line off a sealed box, but
  their Chestflow line grows with every treasure
  box truly opened this run, quiet or breathing
  alike —
  4 Chestflow steps per box,
  counted up to 8, and only the Open the box door writes the
  ledger: leaving a box sealed, claiming the relic inside and
  skipping that draft open nothing here.
  While Relicflow reads the taking and
  Refuseflow reads the refusing,
  Chestflow reads the opening itself and never
  shrinks, even after the hoard is spent: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Chestflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Chestflow Sweep then
  **rattles the empty box**, gaining Block
  equal to your Chestflow and opening
  nothing.
  The badge quotes it live (**CHESTFLOW +N**,
  or chestflow · sealed box) and the damage
  preview quotes the number; open the box
  and strike off the opening, knowing a fresh climb
  opens off a sealed box however full the shelf
  stands.
  The **Chestflow
  Heart** power pays draw 1 and +4 Block on any
  Chestflow play made after opening 1 or more
  treasure boxes.
- **Pactflow talismans**: the contract signed
  is a weapon.
  Pactflow Blade, Ward, Venom, Step and Sweep
  pay their printed line off an unsigned soul, but
  their Pactflow line grows with every Soul
  Pact truly signed this run —
  4 Pactflow steps per pact,
  counted up to 8, and only signPact writes the
  ledger: refusing the contract, signing a Tower Decree and
  a pact merely standing sign nothing here.
  While Decree reads the laws standing,
  Pactflow reads the signing itself and never
  shrinks: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Pactflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Pactflow Sweep then
  **reads the fine print**, gaining Block
  equal to your Pactflow and signing
  nothing.
  The badge quotes it live (**PACTFLOW +N**,
  or pactflow · unsigned soul) and the damage
  preview quotes the number; sign the contract
  and strike off the signing, knowing a fresh climb
  opens off an unsigned soul however many laws
  stand.
  The **Pactflow
  Heart** power pays draw 1 and +4 Block on any
  Pactflow play made after signing 1 or more
  Soul Pacts.
- **Edictflow talismans**: the law proclaimed
  is a weapon.
  Edictflow Blade, Ward, Venom, Step and Sweep
  pay their printed line off an unposted stair, but
  their Edictflow line grows with every Tower
  Decree truly proclaimed this run —
  4 Edictflow steps per decree,
  counted up to 8, and only chooseDecree writes the
  ledger: signing a Soul Pact, refusing the contract and
  a decree merely standing proclaim nothing here.
  While Decree reads the laws standing,
  Edictflow reads the proclaiming itself and never
  shrinks: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Edictflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Edictflow Sweep then
  **proclaims the law aloud**, gaining Block
  equal to your Edictflow and posting no
  board.
  The badge quotes it live (**EDICTFLOW +N**,
  or edictflow · unposted stair) and the damage
  preview quotes the number; proclaim the law
  and strike off the proclaiming, knowing a fresh climb
  opens off an unposted stair however many contracts
  stand signed.
  The **Edictflow
  Heart** power pays draw 1 and +4 Block on any
  Edictflow play made after proclaiming 1 or more
  Tower Decrees.
- **Storyflow talismans**: the tale told
  is a weapon.
  Storyflow Blade, Ward, Venom, Step and Sweep
  pay their printed line off an untold tale, but
  their Storyflow line grows with every
  story-arc chapter choice truly made this run —
  2 Storyflow steps per choice,
  counted up to 8, and only the storyPanel choice
  writes the ledger: one-off event choices, signing
  a pact and a tale merely standing part-told tell
  nothing here.
  Storyflow reads the choosing itself and never
  shrinks: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Storyflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Storyflow Sweep then
  **tells the tale aloud**, gaining Block
  equal to your Storyflow and advancing no
  chapter.
  The badge quotes it live (**STORYFLOW +N**,
  or storyflow · untold tale) and the damage
  preview quotes the number; choose in the tale
  and strike off the choosing, knowing a fresh
  climb opens off an untold tale however far a
  tale stands part-told.
  The **Storyflow
  Heart** power pays draw 1 and +4 Block on any
  Storyflow play made after making 2 or more
  story choices.
- **Eventflow talismans**: the strange bargain
  struck is a weapon.
  Eventflow Blade, Ward, Venom, Step and Sweep
  pay their printed line off an unanswered room, but
  their Eventflow line grows with every
  one-off event choice truly made this run —
  2 Eventflow steps per choice,
  counted up to 8, and only the eventPanel choice
  writes the ledger: story-arc chapters, signing
  a pact, bidding at auction and an event merely
  standing unanswered bargain nothing here.
  Eventflow reads the answering itself and never
  shrinks: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Eventflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Eventflow Sweep then
  **walks the road not taken**, gaining Block
  equal to your Eventflow and answering no
  event.
  The badge quotes it live (**EVENTFLOW +N**,
  or eventflow · unanswered room) and the damage
  preview quotes the number; answer the strange
  room and strike off the answering, knowing a fresh
  climb opens off an unanswered room however many
  tales stand part-told.
  The **Eventflow
  Heart** power pays draw 1 and +4 Block on any
  Eventflow play made after answering 2 or more
  one-off events.
- **Auctionflow talismans**: the paddle
  raised is a weapon.
  Auctionflow Blade, Ward, Venom, Step and Sweep
  pay their printed line off a silent paddle, but
  their Auctionflow line grows with every
  bid truly raised at the Ghost Auction this run —
  2 Auctionflow steps per bid,
  counted up to 8, bluffs included, and only your
  own raise writes the ledger: the rival's
  answers, folding, winning the lot and gold
  merely held bid nothing here.
  Auctionflow reads the bidding itself and never
  shrinks: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Auctionflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Auctionflow Sweep then
  **hears the gavel**, gaining Block
  equal to your Auctionflow and dropping no
  hammer.
  The badge quotes it live (**AUCTIONFLOW +N**,
  or auctionflow · silent paddle) and the damage
  preview quotes the number; raise the paddle
  and strike off the bidding, knowing a fresh
  climb opens off a silent paddle however much
  gold stands in the purse.
  The **Auctionflow
  Heart** power pays draw 1 and +4 Block on any
  Auctionflow play made after raising 2 or more
  bids.
- **Creditflow talismans**: the name
  signed in the ledger is a weapon.
  Creditflow Blade, Ward, Venom, Step and Sweep
  pay their printed line off an unsigned ledger, but
  their Creditflow line grows with every
  gold of debt truly written when Paper Credit
  covers a shortfall this run —
  1 Creditflow step per 25 debt written,
  counted up to 8, and only debt truly
  written signs here: cash
  sales, arming credit without borrowing,
  repaying and interest write nothing here.
  Debtbound reads the debt still standing
  and shrinks as it is repaid; Creditflow reads
  the borrowing itself and never
  shrinks: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Creditflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Creditflow Sweep then
  **reads the ledger**, gaining Block
  equal to your Creditflow and borrowing
  nothing.
  The badge quotes it live (**CREDITFLOW +N**,
  or creditflow · unsigned ledger) and the damage
  preview quotes the number; sign the ledger
  and strike off the borrowing, knowing a fresh
  climb opens off an unsigned ledger however much
  debt stands repaid.
  The **Creditflow
  Heart** power pays draw 1 and +4 Block on any
  Creditflow play made after writing 50 or more
  debt.
- **Restockflow talismans**: the shelf
  turned over is a weapon.
  Restockflow Blade, Ward, Venom, Step and Sweep
  pay their printed line off an unturned shelf, but
  their Restockflow line grows with every
  Paper Shop shelf truly restocked this run —
  3 Restockflow steps per restock,
  counted up to 8, and only a shelf truly
  turned over writes the ledger: browsing,
  buying, renting, haggling and a restock
  refused for want of gold turn nothing here.
  Purse reads the gold still held
  and shrinks as it is spent; Restockflow reads
  the turning itself and never
  shrinks: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Restockflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Restockflow Sweep then
  **shuffles the shelf**, gaining Block
  equal to your Restockflow and restocking
  nothing.
  The badge quotes it live (**RESTOCKFLOW +N**,
  or restockflow · unturned shelf) and the damage
  preview quotes the number; turn the shelf over
  and strike off the turning, knowing a fresh
  climb opens off an unturned shelf however much
  gold stands in the purse.
  The **Restockflow
  Heart** power pays draw 1 and +4 Block on any
  Restockflow play made after restocking 2 or more
  shelves.
- **Bountyflow talismans**: the condition
  met is a weapon.
  Bountyflow Blade, Ward, Venom, Step and Sweep
  pay their printed line off an unclaimed board, but
  their Bountyflow line grows with every
  Bounty Board condition truly claimed at victory
  this run —
  2 Bountyflow steps per claim,
  counted up to 8, and only a condition truly
  claimed writes the ledger: a bounty merely
  posted, a condition that slipped away, the
  wanted poster and the nemesis bounty claim
  nothing here.
  Purse reads the gold still held
  and shrinks as it is spent; Bountyflow reads
  the claiming itself and never
  shrinks: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Bountyflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Bountyflow Sweep then
  **tears the poster down**, gaining Block
  equal to your Bountyflow and claiming
  nothing.
  The badge quotes it live (**BOUNTYFLOW +N**,
  or bountyflow · unclaimed board) and the damage
  preview quotes the number; meet the condition
  and strike off the claiming, knowing a fresh
  climb opens off an unclaimed board however much
  gold stands in the purse.
  The **Bountyflow
  Heart** power pays draw 1 and +4 Block on any
  Bountyflow play made after claiming 2 or more
  conditions.
- **Markflow talismans**: the room
  rewritten is a weapon.
  Markflow Blade, Ward, Venom, Step and Sweep
  pay their printed line off an unspent Mark, but
  their Markflow line grows with every
  future room truly rewritten by the Lantern Mark
  this run —
  8 Markflow steps per rewrite,
  counted up to 8, one Mark an act, and only a room truly
  rewritten writes the ledger: arming the Mark,
  keeping it, a rewrite refused and a room merely
  standing ahead rewrite nothing here.
  Roadflow reads the rooms walked; Markflow reads
  the rewriting itself and never
  shrinks: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Markflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Markflow Sweep then
  **reads the new road**, gaining Block
  equal to your Markflow and rewriting
  nothing.
  The badge quotes it live (**MARKFLOW +N**,
  or markflow · unspent mark) and the damage
  preview quotes the number; burn the Mark early
  and strike off the rewriting, knowing a fresh
  climb opens off an unspent Mark however bright
  the lantern stands.
  The **Markflow
  Heart** power pays draw 1 and +4 Block on any
  Markflow play made after rewriting 1 or more
  rooms.
- **Nemesisflow talismans**: the grudge
  settled is a weapon.
  Nemesisflow Blade, Ward, Venom, Step and Sweep
  pay their printed line off an unsettled grudge, but
  their Nemesisflow line grows with every
  Nemesis level truly settled — banished or
  bottled after it escaped and came back
  stronger — this run —
  4 Nemesisflow steps per level settled,
  counted up to 8, and only a Nemesis truly
  settled writes the ledger: a spirit merely
  fleeing, a Nemesis merely standing returned
  and an ordinary banish or bottle settle
  nothing here.
  Crownflow reads crowned victories; Nemesisflow
  reads the settling itself and never
  shrinks: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Nemesisflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Nemesisflow Sweep then
  **rests on the settled grudge**, gaining Block
  equal to your Nemesisflow and settling
  nothing.
  The badge quotes it live (**NEMESISFLOW +N**,
  or nemesisflow · unsettled grudge) and the damage
  preview quotes the number; let it flee, let
  it grow, then settle it and strike off the
  settling, knowing a fresh climb opens off
  an unsettled grudge however long it has
  hunted you.
  The **Nemesisflow
  Heart** power pays draw 1 and +4 Block on any
  Nemesisflow play made after settling 1 or more
  Nemesis levels.
- **Wantedflow talismans**: the poster
  claimed is a weapon.
  Wantedflow Blade, Ward, Venom, Step and Sweep
  pay their printed line off an unclaimed poster, but
  their Wantedflow line grows with every
  wanted poster truly claimed — the tower pins
  one poster on one elite room per act, and
  banishing that room pays the bounty over
  elite spoils — this run —
  8 Wantedflow steps per poster claimed,
  counted up to 8, and only a poster truly
  claimed writes the ledger: a poster merely
  pinned, an ordinary elite victory, a Bounty
  Board condition and the nemesis bounty
  claim nothing here.
  Bountyflow reads the conditions claimed;
  Wantedflow reads the poster itself and never
  shrinks: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Wantedflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Wantedflow Sweep then
  **tears the poster off the wall**, gaining Block
  equal to your Wantedflow and claiming
  nothing.
  The badge quotes it live (**WANTEDFLOW +N**,
  or wantedflow · unclaimed poster) and the damage
  preview quotes the number; detour to the
  pinned elite and strike off the claiming,
  knowing a fresh climb opens off an unclaimed
  poster however loud the tower pins it.
  The **Wantedflow
  Heart** power pays draw 1 and +4 Block on any
  Wantedflow play made after claiming 1 or more
  wanted posters.
- **Questflow talismans**: the errand
  finished is a weapon.
  Questflow Blade, Ward, Venom, Step and Sweep
  pay their printed line off an unfinished errand, but
  their Questflow line grows with every
  Hero's Errand stage truly completed —
  each climber carries a private errand
  in the verb their deck already speaks,
  two stages, rewards paid the moment a
  stage closes — this run —
  4 Questflow steps per stage completed,
  counted up to 8, and only a stage truly
  closing writes the ledger: progress merely
  standing short of the target, a stage merely
  standing complete from before and frozen trials
  complete nothing here.
  Questflow reads the closing itself and never
  shrinks: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Questflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Questflow Sweep then
  **ticks the errand off**, gaining Block
  equal to your Questflow and advancing
  nothing.
  The badge quotes it live (**QUESTFLOW +N**,
  or questflow · unfinished errand) and the damage
  preview quotes the number; finish the errand
  and strike off the closing, knowing a fresh
  climb opens off an unfinished errand
  however loudly the top bar counts it.
  The **Questflow
  Heart** power pays draw 1 and +4 Block on any
  Questflow play made after completing 1 or more
  Hero's Errand stages.
- **Blanketflow talismans**: paper
  bought off the road is a weapon.
  Blanketflow Blade, Ward, Venom, Step and Sweep
  pay their printed line off an unrolled blanket, but
  their Blanketflow line grows with every
  talisman truly bought off the Wandering
  Peddler's blanket this run —
  4 Blanketflow steps per blanket purchase,
  counted up to 8, and only his blanket
  sale writes the ledger: selling to him,
  buying off a Paper Shop shelf, renting and
  gold merely standing in hand buy nothing here.
  Blanketflow reads the road purchase itself and never
  shrinks: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Blanketflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Blanketflow Sweep then
  **shakes the blanket out**, gaining Block
  equal to your Blanketflow and buying
  nothing.
  The badge quotes it live (**BLANKETFLOW +N**,
  or blanketflow · unrolled blanket) and the damage
  preview quotes the number; buy his road paper
  and strike off the purchase,
  knowing a fresh climb opens off an unrolled
  blanket however full the purse stands.
  The **Blanketflow
  Heart** power pays draw 1 and +4 Block on any
  Blanketflow play made after buying 1 or more
  talismans off the Peddler's blanket.
- **Stairflow talismans**: the leap
  taken is a weapon.
  Stairflow Blade, Ward, Venom, Step and Sweep
  pay their printed line off an unleapt stair, but
  their Stairflow line grows with every
  Secret Stair truly leapt this run —
  8 Stairflow steps per leap,
  counted up to 8, and only the leap truly
  landed writes the ledger: taking the ordinary
  road, a guardian fight still unwon and floors
  merely standing above leap nothing here.
  Roadflow reads the rooms walked and the leap
  starves it; Stairflow reads the leap itself and never
  shrinks: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Stairflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Stairflow Sweep then
  **stands on the landing**, gaining Block
  equal to your Stairflow and leaping
  nowhere.
  The badge quotes it live (**STAIRFLOW +N**,
  or stairflow · unleapt stair) and the damage
  preview quotes the number; banish the guardian,
  take the leap and strike off the landing,
  knowing a fresh climb opens off an unleapt
  stair however high the floors above stand.
  The **Stairflow
  Heart** power pays draw 1 and +4 Block on any
  Stairflow play made after leaping 1 or more
  Secret Stairs.
- **Altarflow talismans**: the sacrifice
  made is a weapon.
  Altarflow Blade, Ward, Venom, Step and Sweep
  pay their printed line off an unbloodied basin, but
  their Altarflow line grows with every
  sacrifice truly made at the Blood Altar this run —
  4 Altarflow steps per sacrifice,
  counted up to 8, and only an offering truly
  made writes the ledger: walking away whole,
  a price merely read on the stone and HP
  merely missing offer nothing here.
  Purgeflow reads the cutting; Altarflow reads the offering
  itself and never shrinks: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Altarflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Altarflow Sweep then
  **kneels at the basin**, gaining Block
  equal to your Altarflow and offering
  nothing.
  The badge quotes it live (**ALTARFLOW +N**,
  or altarflow · unbloodied basin) and the damage
  preview quotes the number; pay the stone and strike off the offering,
  knowing a fresh climb opens off an unbloodied
  basin however much HP is missing.
  The **Altarflow
  Heart** power pays draw 1 and +4 Block on any
  Altarflow play made after making 1 or more
  sacrifices at the Blood Altar.
- **Echoflow talismans**: the echo
  answered is a weapon.
  Echoflow Blade, Ward, Venom, Step and Sweep
  pay their printed line off an unanswered echo, but
  their Echoflow line grows with every
  Fallen Echo truly answered this run — dueled and
  banished, or sat with and heard to its last lesson —
  4 Echoflow steps per answer,
  counted up to 8, and only an echo truly
  answered writes the ledger: leaving it in the dark,
  an echo merely standing in the room and a duel still
  unwon answer nothing here.
  Crownflow reads the crowned victory; Echoflow reads the answering
  itself and never shrinks: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Echoflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Echoflow Sweep then
  **answers in kind**, gaining Block
  equal to your Echoflow and hearing no
  lesson.
  The badge quotes it live (**ECHOFLOW +N**,
  or echoflow · unanswered echo) and the damage
  preview quotes the number; answer your echo and strike off the answer,
  knowing a fresh climb opens off an unanswered
  echo however long it stands in the room.
  The **Echoflow
  Heart** power pays draw 1 and +4 Block on any
  Echoflow play made after answering 1 or more
  Fallen Echoes.
- **Vowflow talismans**: the promise
  kept is a weapon.
  Vowflow Blade, Ward, Venom, Step and Sweep
  pay their printed line off an unkept promise, but
  their Vowflow line grows with every
  vow truly fulfilled this run —
  4 Vowflow steps per promise kept,
  counted up to 8, and only a vow truly
  fulfilled writes the ledger: a vow merely
  riding in the deck, progress standing
  short of its goal, a vow paused in the
  sideboard case and a mirror copy carrying
  no vow keep nothing here.
  The reward pays and the talisman burns
  away, but Vowflow reads the keeping
  itself and never shrinks: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Vowflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Vowflow Sweep then
  **stands on the kept word**, gaining Block
  equal to your Vowflow and promising
  nothing.
  The badge quotes it live (**VOWFLOW +N**,
  or vowflow · unkept promise) and the damage
  preview quotes the number; keep your word and strike off the keeping,
  knowing a fresh climb opens off an unkept
  promise however long it rides in the deck.
  The **Vowflow
  Heart** power pays draw 1 and +4 Block on any
  Vowflow play made after fulfilling 1 or more
  vows.
- **Evoflow talismans**: the form
  chosen is a weapon.
  Evoflow Blade, Ward, Venom, Step and Sweep
  pay their printed line off an unchosen form, but
  their Evoflow line grows with every
  talisman truly evolved this run —
  4 Evoflow steps per form chosen,
  counted up to 8, and only a form truly
  chosen writes the ledger: mastery kills
  standing at tier II, a form deferred to the
  next tier, an evolved talisman merely
  carried in from an earlier climb and a mirror
  copy of an evolved talisman choose nothing here.
  Evoflow reads the choosing
  itself and never shrinks: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Evoflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Evoflow Sweep then
  **sheds the old skin**, gaining Block
  equal to your Evoflow and evolving
  nothing.
  The badge quotes it live (**EVOFLOW +N**,
  or evoflow · unchosen form) and the damage
  preview quotes the number; let a veteran choose
  its form and strike off the choosing,
  knowing a fresh climb opens off an unchosen
  form however many kills stand at tier II.
  The **Evoflow
  Heart** power pays draw 1 and +4 Block on any
  Evoflow play made after evolving 1 or more
  talismans.
- **Dealflow talismans**: the second
  deal is a weapon.
  Dealflow Blade, Ward, Venom, Step and Sweep
  pay their printed line off a kept first hand, but
  their Dealflow line grows with every
  talisman truly shuffled back by the Second Deal
  this combat — 1 Dealflow step per talisman
  sent back,
  counted up to 8, and only the redeal
  writes the ledger: keeping the first hand,
  Paper Darts kept in hand, a sealed fate
  that forbids the redeal and every later
  draw deal nothing here.
  Dealflow reads the refusal
  itself and never shrinks this combat: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Dealflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Dealflow Sweep then
  **fans the fresh hand**, gaining Block
  equal to your Dealflow and redealing
  nothing.
  The badge quotes it live (**DEALFLOW +N**,
  or dealflow · kept first hand) and the damage
  preview quotes the number; refuse the first
  hand early and strike off the refusal,
  knowing a fresh fight opens off a kept
  first hand however full it stands.
  The **Dealflow
  Heart** power pays draw 1 and +4 Block on any
  Dealflow play made after shuffling back 4 or more
  talismans.
- **Bankflow talismans**: the ember
  saved is a weapon.
  Bankflow Blade, Ward, Venom, Step and Sweep
  pay their printed line off an empty bank, but
  their Bankflow line grows with every
  ember truly banked by the Ember Bank
  this combat — 4 Bankflow steps per ember
  saved,
  counted up to 8, and only the deposit
  writes the ledger: Energy merely held in
  the orb, a turn ended with 0–1 Energy and
  the payout ember lighting this turn bank
  nothing here.
  Bankflow reads the saving
  itself and never shrinks this combat: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Bankflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Bankflow Sweep then
  **draws on the savings**, gaining Block
  equal to your Bankflow and banking
  nothing.
  The badge quotes it live (**BANKFLOW +N**,
  or bankflow · empty bank) and the damage
  preview quotes the number; hold back 2+
  Energy at a turn's end and strike off the
  saving, knowing a fresh fight opens off an
  empty bank however full the orb stands.
  The **Bankflow
  Heart** power pays draw 1 and +4 Block on any
  Bankflow play made after banking 1 or more
  embers.
- **Earnflow talismans**: the gold
  earned is a weapon.
  Earnflow Blade, Ward, Venom, Step and Sweep
  pay their printed line off an unearned climb, but
  their Earnflow line grows with the gold of
  spoils truly earned this run — 1 Earnflow step
  per 40 gold earned,
  counted up to 8, and only spoils taken
  through the spoils door write the ledger: gold
  merely held in the purse, gold borrowed on
  paper credit and gold handed over a counter
  earn nothing here.
  Purse reads the gold still carried and shrinks
  as it is spent, Earnflow reads the earning
  itself and never shrinks this run: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Earnflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Earnflow Sweep then
  **counts the takings**, gaining Block
  equal to your Earnflow and earning
  nothing.
  The badge quotes it live (**EARNFLOW +N**,
  or earnflow · unearned climb) and the damage
  preview quotes the number; take the paying
  roads and strike off the takings, knowing a
  fresh climb opens unearned however full the
  purse stands.
  The **Earnflow
  Heart** power pays draw 1 and +4 Block on any
  Earnflow play made after earning 160 or more
  gold in spoils.
- **Spendflow talismans**: the gold
  spent is a weapon.
  Spendflow Blade, Ward, Venom, Step and Sweep
  pay their printed line off an unspent purse, but
  their Spendflow line grows with the cash truly
  handed over Paper Shop counters this run — 1
  Spendflow step per 40 gold spent in cash,
  counted up to 8, and only cash that leaves the
  purse at the counter writes the ledger: gold
  merely held in the purse, gold earned in
  spoils and the borrowed share of a credit sale
  spend nothing here.
  Purse reads the gold still carried and shrinks
  as it is spent, Earnflow reads the earning,
  Spendflow reads the spending itself and never
  shrinks this run: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Spendflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Spendflow Sweep then
  **turns out the empty purse**, gaining Block
  equal to your Spendflow and spending
  nothing.
  The badge quotes it live (**SPENDFLOW +N**,
  or spendflow · unspent purse) and the damage
  preview quotes the number; buy the answer
  early and strike off the spending, knowing a
  fresh climb opens unspent however full the
  purse stands.
  The **Spendflow
  Heart** power pays draw 1 and +4 Block on any
  Spendflow play made after spending 160 or more
  gold in cash at counters.
- **Repayflow talismans**: the debt
  repaid is a weapon.
  Repayflow Blade, Ward, Venom, Step and Sweep
  pay their printed line off an unrepaid ledger, but
  their Repayflow line grows with the Paper Credit
  debt truly repaid this run — 1
  Repayflow step per 25 gold repaid,
  counted up to 8, and only gold that truly clears
  the ledger writes it: repaid from the purse at a
  shop, or seized from spoils; borrowing, interest
  and the Collector's struck share repay nothing
  here.
  Debtbound reads the debt still owed and shrinks
  as it clears, Creditflow reads the borrowing,
  Repayflow reads the repayment itself and never
  shrinks this run: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Repayflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Repayflow Sweep then
  **stamps the receipt**, gaining Block
  equal to your Repayflow and repaying
  nothing.
  The badge quotes it live (**REPAYFLOW +N**,
  or repayflow · unrepaid ledger) and the damage
  preview quotes the number; borrow, then clear
  the ledger and strike off the repayment, knowing a
  fresh climb opens unrepaid however clear the
  ledger stands.
  The **Repayflow
  Heart** power pays draw 1 and +4 Block on any
  Repayflow play made after repaying 100 or more
  gold of debt.
- **Fusefire talismans**: the fuse
  already fired is a weapon.
  Fusefire Blade, Ward, Venom, Step and Sweep
  pay their printed line in an unfired room, but
  their Fusefire line grows with every fuse
  talisman truly fired this combat — 4
  Fusefire steps per detonation,
  counted up to 8, and only a fuse whose
  countdown runs out writes the ledger: lighting
  a fuse is a promise, a fuse still ticking has
  fired nothing, and a Venomflame detonation is
  a different fire.
  Litwick reads the fuses still lit and shrinks
  as they fire, Fusefire reads the firing itself
  and never shrinks this combat: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Fusefire and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Fusefire Sweep then
  **rides the aftershock**, gaining Block
  equal to your Fusefire and firing
  nothing.
  The badge quotes it live (**FUSEFIRE +N**,
  or fusefire · unfired room) and the damage
  preview quotes the number; light the fuses
  early, let them fire, then strike off the
  aftershock, knowing a fresh fight opens
  unfired however many fuses stand lit.
  The **Fusefire
  Heart** power pays draw 1 and +4 Block on any
  Fusefire play made after 1 or more
  fuses have fired.
- **Shardflow talismans**: the shards
  already taken are a weapon.
  Shardflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on an untaken climb, but
  their Shardflow line grows with every Soul
  Shard truly left by a banished or bottled
  spirit this run — 1
  Shardflow step per shard taken,
  counted up to 8, and only gainShards
  writes the ledger: shards merely carried
  take nothing, shards handed over by an
  event take nothing, and shards spent at
  the forge take nothing.
  Soul Shard talismans read the shards still
  held and shrink as they forge, Shardflow
  reads the taking itself and never shrinks
  this run: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Shardflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Shardflow Sweep then
  **counts the shards**, gaining Block
  equal to your Shardflow and taking
  nothing.
  The badge quotes it live (**SHARDFLOW +N**,
  or shardflow · untaken climb) and the damage
  preview quotes the number; banish and
  bottle early, then strike off the
  taking, knowing a fresh climb opens
  untaken however full the purse stands.
  The **Shardflow
  Heart** power pays draw 1 and +4 Block on any
  Shardflow play made after taking 4 or more
  Soul Shards.
  Oilgain Blade, Ward, Venom, Step and Sweep
  pay their printed line on an unpoured climb, but
  their Oilgain line grows with every bottle of
  Lantern Oil truly gained this run — 2
  Oilgain steps per bottle gained,
  counted up to 8, and only gainOil
  writes the ledger, only for the share that
  truly lands: oil merely held
  gains nothing, oil burned on arts
  gains nothing, and oil spilled off a
  full reserve gains nothing.
  Brimful reads the reserve still
  riding and dims as it burns, Oilflow
  reads the burning, Oilgain
  reads the pouring itself and never shrinks
  this run: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Oilgain and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Oilgain Sweep then
  **raises the flask**, gaining Block
  equal to your Oilgain and pouring
  nothing.
  The badge quotes it live (**OILGAIN +N**,
  or oilgain · unpoured climb) and the damage
  preview quotes the number; earn the
  oil first, then strike off the
  pouring, knowing a fresh climb opens
  unpoured however full the reserve stands.
  The **Oilgain
  Heart** power pays draw 1 and +4 Block on any
  Oilgain play made after gaining 2 or more
  bottles.
  Vialgain Blade, Ward, Venom, Step and Sweep
  pay their printed line on an unbottled climb, but
  their Vialgain line grows with every elixir
  truly gained into the belt this run — 2
  Vialgain steps per bottle belted,
  counted up to 8, and only gainPotion
  writes the ledger, only when the bottle
  truly lands: an elixir sold off a
  full belt gains nothing, elixirs merely
  riding gain nothing, and brewing or
  drinking gains nothing.
  Apothecary reads the belt still
  riding and dims as it empties, Quaff
  reads the drinking, Brewflow reads
  the brewing, Vialgain
  reads the belting itself and never shrinks
  this run: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Vialgain and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Vialgain Sweep then
  **raises the belt**, gaining Block
  equal to your Vialgain and belting
  nothing.
  The badge quotes it live (**VIALGAIN +N**,
  or vialgain · unbottled climb) and the damage
  preview quotes the number; belt the
  elixirs first, then strike off the
  belting, knowing a fresh climb opens
  unbottled however full the belt stands.
  The **Vialgain
  Heart** power pays draw 1 and +4 Block on any
  Vialgain play made after gaining 2 or more
  elixirs.
  Buyoutflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on an undeeded climb, but
  their Buyoutflow line grows with every rented
  talisman truly bought out this run — 4
  Buyoutflow steps per deed signed,
  counted up to 8, and only buyoutRentals
  writes the ledger, only when the price
  truly lands: renting the paper gains
  nothing, buying outright gains nothing,
  and handing a lease back or a buyout
  the purse cannot cover gains nothing.
  Leaseflow reads the signing, Buyflow
  reads the outright receipt, Buyoutflow
  reads the committing itself and never shrinks
  this run: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Buyoutflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Buyoutflow Sweep then
  **tears the lease**, gaining Block
  equal to your Buyoutflow and buying
  nothing out.
  The badge quotes it live (**BUYOUTFLOW +N**,
  or buyoutflow · undeeded climb) and the damage
  preview quotes the number; rent, then
  commit, then strike off the deed,
  knowing a fresh climb opens
  undeeded however fine the rented paper stands.
  The **Buyoutflow
  Heart** power pays draw 1 and +4 Block on any
  Buyoutflow play made after buying out 1 or more
  rented talismans.
  Gateflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on an ungated climb, but
  their Gateflow line grows with every race gate
  truly beaten to this run — 3
  Gateflow steps per gate won,
  counted up to 8, and only raceOnEnter
  writes the ledger, only when you reach a
  gate before the rival: leading the rival
  gates nothing, a gate the rival claimed
  first gates nothing, and a speedrun split
  gates nothing.
  Pace reads the lead still standing and
  shrinks as the rival climbs, Gateflow
  reads the winning itself and never shrinks
  this run: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 3+
  Gateflow and +1 Energy at 6, +1 damage to
  ALL per 2 steps — and Gateflow Sweep then
  **plants the flag**, gaining Block
  equal to your Gateflow and winning
  no gate.
  The badge quotes it live (**GATEFLOW +N**,
  or gateflow · ungated climb) and the damage
  preview quotes the number; race the rival
  to floors 5, 10 and 15, then strike off the
  winning, knowing a fresh climb opens
  ungated however far ahead you stand.
  The **Gateflow
  Heart** power pays draw 1 and +4 Block on any
  Gateflow play made after winning 1 or more
  race gates.
  Riteflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on an unrited climb, but
  their Riteflow line grows with every Trinity Rite
  truly completed this run — 4
  Riteflow steps per rite completed,
  counted up to 8, and only lightRite
  writes the ledger, only when the third
  distinct type closes the rite: lighting one
  or two types completes nothing, repeating a
  lit type completes nothing, and a rite
  standing two-thirds lit completes nothing.
  Chorus reads the voices sung this combat and
  Harmony the schools, Riteflow
  reads the completing itself and never shrinks
  this run: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Riteflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Riteflow Sweep then
  **rings the three bells**, gaining Block
  equal to your Riteflow and completing
  no rite.
  The badge quotes it live (**RITEFLOW +N**,
  or riteflow · unrited climb) and the damage
  preview quotes the number; sequence attack,
  skill and power to close the rite, then strike
  off the completing, knowing a fresh climb opens
  unrited however many types stand lit.
  The **Riteflow
  Heart** power pays draw 1 and +4 Block on any
  Riteflow play made after completing 1 or more
  Trinity Rites.
  Tollflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on an untolled climb, but
  their Tollflow line grows with every Midnight Toll
  truly rung over you this run — 2
  Tollflow steps per toll endured,
  counted up to 8, and only applyMidnightToll
  writes the ledger, only when the bell truly rings
  from turn 9: turns survived before the bell toll
  nothing, Strength standing on spirits tolls
  nothing, and a toll merely warned of tolls
  nothing. Patience reads the turns survived and
  Tyrant their Strength, Tollflow
  reads the enduring itself and never shrinks
  this run: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Tollflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Tollflow Sweep then
  **stands under the bell**, gaining Block
  equal to your Tollflow and ringing
  no toll.
  The badge quotes it live (**TOLLFLOW +N**,
  or tollflow · untolled climb) and the damage
  preview quotes the number; let a fight drag past
  turn 9 and take the bell, then strike under it,
  knowing a fresh climb opens
  untolled however strong the spirits stand.
  The **Tollflow
  Heart** power pays draw 1 and +4 Block on any
  Tollflow play made after enduring 2 or more
  Midnight Tolls.
  Chainflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on an unrung climb, but
  their Chainflow line grows with every Echo Chain
  truly rung this run — 4
  Chainflow steps per chain rung,
  counted up to 8, and only ringEcho
  writes the ledger, only when three of one type
  truly ring: one or two of a type standing chains
  nothing, a chain broken by another type chains
  nothing, and the Trinity Rite completed chains
  nothing. Riteflow reads variety completed,
  Chainflow
  reads sameness itself and never shrinks
  this run: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Chainflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Chainflow Sweep then
  **answers the bell**, gaining Block
  equal to your Chainflow and ringing
  no chain.
  The badge quotes it live (**CHAINFLOW +N**,
  or chainflow · unrung climb) and the damage
  preview quotes the number; play three of one type
  to ring the bell, then strike off the ringing,
  knowing a fresh climb opens
  unrung however many types stand lit.
  The **Chainflow
  Heart** power pays draw 1 and +4 Block on any
  Chainflow play made after ringing 1 or more
  Echo Chains.
  Bondflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on an unsung climb, but
  their Bondflow line grows with every Twin Bond
  truly sung this run — 4
  Bondflow steps per bond sung,
  counted up to 8, and only checkBond
  writes the ledger, only when both halves
  truly sing in one turn: one half standing alone sings
  nothing, a partner merely in hand sings
  nothing, and a bond already fired this turn sings
  nothing. The thread pays its own effect,
  Bondflow
  reads the singing itself and never shrinks
  this run: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Bondflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Bondflow Sweep then
  **pulls the thread taut**, gaining Block
  equal to your Bondflow and singing
  no bond.
  The badge quotes it live (**BONDFLOW +N**,
  or bondflow · unsung climb) and the damage
  preview quotes the number; play both halves
  in one turn to sing the thread, then strike off
  the singing, knowing a fresh climb opens
  unsung however many halves stand in hand.
  The **Bondflow
  Heart** power pays draw 1 and +4 Block on any
  Bondflow play made after singing 1 or more
  Twin Bonds.
  Phaseflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on an unturned climb, but
  their Phaseflow line grows with every boss phase
  truly turned this run — 4
  Phaseflow steps per phase turned,
  counted up to 8, and only bossPhaseCheck
  writes the ledger, only when the Gate Warden
  cracks open or the Lantern Keeper goes dark or
  spends his last wick: a boss merely standing
  enraged turns nothing, an ordinary spirit below
  half turns nothing, and a threshold not yet
  crossed turns nothing. The phase pays its own
  fury,
  Phaseflow
  reads the turning itself and never shrinks
  this run: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Phaseflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Phaseflow Sweep then
  **stands in the turned light**, gaining Block
  equal to your Phaseflow and turning
  no phase.
  The badge quotes it live (**PHASEFLOW +N**,
  or phaseflow · unturned climb) and the damage
  preview quotes the number; push the Warden and
  the Keeper past their thresholds, then strike
  off the turning, knowing a fresh climb opens
  unturned however enraged the boss stands.
  The **Phaseflow
  Heart** power pays draw 1 and +4 Block on any
  Phaseflow play made after turning 1 or more
  boss phases.
  Trickflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on an untricked climb, but
  their Trickflow line grows with every spirit trick
  truly landed on you this run — 3
  Trickflow steps per trick suffered,
  counted up to 8, and only the enemy trick branch
  writes the ledger, only when the trick truly
  lands: gold actually stolen, a curse actually
  sown, an ally actually mended, the lantern
  actually dimmed or charge actually drunk. A trick
  merely telegraphed suffers nothing, a schemer
  merely whispering suffers nothing, and a trick
  that takes nothing suffers nothing. Scheme reads
  the whisper still standing,
  Trickflow
  reads the suffering itself and never shrinks
  this run: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 3+
  Trickflow and +1 Energy at 6, +1 damage to
  ALL per 2 steps — and Trickflow Sweep then
  **pockets the lesson**, gaining Block
  equal to your Trickflow and suffering
  no trick.
  The badge quotes it live (**TRICKFLOW +N**,
  or trickflow · untricked climb) and the damage
  preview quotes the number; let a thief steal, a
  sower curse or a moth drink, then strike
  off the lesson, knowing a fresh climb opens
  untricked however loudly the room whispers.
  The **Trickflow
  Heart** power pays draw 1 and +4 Block on any
  Trickflow play made after suffering 2 or more
  spirit tricks.
  Splitflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on an untorn climb, but
  their Splitflow line grows with every Paper Twin
  truly torn in two this run — 4
  Splitflow steps per tearing,
  counted up to 8, and only splitTwin
  writes the ledger, only when the seam truly
  tears into two Torn Twins. A Twin
  merely standing tears nothing, a Twin bottled
  whole tears nothing, a Torn Twin banished tears
  nothing, and a room too crowded to tear tears
  nothing. Throng reads
  the crowd still standing,
  Splitflow
  reads the tearing itself and never shrinks
  this run: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Splitflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Splitflow Sweep then
  **stands on the seam**, gaining Block
  equal to your Splitflow and tearing
  no paper.
  The badge quotes it live (**SPLITFLOW +N**,
  or splitflow · untorn climb) and the damage
  preview quotes the number; banish the whole
  instead of bottling it, then strike
  off the seam, knowing a fresh climb opens
  untorn however many sisters stand in the room.
  The **Splitflow
  Heart** power pays draw 1 and +4 Block on any
  Splitflow play made after tearing 1 or more
  Paper Twins in two.
  Mimicflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on an unbitten climb, but
  their Mimicflow line grows with every Treasure
  Mimic truly unmasked this run — 8
  Mimicflow steps per unmasking,
  counted up to 8, and only opening a breathing
  box writes the ledger, only when the teeth
  truly show. A box left sealed unmasks nothing,
  a quiet box unmasks nothing, a mimic merely
  standing unmasks nothing, and a mimic banished
  unmasks nothing. Chestflow reads
  boxes opened, Crownflow reads the crowned
  victory, Mimicflow
  reads the unmasking itself and never shrinks
  this run: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Mimicflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Mimicflow Sweep then
  **grins back**, gaining Block
  equal to your Mimicflow and unmasking
  nothing.
  The badge quotes it live (**MIMICFLOW +N**,
  or mimicflow · unbitten climb) and the damage
  preview quotes the number; open the breathing
  box instead of leaving it sealed, then strike
  off the teeth, knowing a fresh climb opens
  unbitten however many boxes stand ahead.
  The **Mimicflow
  Heart** power pays draw 1 and +4 Block on any
  Mimicflow play made after unmasking 1 or more
  Treasure Mimics.
  Collectorflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on an unstruck climb, but
  their Collectorflow line grows with the gold of
  debt the Debt Collector truly struck from your
  ledger this run — 1
  Collectorflow step per 25 gold struck,
  counted up to 8, and only banishing or bottling
  the Collector writes the ledger, only when the
  struck share truly leaves it. Debt merely owed
  strikes nothing, the Collector merely standing
  strikes nothing, and borrowing, interest and
  honest repayment strike nothing. Debtbound reads
  the debt still owed, Repayflow reads the
  repayment, Collectorflow
  reads the striking itself and never shrinks
  this run: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Collectorflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Collectorflow Sweep then
  **closes the book**, gaining Block
  equal to your Collectorflow and striking
  no debt.
  The badge quotes it live (**COLLECTORFLOW +N**,
  or collectorflow · unstruck climb) and the damage
  preview quotes the number; let the ledger age
  until the Collector calls, banish or bottle it,
  then strike off the striking, knowing a fresh
  climb opens unstruck however much you owe.
  The **Collectorflow
  Heart** power pays draw 1 and +4 Block on any
  Collectorflow play made after 100 or more gold
  of debt has been struck.
  Gradeflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on an ungraded climb, but
  their Gradeflow line grows with the S and A
  battle grades truly earned this run — 2
  Gradeflow steps per grade,
  counted up to 8, and only the graded victory
  writes the ledger, only when the grade truly
  lands S or A. A B, C or D win
  earns nothing, a flawless streak merely standing
  earns nothing, and a grade merely hoped for
  earns nothing. Flawless reads
  the streak still standing, Gradeflow reads
  the grades themselves and never shrinks
  this run: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Gradeflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Gradeflow Sweep then
  **holds up the report card**, gaining Block
  equal to your Gradeflow and grading
  nothing.
  The badge quotes it live (**GRADEFLOW +N**,
  or gradeflow · ungraded climb) and the damage
  preview quotes the number; win untouched and
  fast, then strike off the report card, knowing
  a fresh climb opens ungraded however clean the
  streak stands.
  The **Gradeflow
  Heart** power pays draw 1 and +4 Block on any
  Gradeflow play made after earning 2 or more
  S or A battle grades.
  Victoryflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on a winless climb, but
  their Victoryflow line grows with the battles
  truly won this run — 1
  Victoryflow step per victory,
  counted up to 8, and only combatVictory
  writes the ledger, every victory S or D,
  ordinary or crowned. Spirits merely
  banished mid-fight win nothing, a flawless
  streak merely standing wins nothing, and a
  grade merely hoped for wins nothing. Tally
  reads the banished, Crownflow the crowned,
  Gradeflow the grades; Victoryflow reads
  the winning itself and never shrinks
  this run: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Victoryflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Victoryflow Sweep then
  **raises the banner**, gaining Block
  equal to your Victoryflow and winning
  nothing.
  The badge quotes it live (**VICTORYFLOW +N**,
  or victoryflow · winless climb) and the damage
  preview quotes the number; take the fighting
  road, then strike under the banner, knowing
  a fresh climb opens winless however many
  spirits stand banished.
  The **Victoryflow
  Heart** power pays draw 1 and +4 Block on any
  Victoryflow play made after winning 4 or more
  battles.
  Comboflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on an unflared climb, but
  their Comboflow line grows with the combo flares
  truly struck this run — 2
  Comboflow steps per flare,
  counted up to 8, and only an Attack landing as
  every fourth talisman of the turn writes the
  ledger, when the +4 combo bonus truly rides its
  damage. A combo merely standing at three strikes
  nothing, a Skill or Power landing fourth strikes
  nothing, and a flare merely hoped for strikes
  nothing. Crescendo
  reads the talismans already played this turn,
  Chorus the distinct voices sung; Comboflow reads
  the flare itself and never shrinks
  this run: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Comboflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Comboflow Sweep then
  **rides the aftershock**, gaining Block
  equal to your Comboflow and striking no flare.
  The badge quotes it live (**COMBOFLOW +N**,
  or comboflow · unflared climb) and the damage
  preview quotes the number; pad the turn so an
  Attack lands fourth, then strike off the flare,
  knowing a fresh climb opens unflared however high
  the combo stands.
  The **Comboflow
  Heart** power pays draw 1 and +4 Block on any
  Comboflow play made after striking 2 or more
  combo flares.
  Baneflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on an unmarked climb, but
  their Baneflow line grows with the spirits
  truly struck through their bane this run — 2
  Baneflow steps per spirit,
  counted up to 8, once per spirit per play, and
  only an Attack whose school truly matches the
  spirit's bane writes the
  ledger, when the +50% truly rides its
  damage. A bane merely shown strikes
  nothing, a wrong-school hit strikes
  nothing, and a Skill or Power aimed at the
  weakness strikes nothing. The bane chip
  reads the weakness standing; Baneflow reads
  the striking itself and never shrinks
  this run: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Baneflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Baneflow Sweep then
  **rests on the marked weakness**, gaining Block
  equal to your Baneflow.
  The badge quotes it live (**BANEFLOW +N**,
  or baneflow · unmarked climb) and the damage
  preview quotes the number; aim the matching
  school at the marked weakness, then strike
  off the striking, knowing a fresh climb opens
  unmarked however many banes stand shown.
  The **Baneflow
  Heart** power pays draw 1 and +4 Block on any
  Baneflow play made after striking 2 or more
  spirits through their bane.
  Rareflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on an unplayed-rarity
  climb, but their Rareflow line grows with
  the rare talismans truly played this run — 2
  Rareflow steps per rare,
  counted up to 8, and only a rare truly
  played writes the ledger. A rare merely
  drafted, bought, cased or standing in hand
  or deck writes nothing, a common or
  uncommon play writes nothing, and an
  ephemeral mirror copy of a rare writes
  nothing. The rarity gem reads the paper
  standing; Rareflow reads the playing itself
  and never shrinks this run: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Rareflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Rareflow Sweep then
  **shows the gem**, gaining Block equal to
  your Rareflow and playing no rare.
  The badge quotes it live (**RAREFLOW +N**,
  or rareflow · unplayed rarity) and the damage
  preview quotes the number; draft the rares
  and actually play them, then strike off the
  gem, knowing a fresh climb opens unplayed
  however rare the deck stands.
  The **Rareflow
  Heart** power pays draw 1 and +4 Block on any
  Rareflow play made after playing 2 or more
  rare talismans.
  Temperflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on an untempered
  climb, but their Temperflow line grows with
  the upgraded talismans truly played this
  run — 2 Temperflow steps per upgraded
  talisman, counted up to 8, and only an
  upgraded talisman truly played writes the
  ledger. Upgraded paper merely standing in
  hand, deck or sideboard writes nothing, an
  unupgraded play writes nothing, and an
  ephemeral mirror copy of upgraded paper
  writes nothing. Craft reads the upgrades
  standing; Temperflow reads the striking
  itself and never shrinks this run: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Temperflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Temperflow Sweep then
  **rests on the temper**, gaining Block equal
  to your Temperflow and tempering nothing.
  The badge quotes it live (**TEMPERFLOW +N**,
  or temperflow · untempered climb) and the
  damage preview quotes the number; smith the
  paper and actually play it, then strike off
  the temper, knowing a fresh climb opens
  untempered however upgraded the deck stands.
  The **Temperflow
  Heart** power pays draw 1 and +4 Block on any
  Temperflow play made after playing 2 or more
  upgraded talismans.
  Foilflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on a matte
  climb, but their Foilflow line grows with
  the foil talismans truly played this
  run — 2 Foilflow steps per foil
  talisman, counted up to 8, and only a
  foil talisman truly played writes the
  ledger. Foil paper merely standing in
  hand, deck or sideboard writes nothing, a
  matte play writes nothing, and an
  ephemeral mirror copy of foil paper
  writes nothing. Gleam reads the foil
  standing; Foilflow reads the playing
  itself and never shrinks this run: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Foilflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Foilflow Sweep then
  **turns the leaf outward**, gaining Block equal
  to your Foilflow and playing no foil.
  The badge quotes it live (**FOILFLOW +N**,
  or foilflow · matte climb) and the damage
  preview quotes the number; draft the gilded
  paper and actually play it, then strike off
  the leaf, knowing a fresh climb opens matte
  however gilded the deck stands.
  The **Foilflow
  Heart** power pays draw 1 and +4 Block on any
  Foilflow play made after playing 2 or more
  foil talismans.
  Runeflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on an unsealed
  climb, but their Runeflow line grows with
  the enchanted talismans truly played this
  run — 2 Runeflow steps per enchanted
  talisman, counted up to 8, and only an
  enchanted talisman truly played writes the
  ledger. Enchanted paper merely standing in
  hand, deck or sideboard writes nothing, an
  unenchanted play writes nothing, and an
  ephemeral mirror copy of enchanted paper
  writes nothing. Enchflow reads the sealing
  by your own hand; Runeflow reads the playing
  itself, however the seal arrived, and never
  shrinks this run: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Runeflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Runeflow Sweep then
  **reads the seals aloud**, gaining Block equal
  to your Runeflow and playing no enchanted
  talisman.
  The badge quotes it live (**RUNEFLOW +N**,
  or runeflow · unsealed climb) and the
  damage preview quotes the number; seal the
  paper and actually play it, then strike off
  the seal, knowing a fresh climb opens
  unsealed however enchanted the deck stands.
  The **Runeflow
  Heart** power pays draw 1 and +4 Block on any
  Runeflow play made after playing 2 or more
  enchanted talismans.
  Pathflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on an unwalked
  climb, but their Pathflow line grows with
  the branched talismans truly played this
  run — 2 Pathflow steps per branched
  talisman, counted up to 8, and only a
  branched talisman truly played writes the
  ledger. Branched paper merely standing in
  hand, deck or sideboard writes nothing, an
  unbranched play writes nothing, and an
  ephemeral mirror copy of branched paper
  writes nothing. Branchflow reads the forking
  by your own hand; Pathflow reads the walking
  itself, whichever road was taken, and never
  shrinks this run: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Pathflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Pathflow Sweep then
  **walks the road back**, gaining Block equal
  to your Pathflow and playing no branched
  talisman.
  The badge quotes it live (**PATHFLOW +N**,
  or pathflow · unwalked climb) and the
  damage preview quotes the number; fork the
  paper and actually play it, then strike off
  the road, knowing a fresh climb opens
  unwalked however branched the deck stands.
  The **Pathflow
  Heart** power pays draw 1 and +4 Block on any
  Pathflow play made after playing 2 or more
  branched talismans.
  Apexflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on an unevolved
  climb, but their Apexflow line grows with
  the evolved talismans truly played this
  run — 2 Apexflow steps per evolved
  talisman, counted up to 8, and only an
  evolved talisman truly played writes the
  ledger. Evolved paper merely standing in
  hand, deck or sideboard writes nothing, an
  unevolved play writes nothing, and an
  ephemeral mirror copy of evolved paper
  writes nothing. Evoflow reads the evolving
  by your own hand; Apexflow reads the playing
  itself, whichever form was taken, and never
  shrinks this run: +1 damage
  per step, +1 Block per step, printed Poison
  plus +1 Poison per 2 steps, draw 1 more at 4+
  Apexflow and +1 Energy at 8, +1 damage to
  ALL per 2 steps — and Apexflow Sweep then
  **stands on the summit**, gaining Block equal
  to your Apexflow and playing no evolved
  talisman.
  The badge quotes it live (**APEXFLOW +N**,
  or apexflow · unevolved climb) and the
  damage preview quotes the number; evolve the
  paper and actually play it, then strike off
  the summit, knowing a fresh climb opens
  unevolved however evolved the deck stands.
  The **Apexflow
  Heart** power pays draw 1 and +4 Block on any
  Apexflow play made after playing 2 or more
  evolved talismans.
  Flipflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on an unturned
  climb, but their Flipflow line grows with
  the back faces of two-faced talismans truly
  played this run — 2 Flipflow steps per
  back face, counted up to 8, and only a
  back face truly played writes the
  ledger. A back face merely standing in
  hand, deck or sideboard writes nothing, a
  front-face play writes nothing, and an
  ephemeral mirror copy of a back face
  writes nothing. Flipflow reads the turned
  face played itself and never shrinks this
  run: +1 damage per step, +1 Block per
  step, printed Poison plus +1 Poison per
  2 steps, draw 1 more at 4+ Flipflow and
  +1 Energy at 8, +1 damage to ALL per 2
  steps — and Flipflow Sweep then
  **shows the other face**, gaining Block
  equal to your Flipflow and playing no
  back face. The badge quotes it live
  (**FLIPFLOW +N**, or flipflow · unturned
  climb) and the damage preview quotes the
  number; turn the paper and actually play
  its other face, then strike off it,
  knowing a fresh climb opens unturned
  however two-faced the deck stands. The
  **Flipflow Heart** power pays draw 1 and
  +4 Block on any Flipflow play made after
  playing 2 or more back faces.
  Scriptflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on an unwritten
  climb, but their Scriptflow line grows with
  the inscribed talismans truly
  played this run — 2 Scriptflow steps per
  inscribed talisman, counted up to 8, and only an
  inscribed talisman truly played writes the
  ledger. Authored paper merely standing in
  hand, deck or sideboard writes nothing, an
  ordinary play writes nothing, and an
  ephemeral mirror copy of authored paper
  writes nothing. Scriptflow reads the authored
  paper played itself and never shrinks this
  run: +1 damage per step, +1 Block per
  step, printed Poison plus +1 Poison per
  2 steps, draw 1 more at 4+ Scriptflow and
  +1 Energy at 8, +1 damage to ALL per 2
  steps — and Scriptflow Sweep then
  **reads the draft aloud**, gaining Block
  equal to your Scriptflow and playing no
  inscribed talisman. The badge quotes it live
  (**SCRIPTFLOW +N**, or scriptflow · unwritten
  climb) and the damage preview quotes the
  number; author the paper and actually play
  it, then strike off the draft, knowing a
  fresh climb opens unwritten however
  inscribed the deck stands. The
  **Scriptflow Heart** power pays draw 1 and
  +4 Block on any Scriptflow play made after
  playing 2 or more inscribed talismans.
  Oathflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on an unsworn
  climb, but their Oathflow line grows with
  the vow talismans truly
  played this run — 2 Oathflow steps per
  vow talisman, counted up to 8, and only a
  vow talisman truly played writes the
  ledger. Sworn paper merely standing in
  hand, deck or sideboard writes nothing, an
  unsworn play writes nothing, and an
  ephemeral mirror copy of sworn paper
  writes nothing. Oathflow reads the sworn
  paper played itself and never shrinks this
  run: +1 damage per step, +1 Block per
  step, printed Poison plus +1 Poison per
  2 steps, draw 1 more at 4+ Oathflow and
  +1 Energy at 8, +1 damage to ALL per 2
  steps — and Oathflow Sweep then
  **swears it again**, gaining Block
  equal to your Oathflow and playing no
  vow talisman. The badge quotes it live
  (**OATHFLOW +N**, or oathflow · unsworn
  climb) and the damage preview quotes the
  number; swear the paper and actually play
  it, then strike off the oath, knowing a
  fresh climb opens unsworn however
  sworn the deck stands. The
  **Oathflow Heart** power pays draw 1 and
  +4 Block on any Oathflow play made after
  playing 2 or more vow talismans.
  Rentflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on an unrented
  climb, but their Rentflow line grows with
  the rented talismans truly
  played this run — 2 Rentflow steps per
  rented talisman, counted up to 8, and only a
  rented talisman truly played writes the
  ledger. Borrowed paper merely standing in
  hand, deck or sideboard writes nothing, an
  owned play writes nothing, and an
  ephemeral mirror copy of borrowed paper
  writes nothing. Rentflow reads the borrowed
  paper played itself and never shrinks this
  run, even after the paper goes back:
  +1 damage per step, +1 Block per
  step, printed Poison plus +1 Poison per
  2 steps, draw 1 more at 4+ Rentflow and
  +1 Energy at 8, +1 damage to ALL per 2
  steps — and Rentflow Sweep then
  **shows the receipt**, gaining Block
  equal to your Rentflow. The badge quotes it live
  (**RENTFLOW +N**, or rentflow · unrented
  climb) and the damage preview quotes the
  number; rent the paper and actually play
  it before it goes back, then strike off
  the receipt, knowing a fresh climb opens
  unrented however borrowed the deck stands. The
  **Rentflow Heart** power pays draw 1 and
  +4 Block on any Rentflow play made after
  playing 2 or more rented talismans.
  Vetflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on a green
  climb, but their Vetflow line grows with
  the veteran talismans truly
  played this run — 2 Vetflow steps per
  veteran talisman, counted up to 8, and only a
  talisman with a mastery tier truly played writes the
  ledger. Inscribed paper merely standing in
  hand, deck or sideboard writes nothing, a
  green play writes nothing, and an
  ephemeral mirror copy of inscribed paper
  writes nothing. Vetflow reads the inscribed
  paper played itself and never shrinks this
  run, even after the veteran is purged:
  +1 damage per step, +1 Block per
  step, printed Poison plus +1 Poison per
  2 steps, draw 1 more at 4+ Vetflow and
  +1 Energy at 8, +1 damage to ALL per 2
  steps — and Vetflow Sweep then
  **salutes the veterans**, gaining Block
  equal to your Vetflow. The badge quotes it live
  (**VETFLOW +N**, or vetflow · green
  climb) and the damage preview quotes the
  number; let old talismans earn a mastery tier
  and actually play them, then salute the
  veterans, knowing a fresh climb opens green
  however inscribed the deck stands. The
  **Vetflow Heart** power pays draw 1 and
  +4 Block on any Vetflow play made after
  playing 2 or more veteran talismans.
  Schoolflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on an uncommitted
  climb, but their Schoolflow line grows with
  the school resonances truly
  woken at the combat door this run — 2 Schoolflow steps per
  waking, counted up to 8, and only a
  school of four or more truly waking writes the
  ledger. Three of a school merely standing writes nothing, a
  resonance merely hoped for writes nothing, and
  a school thinned below four
  writes nothing. Schoolflow reads the waking
  itself and never shrinks this
  run, even after the school is thinned:
  +1 damage per step, +1 Block per
  step, printed Poison plus +1 Poison per
  2 steps, draw 1 more at 4+ Schoolflow and
  +1 Energy at 8, +1 damage to ALL per 2
  steps — and Schoolflow Sweep then
  **conducts the choir**, gaining Block
  equal to your Schoolflow. The badge quotes it live
  (**SCHOOLFLOW +N**, or schoolflow · uncommitted
  climb) and the damage preview quotes the
  number; commit four of a school and let it wake,
  then conduct the choir, knowing a fresh climb opens uncommitted
  however committed the deck stands. The
  **Schoolflow Heart** power pays draw 1 and
  +4 Block on any Schoolflow play made after
  a school resonance has woken 2 or more times.
  Setflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on a piecemeal
  climb, but their Setflow line grows with
  the relic set resonances truly
  woken at the combat door this run — 2 Setflow steps per
  waking, a full family of three wakes twice, counted up to 8, and only a
  family of two or more carried into combat truly waking writes the
  ledger. One piece merely standing on the shelf writes nothing, a
  set merely hoped for writes nothing, and
  a family broken below two
  writes nothing. Setflow reads the waking
  itself and never shrinks this
  run, even after the family is broken:
  +1 damage per step, +1 Block per
  step, printed Poison plus +1 Poison per
  2 steps, draw 1 more at 4+ Setflow and
  +1 Energy at 8, +1 damage to ALL per 2
  steps — and Setflow Sweep then
  **fits the last piece**, gaining Block
  equal to your Setflow. The badge quotes it live
  (**SETFLOW +N**, or setflow · piecemeal
  climb) and the damage preview quotes the
  number; carry two of a family into combat and let it wake at
  the door, then fit the last piece, knowing a fresh climb opens piecemeal
  however full the shelf stands. The
  **Setflow Heart** power pays draw 1 and
  +4 Block on any Setflow play made after
  a set resonance has woken 2 or more times.
  Pairflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on an unhummed
  climb, but their Pairflow line grows with
  the fused relic pairs truly
  hummed at the combat door this run — 2 Pairflow steps per
  hum, one hum per pair per combat, counted up to 8, and only a
  fused pair carried into combat truly humming writes the
  ledger. A pair merely welded and standing on the shelf writes
  nothing, two relics merely carried side by side write
  nothing, and
  a hum merely hoped for
  writes nothing. Pairflow reads the humming
  itself and never shrinks this
  run:
  +1 damage per step, +1 Block per
  step, printed Poison plus +1 Poison per
  2 steps, draw 1 more at 4+ Pairflow and
  +1 Energy at 8, +1 damage to ALL per 2
  steps — and Pairflow Sweep then
  **strikes the seam**, gaining Block
  equal to your Pairflow. The badge quotes it live
  (**PAIRFLOW +N**, or pairflow · unhummed
  climb) and the damage preview quotes the
  number; weld a pair at a rest site and carry it into combat,
  then strike the seam, knowing a fresh climb opens unhummed
  however welded the shelf stands. The
  **Pairflow Heart** power pays draw 1 and
  +4 Block on any Pairflow play made after
  fused pairs have hummed 2 or more times.
  Throneflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on an uncrowned
  climb, but their Throneflow line grows with
  the boss relics truly
  woken at the combat door this run — 2 Throneflow steps per
  waking, one waking per relic per combat, counted up to 8, and only a
  boss relic carried into combat truly waking, price and all, writes the
  ledger. A boss relic merely drafted and standing on the shelf writes
  nothing, an ordinary relic carried in writes
  nothing, and
  a waking merely hoped for
  writes nothing. Throneflow reads the waking
  itself and never shrinks this
  run:
  +1 damage per step, +1 Block per
  step, printed Poison plus +1 Poison per
  2 steps, draw 1 more at 4+ Throneflow and
  +1 Energy at 8, +1 damage to ALL per 2
  steps — and Throneflow Sweep then
  **bows to the throne**, gaining Block
  equal to your Throneflow. The badge quotes it live
  (**THRONEFLOW +N**, or throneflow · uncrowned
  climb) and the damage preview quotes the
  number; take a boss relic after the Keeper and carry it into combat,
  then bow to the throne, knowing a fresh climb opens uncrowned
  however full the shelf stands. The
  **Throneflow Heart** power pays draw 1 and
  +4 Block on any Throneflow play made after
  boss relics have woken 2 or more times.
  Affixflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on an unmarked
  climb, but their Affixflow line grows with
  the distinct elite curse-marks truly
  faced at the combat door this run — 2 Affixflow steps per
  mark, one entry per mark per run, counted up to 8, and only a
  marked spirit truly standing before you writes the
  ledger. A mark merely scouted on the map writes
  nothing, the same mark faced again writes
  nothing, and
  an unmarked spirit
  writes nothing. Affixflow reads the facing
  itself and never shrinks this
  run:
  +1 damage per step, +1 Block per
  step, printed Poison plus +1 Poison per
  2 steps, draw 1 more at 4+ Affixflow and
  +1 Energy at 8, +1 damage to ALL per 2
  steps — and Affixflow Sweep then
  **reads the marks**, gaining Block
  equal to your Affixflow. The badge quotes it live
  (**AFFIXFLOW +N**, or affixflow · unmarked
  climb) and the damage preview quotes the
  number; scout the marks and hunt the elites wearing new ones,
  then read the marks, knowing a fresh climb opens unmarked
  however many marks the map is wearing. The
  **Affixflow Heart** power pays draw 1 and
  +4 Block on any Affixflow play made after
  2 or more distinct curse-marks have been faced.
  Terrainflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on an unstood
  climb, but their Terrainflow line grows with
  the distinct feng-shui terrains truly
  fought on this run — 2 Terrainflow steps per
  terrain, one entry per terrain per run, counted up to 8, and only a
  combat truly fought on that ground writes the
  ledger. A terrain merely scouted on the map writes
  nothing, the same ground fought on again writes
  nothing, and
  a room merely passed through
  writes nothing. Terrainflow reads the ground
  itself and never shrinks this
  run:
  +1 damage per step, +1 Block per
  step, printed Poison plus +1 Poison per
  2 steps, draw 1 more at 4+ Terrainflow and
  +1 Energy at 8, +1 damage to ALL per 2
  steps — and Terrainflow Sweep then
  **reads the ground**, gaining Block
  equal to your Terrainflow. The badge quotes it live
  (**TERRAINFLOW +N**, or terrainflow · unstood
  climb) and the damage preview quotes the
  number; fight on new ground,
  then read the ground, knowing a fresh climb opens unstood
  however the rooms are arranged. The
  **Terrainflow Heart** power pays draw 1 and
  +4 Block on any Terrainflow play made after
  2 or more distinct terrains have been fought on.
  Weatherflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on an unweathered
  climb, but their Weatherflow line grows with
  the distinct tower weathers truly
  fought under this run — 3 Weatherflow steps per
  sky, one entry per weather per run, counted up to 8, and only a
  combat truly fought under that sky writes the
  ledger. A weather merely scouted ahead writes
  nothing, the same sky fought under again writes
  nothing, and
  a room merely passed through
  writes nothing. Weatherflow reads the sky
  itself and never shrinks this
  run:
  +1 damage per step, +1 Block per
  step, printed Poison plus +1 Poison per
  2 steps, draw 1 more at 4+ Weatherflow and
  +1 Energy at 8, +1 damage to ALL per 2
  steps — and Weatherflow Sweep then
  **reads the sky**, gaining Block
  equal to your Weatherflow. The badge quotes it live
  (**WEATHERFLOW +N**, or weatherflow · unweathered
  climb) and the damage preview quotes the
  number; climb through Rain Veil, Bell Toll and
  Blood Moon, then read the sky, knowing a fresh climb opens unweathered
  however the floors are arranged. The
  **Weatherflow Heart** power pays draw 1 and
  +4 Block on any Weatherflow play made after
  2 or more distinct tower weathers have been fought under.
  Roomflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on a one-door
  climb, but their Roomflow line grows with
  the distinct kinds of room truly
  entered this run — 1 Roomflow step per
  kind, one entry per kind per run, counted up to 8, and only
  entering that room writes the
  ledger. A kind merely scouted on the map writes
  nothing, the same kind entered again writes
  nothing, and
  a floor leapt over by the secret stair
  writes nothing. Roomflow reads the kinds of door
  opened and never shrinks this
  run:
  +1 damage per step, +1 Block per
  step, printed Poison plus +1 Poison per
  2 steps, draw 1 more at 4+ Roomflow and
  +1 Energy at 8, +1 damage to ALL per 2
  steps — and Roomflow Sweep then
  **reads the doors**, gaining Block
  equal to your Roomflow. The badge quotes it live
  (**ROOMFLOW +N**, or roomflow · one-door
  climb) and the damage preview quotes the
  number; route through battle, elite, event, shop, rest, treasure,
  altar and secret doors, then read the doors, knowing a fresh climb
  opens with no door counted
  however the map is arranged. The
  **Roomflow Heart** power pays draw 1 and
  +4 Block on any Roomflow play made after
  4 or more distinct kinds of room have been entered.
  Ghostflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on an unmet
  climb, but their Ghostflow line grows with
  the distinct kinds of ghost truly
  faced this run — 1 Ghostflow step per
  kind, one entry per kind per run, counted up to 8, and only
  a combat truly stood against that kind writes the
  ledger. A kind merely scouted on the map writes
  nothing, and the same kind faced again writes
  nothing. Ghostflow reads the kinds of ghost
  met and never shrinks this
  run:
  +1 damage per step, +1 Block per
  step, printed Poison plus +1 Poison per
  2 steps, draw 1 more at 4+ Ghostflow and
  +1 Energy at 8, +1 damage to ALL per 2
  steps — and Ghostflow Sweep then
  **names the ghosts**, gaining Block
  equal to your Ghostflow. The badge quotes it live
  (**GHOSTFLOW +N**, or ghostflow · unmet
  climb) and the damage preview quotes the
  number; scout for dolls, brides, monks, spiders, opera ghosts and
  twin masks, then name the ghosts, knowing a fresh climb
  meets no ghost counted
  however the map is arranged. The
  **Ghostflow Heart** power pays draw 1 and
  +4 Block on any Ghostflow play made after
  4 or more distinct kinds of ghost have been faced.
  Tasteflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on an untasted
  climb, but their Tasteflow line grows with
  the distinct potion kinds truly
  drunk this run — 1 Tasteflow step per
  kind, one entry per kind per run, counted up to 8, and only
  truly drinking writes the ledger, a Grand
  Elixir writing both its flavours. A bottle
  merely belted, brewed or bought writes
  nothing, and the same flavour drunk again writes
  nothing. Tasteflow reads the flavours
  tasted and never shrinks this
  run:
  +1 damage per step, +1 Block per
  step, printed Poison plus +1 Poison per
  2 steps, draw 1 more at 4+ Tasteflow and
  +1 Energy at 8, +1 damage to ALL per 2
  steps — and Tasteflow Sweep then
  **savours the aftertaste**, gaining Block
  equal to your Tasteflow. The badge quotes it live
  (**TASTEFLOW +N**, or tasteflow · untasted
  climb) and the damage preview quotes the
  number; drink crimson, storm, ironbark, cinder, widow, tiger,
  moonwater and funeral oil alike instead of hoarding one taste,
  knowing a fresh climb has tasted nothing
  however full the belt stands. The
  **Tasteflow Heart** power pays draw 1 and
  +4 Block on any Tasteflow play made after
  4 or more distinct flavours have been drunk.
  Techflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on an unworked
  climb, but their Techflow line grows with
  the distinct lantern-oil techniques truly
  worked this run — 3 Techflow steps per
  technique, one entry per technique per run, counted up to 8, and only
  truly burning oil on Rekindle, Brighten or Ward writes the ledger. Oil
  merely held or gained writes
  nothing, and the same technique worked again writes
  nothing. Techflow reads the techniques
  mastered and never shrinks this
  run:
  +1 damage per step, +1 Block per
  step, printed Poison plus +1 Poison per
  2 steps, draw 1 more at 3+ Techflow and
  +1 Energy at 6, +1 damage to ALL per 2
  steps — and Techflow Sweep then
  **shows the toolkit**, gaining Block
  equal to your Techflow. The badge quotes it live
  (**TECHFLOW +N**, or techflow · unworked
  climb) and the damage preview quotes the
  number; rotate Rekindle, Brighten and Ward instead of burning one art,
  knowing a fresh climb has worked nothing
  however full the reserve stands. The
  **Techflow Heart** power pays draw 1 and
  +4 Block on any Techflow play made after
  2 or more distinct techniques have been worked.
  Kindflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on an unshown
  climb, but their Kindflow line grows with
  the distinct relic arts truly
  unleashed this run — 1 Kindflow step per
  kind, one entry per art per run, counted up to 8, and only
  truly spending an art writes the ledger. An art
  merely ready, cooling or carried writes
  nothing, and the same art unleashed again writes
  nothing. Kindflow reads the kinds
  shown and never shrinks this
  run:
  +1 damage per step, +1 Block per
  step, printed Poison plus +1 Poison per
  2 steps, draw 1 more at 4+ Kindflow and
  +1 Energy at 8, +1 damage to ALL per 2
  steps — and Kindflow Sweep then
  **fans the rack open**, gaining Block
  equal to your Kindflow. The badge quotes it live
  (**KINDFLOW +N**, or kindflow · unshown
  climb) and the damage preview quotes the
  number; show bell, fang, jar and crown alike instead of spending one art,
  knowing a fresh climb has shown nothing
  however full the rack stands. The
  **Kindflow Heart** power pays draw 1 and
  +4 Block on any Kindflow play made after
  4 or more distinct arts have been shown.
  Spectrumflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on a monochrome
  climb, but their Spectrumflow line grows with
  the distinct schools truly
  played this run — 2 Spectrumflow steps per
  school, one entry per school per run, counted up to 8, and only
  truly playing a talisman of that school
  writes the ledger. A school
  merely drafted, cased or standing in deck or hand writes
  nothing, and a school-less basic, an ephemeral mirror copy and
  the same school played again write
  nothing. Spectrumflow reads the schools
  sounded and never shrinks this
  run:
  +1 damage per step, +1 Block per
  step, printed Poison plus +1 Poison per
  2 steps, draw 1 more at 4+ Spectrumflow and
  +1 Energy at 8, +1 damage to ALL per 2
  steps — and Spectrumflow Sweep then
  **unfurls the spectrum**, gaining Block
  equal to your Spectrumflow. The badge quotes it live
  (**SPECTRUMFLOW +N**, or spectrumflow · monochrome
  climb) and the damage preview quotes the
  number; sound ember, venom, spirit and ward alike instead of committing to one,
  knowing a fresh climb has sounded nothing
  however rainbow the deck stands. The
  **Spectrumflow Heart** power pays draw 1 and
  +4 Block on any Spectrumflow play made after
  2 or more distinct schools have been played.
  Sigilflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on an unmarked
  climb, but their Sigilflow line grows with
  the distinct marks truly
  laid this run — 2 Sigilflow steps per
  mark, one entry per mark per run, counted up to 8, and only
  truly laying Poison, Burn, Weak or Vulnerable through its door
  writes the ledger. A mark
  merely standing on a ghost writes
  nothing, and a mark written straight on and
  the same mark laid again write
  nothing. Sigilflow reads the marks
  laid and never shrinks this
  run:
  +1 damage per step, +1 Block per
  step, printed Poison plus +1 Poison per
  2 steps, draw 1 more at 4+ Sigilflow and
  +1 Energy at 8, +1 damage to ALL per 2
  steps — and Sigilflow Sweep then
  **reads the four marks**, gaining Block
  equal to your Sigilflow. The badge quotes it live
  (**SIGILFLOW +N**, or sigilflow · unmarked
  climb) and the damage preview quotes the
  number; lay poison, burn, weak and vulnerable alike instead of deepening one,
  knowing a fresh climb has laid nothing
  however marked the ghosts stand. The
  **Sigilflow Heart** power pays draw 1 and
  +4 Block on any Sigilflow play made after
  2 or more distinct marks have been laid.
  Menagerieflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on an unbefriended
  climb, but their Menagerieflow line grows with
  the distinct servant kinds truly
  folded or bound this run — 2 Menagerieflow steps per
  kind, one entry per kind per run, counted up to 8, and only
  truly folding a Paper Crane, Stone Lion or Ink Serpent, or binding a bottled soul,
  writes the ledger. A servant
  merely standing or acting writes
  nothing, and the household already standing at the opening and
  the same kind folded again write
  nothing. Menagerieflow reads the kinds
  kept and never shrinks this
  run:
  +1 damage per step, +1 Block per
  step, printed Poison plus +1 Poison per
  2 steps, draw 1 more at 4+ Menagerieflow and
  +1 Energy at 8, +1 damage to ALL per 2
  steps — and Menagerieflow Sweep then
  **calls the roll of beasts**, gaining Block
  equal to your Menagerieflow. The badge quotes it live
  (**MENAGERIEFLOW +N**, or menagerieflow · unbefriended
  climb) and the damage preview quotes the
  number; fold crane, lion and serpent and bind a soul instead of empowering one beast,
  knowing a fresh climb has kept nothing
  however full the yard stands. The
  **Menagerieflow Heart** power pays draw 1 and
  +4 Block on any Menagerieflow play made after
  2 or more distinct kinds have been kept.
  Loreflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on an unheard
  climb, but their Loreflow line grows with
  the distinct kinds of strange tale truly
  answered this run — 2 Loreflow steps per
  kind, one entry per kind per run, counted up to 8, and only
  truly answering the Shrine of Ashes, the Paper Merchant, the Listening Well or the Ghost Gambler,
  writes the ledger. A tale
  merely standing unanswered writes
  nothing, and a story-arc chapter and
  the same tale answered again write
  nothing. Loreflow reads the kinds
  heard and never shrinks this
  run:
  +1 damage per step, +1 Block per
  step, printed Poison plus +1 Poison per
  2 steps, draw 1 more at 4+ Loreflow and
  +1 Energy at 8, +1 damage to ALL per 2
  steps — and Loreflow Sweep then
  **retells the tales**, gaining Block
  equal to your Loreflow. The badge quotes it live
  (**LOREFLOW +N**, or loreflow · unheard
  climb) and the damage preview quotes the
  number; answer shrine, merchant, well and gambler alike instead of one tale alone,
  knowing a fresh climb has heard nothing
  however strange the rooms stand. The
  **Loreflow Heart** power pays draw 1 and
  +4 Block on any Loreflow play made after
  2 or more distinct kinds have been answered.
  Sealkindflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on a one-seal
  climb, but their Sealkindflow line grows with
  the distinct kinds of seal truly
  pressed by your own hand this run — 2 Sealkindflow steps per
  kind, one entry per kind per run, counted up to 8, and only
  the enchantPanel rune click
  writes the ledger. A seal
  merely riding a talisman writes
  nothing, and a pre-enchanted gift and the same seal pressed again write
  nothing. Sealkindflow reads the kinds
  pressed and never shrinks this
  run:
  +1 damage per step, +1 Block per
  step, printed Poison plus +1 Poison per
  2 steps, draw 1 more at 4+ Sealkindflow and
  +1 Energy at 8, +1 damage to ALL per 2
  steps — and Sealkindflow Sweep then
  **fans the seals**, gaining Block
  equal to your Sealkindflow. The badge quotes it live
  (**SEALKINDFLOW +N**, or sealkindflow · one-seal
  climb) and the damage preview quotes the
  number; press gilded, swift, blood, thorn, echo and ember alike instead of one seal alone,
  knowing a fresh climb has pressed nothing
  however sealed the deck stands. The
  **Sealkindflow Heart** power pays draw 1 and
  +4 Block on any Sealkindflow play made after
  2 or more distinct kinds have been pressed.
  Arcflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on an untold
  climb, but their Arcflow line grows with
  the distinct arcs truly
  answered this run — 3 Arcflow steps per
  arc, one entry per arc per run, counted up to 8, and only
  a storyPanel choice truly made
  writes the ledger. A tale
  merely standing part-told writes
  nothing, and a one-off event and the same arc answered again write
  nothing. Arcflow reads the arcs
  heard and never shrinks this
  run:
  +1 damage per step, +1 Block per
  step, printed Poison plus +1 Poison per
  2 steps, draw 1 more at 3+ Arcflow and
  +1 Energy at 6, +1 damage to ALL per 2
  steps — and Arcflow Sweep then
  **recites the chapters**, gaining Block
  equal to your Arcflow. The badge quotes it live
  (**ARCFLOW +N**, or arcflow · untold
  climb) and the damage preview quotes the
  number; answer the crane girl, the drowned bell and the other climber alike instead of one tale alone,
  knowing a fresh climb has answered nothing
  however part-told the tales stand. The
  **Arcflow Heart** power pays draw 1 and
  +4 Block on any Arcflow play made after
  2 or more distinct tales have been answered.
  Costflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on an unpriced
  climb, but their Costflow line grows with
  the distinct printed cost tiers truly
  played this run — 2 Costflow steps per
  tier (0, 1, 2, 3 or more, and All-In X),
  one entry per tier per run, counted up to 8, and only
  truly playing that tier writes the ledger. A tier merely
  standing in hand or deck writes
  nothing, and the same tier played again and an ephemeral
  mirror copy write nothing. Costflow reads the tiers
  climbed and never shrinks this
  run:
  +1 damage per step, +1 Block per
  step, printed Poison plus +1 Poison per
  2 steps, draw 1 more at 4+ Costflow and
  +1 Energy at 8, +1 damage to ALL per 2
  steps — and Costflow Sweep then
  **climbs the ladder**, gaining Block
  equal to your Costflow. The badge quotes it live
  (**COSTFLOW +N**, or costflow · unpriced
  climb) and the damage preview quotes the
  number; play free, one, two, heavy and All-In alike instead of one price alone,
  knowing a fresh climb has priced nothing
  however full the hand stands. The
  **Costflow Heart** power pays draw 1 and
  +4 Block on any Costflow play made after
  2 or more distinct cost tiers have been truly played.
  Typeflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on a one-kind
  climb, but their Typeflow line grows with
  the distinct card types truly
  played this run — 3 Typeflow steps per
  type (attack, skill and power),
  one entry per type per run, counted up to 8, and only
  truly playing that type writes the ledger. A type merely
  standing in hand or deck writes
  nothing, and the same type played again and an ephemeral
  mirror copy write nothing. Typeflow reads the kinds
  sounded and never shrinks this
  run:
  +1 damage per step, +1 Block per
  step, printed Poison plus +1 Poison per
  2 steps, draw 1 more at 3+ Typeflow and
  +1 Energy at 6, +1 damage to ALL per 2
  steps — and Typeflow Sweep then
  **shuffles the kinds**, gaining Block
  equal to your Typeflow. The badge quotes it live
  (**TYPEFLOW +N**, or typeflow · one-kind
  climb) and the damage preview quotes the
  number; play attack, skill and power alike instead of one kind alone,
  knowing a fresh climb has sounded nothing
  however full the hand stands. The
  **Typeflow Heart** power pays draw 1 and
  +4 Block on any Typeflow play made after
  2 or more distinct card types have been truly played.
  Tierflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on a one-tier
  climb, but their Tierflow line grows with
  the distinct rarity tiers truly
  played this run — 3 Tierflow steps per
  tier (common, uncommon and rare),
  one entry per tier per run, counted up to 8, and only
  truly playing that tier writes the ledger. A tier merely
  standing in hand or deck writes
  nothing, and the same tier played again and an ephemeral
  mirror copy write nothing. Tierflow reads the tiers
  climbed and never shrinks this
  run:
  +1 damage per step, +1 Block per
  step, printed Poison plus +1 Poison per
  2 steps, draw 1 more at 3+ Tierflow and
  +1 Energy at 6, +1 damage to ALL per 2
  steps — and Tierflow Sweep then
  **counts the medals**, gaining Block
  equal to your Tierflow. The badge quotes it live
  (**TIERFLOW +N**, or tierflow · one-tier
  climb) and the damage preview quotes the
  number; play common, uncommon and rare alike instead of one tier alone,
  knowing a fresh climb has climbed nothing
  however full the hand stands. The
  **Tierflow Heart** power pays draw 1 and
  +4 Block on any Tierflow play made after
  2 or more distinct rarity tiers have been truly played.
  Aimflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on a one-aim
  climb, but their Aimflow line grows with
  the distinct aims truly
  taken this run — 3 Aimflow steps per
  aim (one ghost, every ghost and yourself),
  one entry per aim per run, counted up to 8, and only
  truly playing a talisman aimed that way writes the ledger. An aim merely
  standing in hand or deck writes
  nothing, and the same aim played again and an ephemeral
  mirror copy write nothing. Aimflow reads the aims
  taken and never shrinks this
  run:
  +1 damage per step, +1 Block per
  step, printed Poison plus +1 Poison per
  2 steps, draw 1 more at 3+ Aimflow and
  +1 Energy at 6, +1 damage to ALL per 2
  steps — and Aimflow Sweep then
  **lowers the bow**, gaining Block
  equal to your Aimflow. The badge quotes it live
  (**AIMFLOW +N**, or aimflow · one-aim
  climb) and the damage preview quotes the
  number; aim at one ghost, every ghost and yourself alike instead of one way alone,
  knowing a fresh climb has aimed nothing
  however full the hand stands. The
  **Aimflow Heart** power pays draw 1 and
  +4 Block on any Aimflow play made after
  2 or more distinct aims have been truly taken.
  Keywordflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on a one-word
  climb, but their Keywordflow line grows with
  the distinct keywords truly
  played this run — 2 Keywordflow steps per
  keyword (Retain, Exhaust, Sealed and Dance),
  one entry per keyword per run, counted up to 8, and only
  truly playing a talisman bearing that keyword writes the ledger. A keyword merely
  standing in hand or deck writes
  nothing, and the same keyword played again and an ephemeral
  mirror copy write nothing. Keywordflow reads the keywords
  sounded and never shrinks this
  run:
  +1 damage per step, +1 Block per
  step, printed Poison plus +1 Poison per
  2 steps, draw 1 more at 4+ Keywordflow and
  +1 Energy at 8, +1 damage to ALL per 2
  steps — and Keywordflow Sweep then
  **turns the key**, gaining Block
  equal to your Keywordflow. The badge quotes it live
  (**KEYWORDFLOW +N**, or keywordflow · one-word
  climb) and the damage preview quotes the
  number; play Retain, Exhaust, Sealed and Dance alike instead of one word alone,
  knowing a fresh climb has sounded nothing
  however full the hand stands. The
  **Keywordflow Heart** power pays draw 1 and
  +4 Block on any Keywordflow play made after
  2 or more distinct keywords have been truly played.
  Moonflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on a one-moon
  climb, but their Moonflow line grows with
  the distinct moon phases truly
  played under this run — 4 Moonflow steps per
  phase (Moonlit on odd turns and Deep Night on even),
  one entry per phase per run, counted up to 8, and only
  truly playing a talisman under that phase writes the ledger. A phase merely
  standing over the hand writes
  nothing, and the same phase played under again and an ephemeral
  mirror copy write nothing. Moonflow reads the phases
  lived under and never shrinks this
  run:
  +1 damage per step, +1 Block per
  step, printed Poison plus +1 Poison per
  2 steps, draw 1 more at 4+ Moonflow and
  +1 Energy at 8, +1 damage to ALL per 2
  steps — and Moonflow Sweep then
  **watches the moon**, gaining Block
  equal to your Moonflow. The badge quotes it live
  (**MOONFLOW +N**, or moonflow · one-moon
  climb) and the damage preview quotes the
  number; fight under Moonlit and Deep Night alike instead of one moon alone,
  knowing a fresh climb has lived under nothing
  however full the hand stands. The
  **Moonflow Heart** power pays draw 1 and
  +4 Block on any Moonflow play made after
  both moon phases have been truly played under.
  Intentflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on an unread
  climb, but their Intentflow line grows with
  the distinct intent kinds truly
  telegraphed this run — 2 steps per
  kind (attack, block, buff, debuff, trick and flee),
  one entry per kind per run, counted up to 8,
  and only an intent truly rolled and shown
  writes the ledger. A forecast merely quoting
  odds writes nothing, and an intent merely
  standing over a spirit and the same kind
  shown again write nothing. Intentflow reads
  the kinds already read and never shrinks this
  run:
  +1 damage per step, +1 Block per
  step, printed Poison plus +1 Poison per
  2 steps, draw 1 more at 4+ Intentflow and
  +1 Energy at 8, +1 damage to ALL per 2
  steps — and Intentflow Sweep then
  **reads the room**, gaining Block
  equal to your Intentflow. The badge quotes it live
  (**INTENTFLOW +N**, or intentflow · unread
  climb) and the damage preview quotes the
  number; read every kind alike instead of one kind alone,
  knowing a fresh climb has read nothing
  however plain the telegraphs stand. The
  **Intentflow Heart** power pays draw 1 and
  +4 Block on any Intentflow play made after
  4 or more distinct intent kinds have been truly telegraphed.
  Vitalflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on a one-band
  climb, but their Vitalflow line grows with
  the distinct vitality bands truly
  played at this run — 2 steps per
  band (hale, sound, hurt, grave and
  dying),
  one entry per band per run, counted up to 8,
  and only truly playing a talisman while standing in that band
  writes the ledger. A band merely
  stood in writes nothing, and the same band
  played at again, a curse and an ephemeral mirror copy write nothing. Vitalflow reads
  the bands already lived at and never shrinks this
  run:
  +1 damage per step, +1 Block per
  step, printed Poison plus +1 Poison per
  2 steps, draw 1 more at 4+ Vitalflow and
  +1 Energy at 8, +1 damage to ALL per 2
  steps — and Vitalflow Sweep then
  **paces every band**, gaining Block
  equal to your Vitalflow. The badge quotes it live
  (**VITALFLOW +N**, or vitalflow · one-band
  climb) and the damage preview quotes the
  number; play hale and play dying as well as in between instead of full blood alone,
  knowing a fresh climb has lived in no vitality band
  however plainly the blood stands. The
  **Vitalflow Heart** power pays draw 1 and
  +4 Block on any Vitalflow play made after
  three or more vitality bands have been truly played at.
  Energyflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on a one-level
  climb, but their Energyflow line grows with
  the distinct energy levels truly
  played at this run — 2 steps per
  level (zero, one, two and three or
  more),
  one entry per level per run, counted up to 8,
  and only truly playing a talisman while holding that much energy
  writes the ledger. A level merely
  standing in the lantern writes nothing, and the same level
  played at again, a curse and an ephemeral mirror copy write nothing. Energyflow reads
  the levels already spent and never shrinks this
  run:
  +1 damage per step, +1 Block per
  step, printed Poison plus +1 Poison per
  2 steps, draw 1 more at 4+ Energyflow and
  +1 Energy at 8, +1 damage to ALL per 2
  steps — and Energyflow Sweep then
  **banks the charge**, gaining Block
  equal to your Energyflow. The badge quotes it live
  (**ENERGYFLOW +N**, or energyflow · one-level
  climb) and the damage preview quotes the
  number; play empty and play full as well as in between instead of one level alone,
  knowing a fresh climb has spent no energy level
  however plainly the lantern stands. The
  **Energyflow Heart** power pays draw 1 and
  +4 Block on any Energyflow play made after
  two or more energy levels have been truly played at.
  Spanflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on a one-span
  climb, but their Spanflow line grows with
  the distinct hand sizes truly
  played at this run — 2 steps per
  size (one, two, three, four and five
  or more),
  one entry per size per run, counted up to 8,
  and only truly playing a talisman at that hand size
  writes the ledger. A size merely
  standing in hand writes nothing, and the same size
  played at again, a curse and an ephemeral mirror copy write nothing. Spanflow reads
  the hand sizes already spent and never shrinks this
  run:
  +1 damage per step, +1 Block per
  step, printed Poison plus +1 Poison per
  2 steps, draw 1 more at 4+ Spanflow and
  +1 Energy at 8, +1 damage to ALL per 2
  steps — and Spanflow Sweep then
  **spreads the hand wide**, gaining Block
  equal to your Spanflow. The badge quotes it live
  (**SPANFLOW +N**, or spanflow · one-span
  climb) and the damage preview quotes the
  number; play at a thin hand and a wide one as well as the opening five instead of one span alone,
  knowing a fresh climb has spent no hand size
  however plainly the hand stands. The
  **Spanflow Heart** power pays draw 1 and
  +4 Block on any Spanflow play made after
  three or more hand sizes have been truly played at.
  Slotflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on a one-slot
  climb, but their Slotflow line grows with
  the distinct hand slots truly
  played from this run — 3 steps per
  slot (first, middle and last),
  one entry per slot per run, counted up to 8,
  and only truly playing a talisman from that slot
  writes the ledger. A lone talisman counts
  as first, the middle needs a hand of
  three or more and the last a hand of two
  or more. A slot merely
  standing in hand writes nothing, and the same slot
  played from again, a curse and an ephemeral mirror copy write nothing. Slotflow reads
  the slots already spent and never shrinks this
  run:
  +1 damage per step, +1 Block per
  step, printed Poison plus +1 Poison per
  2 steps, draw 1 more at 4+ Slotflow and
  +1 Energy at 8, +1 damage to ALL per 2
  steps — and Slotflow Sweep then
  **paces all three slots**, gaining Block
  equal to your Slotflow. The badge quotes it live
  (**SLOTFLOW +N**, or slotflow · one-slot
  climb) and the damage preview quotes the
  number; play from the middle and the last as well as the first instead of one slot alone,
  knowing a fresh climb has spent no slot
  however plainly all three stand in hand. The
  **Slotflow Heart** power pays draw 1 and
  +4 Block on any Slotflow play made after
  two or more hand slots have been truly played from.
  Rowflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on a one-rank
  climb, but their Rowflow line grows with
  the distinct enemy rows truly
  aimed at this run — 4 steps per
  row (front and back),
  one entry per row per run, counted up to 8,
  and only truly playing a single-target talisman at a spirit in that row
  writes the ledger. A row merely
  standing across the room writes nothing, and the same row
  aimed at again, an all-spirits sweep, a self talisman and an ephemeral mirror copy write nothing. Rowflow reads
  the ranks already reached and never shrinks this
  run:
  +1 damage per step, +1 Block per
  step, printed Poison plus +1 Poison per
  2 steps, draw 1 more at 4+ Rowflow and
  +1 Energy at 8, +1 damage to ALL per 2
  steps — and Rowflow Sweep then
  **paces both ranks**, gaining Block
  equal to your Rowflow. The badge quotes it live
  (**ROWFLOW +N**, or rowflow · one-rank
  climb) and the damage preview quotes the
  number; reach into the screened back row as well as the front instead of one rank alone,
  knowing a fresh climb has aimed at nothing
  however plainly both ranks stand. The
  **Rowflow Heart** power pays draw 1 and
  +4 Block on any Rowflow play made after
  both enemy rows have been truly aimed at.
  Glowflow Blade, Ward, Venom, Step and Sweep
  pay their printed line on a one-glow
  climb, but their Glowflow line grows with
  the distinct lantern stances truly
  played under this run — 4 steps per
  stance (Bright and Dim),
  one entry per stance per run, counted up to 8,
  and only truly playing a talisman under that stance
  writes the ledger. A stance merely
  standing over the hand writes nothing, and the same stance
  played under again and an ephemeral mirror copy write nothing. Glowflow reads
  the stances already lived under and never shrinks this
  run:
  +1 damage per step, +1 Block per
  step, printed Poison plus +1 Poison per
  2 steps, draw 1 more at 4+ Glowflow and
  +1 Energy at 8, +1 damage to ALL per 2
  steps — and Glowflow Sweep then
  **watches the lamp**, gaining Block
  equal to your Glowflow. The badge quotes it live
  (**GLOWFLOW +N**, or glowflow · one-glow
  climb) and the damage preview quotes the
  number; fight under Bright and Dim alike instead of one glow alone,
  knowing a fresh climb has lived under nothing
  however steady the lamp stands. The
  **Glowflow Heart** power pays draw 1 and
  +4 Block on any Glowflow play made after
  both lantern stances have been truly played under.
- **Inspect anything**: right-click any card (hand, rewards, shop, deck view)
  for a zoomed view with every keyword explained in plain language — Exhaust,
  Retain, Scry, Poison, Burn, Weak, Vulnerable, Poise, Venomflame and more.
  Right-click a spirit to see its HP, intent, statuses and affix spelled out.

- **Undo**: a misclicked talisman does not decide the climb either.
  Before every card resolves, the whole table is snapshotted — run and
  combat state, the seeded random stream, deeds, coach progress — so
  the ↩️ Undo button (or `U`) takes that play back exactly: energy,
  damage, kills, mastery, draws and gold all rewind, card by card,
  for as many plays as you made this turn. Ending the turn, or
  committing to a potion, stance flip, Fate Dice, oil art, Flare,
  capture or soul release, locks the turn's plays in; a finished
  combat can never be rewound.
- **Second Deal**: a cursed opening hand does not decide the fight.
  Before acting on turn 1, press the 🂠 Second Deal button (or `M`) to
  shuffle your dealt talismans back and draw a fresh hand of the same
  size — fresh cards are dealt first and the old ones rejoin the pile
  afterwards, so they cannot simply come straight back unless the deck
  is too small to fill the hand without them. Folded Paper
  Darts stay in hand, and any other action locks the deal for that
  combat.
- **Curse Whispers**: curses are no longer pure dead weight. At the
  start of your turn each 🌫️ Doubt in hand (up to two) folds into
  +3 Block and each 🩸 Wound (up to two) into +1 Strength for the
  turn, announced by banner and combat log. They still clog the draw
  and Doubt still bites for 1 at end of turn, so feeding one to the
  Blood Altar or torching it with Kindling remains a real choice —
  but a haunted deck is now a build, not just a punishment.
- **Ember Bank**: holding back is a plan. End your turn with 2+
  Energy unspent and the 🪔 Ember Bank saves exactly 1 ember — next
  turn starts with +1 Energy (4 to spend, shown in the orb). Ending
  with 0–1 banks nothing, and the lossy 2→1 rate means saving never
  snowballs: it is for the turn you are setting up, not a habit.
- **Soul Shards & Shard Forge**: banished or bottled spirits leave
  💎 Soul Shards in the lantern — 1 per spirit, +1 more for an
  affixed elite, 5 for the Gate Warden or Lantern Keeper, counted in
  the top bar and written into the combat log. Shards are not gold:
  they only spend at a rest site, where the **Shard Forge** melts 4
  shards into a draft of three pre-enchanted uncommon/rare talismans
  (resonance-bent, synergy hints shown) or 8 shards into three
  upgraded, pre-enchanted rares. Forged talismans wear a 💎 badge
  forever; backing out of the forge keeps every shard and the
  rest unspent, so resting to heal versus resting to forge is a real
  route decision.
- **Moon Phase**: the tower breathes in a two-turn rhythm. Odd turns
  are 🌕 Moonlit — every hit of your Attacks lands +2 harder (the
  hover preview counts it, same helper, no drift). Even turns are
  🌑 Deep Night — Block cards grant +3 and the Poison/Burn your cards
  apply bites +1 deeper. The chip beside the combat log names this
  turn and the next, and each turn's log line repeats the rule, so
  holding an attack for moonrise or a ward for nightfall is a real
  plan. Puzzle Trials are frozen endgames and stay phase-neutral.
- **Midnight Toll**: the tower has no patience for a siege. From turn 9
  the bell tolls at every turn start — every living spirit gains
  **+1 Strength a toll**, rolled into its intent and the incoming
  readout before you see them, while your ultimate charges **+15%**
  in answer, so a long fight becomes a race with a comeback clock
  instead of a stall. The phase chip warns two turns out (`⏳ toll
  in 2`), tolled spirits wear a `⏳ TOLL +N` badge, and the combat log
  counts every bell. Frozen Puzzle Trials are priced to the point
  and never toll.
- **Formation**: spirits fight in two rows. Hanged Brides, Headless
  Monks, Opera Ghosts, Twin Masks and Wick Moths hang in the back row (raised and
  smaller on screen), and while any front-row spirit stands they are
  🛡️ SCREENED — single-target talisman attacks reach them at 70%
  strength, hover preview included, same predicate, no drift. Area
  attacks, Poison, Burn, potions, relic arts and the Lantern Flare
  ignore the screen entirely, so target order is a real decision:
  chew through the screen, burn over it, or banish the front row and
  watch the back row's badge flip to EXPOSED. The combat log names the
  formation at the door; right-click inspect explains it.
- **Twin Bonds**: six pairs of talismans are tied by a red thread —
  Twin Candles with Mirror Ward, Corpse Venom with Funeral Pyre,
  Foresight Sutra with Moon Mirror, Ember Offering with Ash Veil,
  Talisman Strike with Paper Ward, Falling Beam with Ironwood Door.
  A half whose partner is in your hand glows with a 🧵 badge naming
  its other half; play both in the same turn and the bond fires —
  block and draw, poison and burn for every spirit, energy, strength
  and healing, or a spear-and-shield sweep. Drafting toward a pair
  is a build of its own.
- **Synergy hints**: every draft, shop shelf and fusion choice is read
  against the deck you already carry, with the top two reasons printed
  under the card — 🧵 completes a Twin Bond whose other half is already
  home, 🔥 a school at 3 of 4 that this card wakes into resonance,
  ♨️ exhaust feeding your kindling payoffs, 💥 poison meeting your
  burn for a Venomflame detonation, 🪔 your first Power, or a plain
  warning that a third copy would thin your draws. No synergy is
  stated just as plainly. Picks are build decisions, not guesses.

- **Deck Doctor**: the deck view (`D`) reads your build back to you —
  a health score out of 100 with a grade, the energy curve and type
  mix as bars, average cost, area and draw counts, and the structural
  fixes worth making in plain words: curses clogging draws, a heavy
  curve, too few attacks (or no ward), a crowd of 25+ cards hiding
  your best talisman, no area answer, no draw. The same numbers the
  synergy hints use, so the doctor never disagrees with the draft.
- **Pile viewer**: click the draw or discard pile (or press `P`) mid-combat
  to read all three piles — draw, discard and exhaust — with type counts,
  curse count, average cost and the honest odds that your next draw is an
  Attack. The draw pile is sorted by cost so its composition is clear
  while its true order stays shuffled and secret; discard and exhaust
  show arrival order, so reshuffle timing becomes a plan instead of a
  surprise.

- **Next-intent forecast**: under every spirit's intent sits a 🔮 line —
  the honest odds for the move it will roll next turn, read from the
  exact weighted pool the roll draws from, fair-pattern filters and
  all (no buff or trick chains, no move three turns running, no
  stealing from an empty purse). Right-click a spirit for the full
  table. Planning a turn becomes planning two: when a heavy hit looms
  at 45%, holding the Block card is a decision, not a hope.
- **Inscribe your own talisman**: at a rest site, stop drafting the
  tower's cards and write one — choose its **school** (which resonance
  it feeds, which 🎯 Bane it answers), its **form** (🗡️ Blade 9 damage,
  🌪️ Sweep 6 to all, 🛡️ Ward 9 Block, each 1 Energy) and its **rune**
  (🍃 draw 1, 🛡️ +5 Block, 🧪 2 Poison + 2 Burn, 🌿 heal 4), preview
  the finished card with synergy hints, then fold it into your deck
  under its own name — an *Ember Blade of Venomflame* exists in no
  other climb. Three inscriptions per climb, backing out keeps the
  rest unspent, and an inscribed talisman can be smithed, enchanted,
  mirrored and carried over as an Ancestral Echo like any other.

## Structure

- `game/index.html` — page, styling, screens (title / map / combat / panels)
- `game/src/data.js` — cards, relics, enemies, encounters, events
- `game/src/game.js` — run state, map generation, combat engine, shop/rest/reward
- `game/src/art.js` — procedural painting: pagoda backdrop, lanterns, spirits, hero
- `game/src/audio.js` — synthesized guzheng plucks, bells, paper rustle and
  the four-mood generative score (WebAudio)
- `main.ts` + `vendor/makefun-game.ts` — judging dossier entry

All art and audio are generated in code. Zero assets, fully offline.
