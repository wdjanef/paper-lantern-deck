"use strict";
/* PAPER LANTERN — content tables: cards, relics, enemies, events.
   Every card is a talisman; every enemy a restless spirit of the paper tower. */

// Card fields: id, name, cost, type(attack/skill/power/curse), rarity, icon,
// text (with {d} {b} {n} placeholders filled from base/upgraded values),
// target: 'enemy' | 'all' | 'self' | 'none', fx: effect program run by game.js.
const CARDS = {
  // ---- starter ----
  strike:   { name: "Talisman Strike", cost: 1, type: "attack", rarity: "starter", icon: "🗡️", target: "enemy",
              dmg: 6, dmgU: 9, text: "Deal {d} damage." },
  defend:   { name: "Paper Ward", cost: 1, type: "skill", rarity: "starter", icon: "🛡️", target: "self",
              blk: 5, blkU: 8, text: "Gain {b} Block." },
  // ---- common attacks ----
  ember:    { name: "Ember Flick", cost: 0, type: "attack", rarity: "common", icon: "🔥", target: "enemy",
              dmg: 4, dmgU: 6, text: "Deal {d} damage." },
  twin:     { name: "Twin Candles", cost: 1, type: "attack", rarity: "common", icon: "🕯️", target: "enemy",
              dmg: 4, dmgU: 5, hits: 2, text: "Deal {d} damage twice." },
  sweep:    { name: "Ashen Sweep", cost: 1, type: "attack", rarity: "common", icon: "🌪️", target: "all",
              dmg: 5, dmgU: 7, text: "Deal {d} damage to ALL enemies." },
  pierce:   { name: "Needle of Dawn", cost: 1, type: "attack", rarity: "common", icon: "📌", target: "enemy",
              dmg: 7, dmgU: 10, text: "Deal {d} damage. Ignores Block." },
  heavy:    { name: "Falling Beam", cost: 2, type: "attack", rarity: "common", icon: "🪵", target: "enemy",
              dmg: 14, dmgU: 18, text: "Deal {d} damage." },
  drain:    { name: "Soul Siphon", cost: 1, type: "attack", rarity: "common", icon: "👻", target: "enemy",
              dmg: 5, dmgU: 7, heal: 2, healU: 3, text: "Deal {d} damage. Heal {n} HP." },
  // ---- common skills ----
  brace:    { name: "Bamboo Brace", cost: 1, type: "skill", rarity: "common", icon: "🎋", target: "self",
              blk: 7, blkU: 10, text: "Gain {b} Block." },
  insight:  { name: "Ancestor's Whisper", cost: 0, type: "skill", rarity: "common", icon: "🍃", target: "self",
              draw: 2, drawU: 3, text: "Draw {n} cards." },
  oil:      { name: "Lamp Oil", cost: 0, type: "skill", rarity: "common", icon: "🫗", target: "self",
              energy: 1, energyU: 2, exhaust: true, text: "Gain {n} Energy. Exhaust." },
  weaken:   { name: "Dimming Curse", cost: 1, type: "skill", rarity: "common", icon: "🌑", target: "enemy",
              weak: 2, weakU: 3, text: "Apply {n} Weak." },
  expose:   { name: "Tear the Shroud", cost: 1, type: "skill", rarity: "common", icon: "✂️", target: "enemy",
              vuln: 2, vulnU: 3, text: "Apply {n} Vulnerable." },
  venom:    { name: "Corpse Venom", cost: 1, type: "skill", rarity: "common", icon: "☠️", target: "enemy",
              poison: 4, poisonU: 6, text: "Apply {n} Poison." },
  // ---- uncommon ----
  flurry:   { name: "Hundred Hands", cost: 2, type: "attack", rarity: "uncommon", icon: "🙏", target: "enemy",
              dmg: 3, dmgU: 4, hits: 4, text: "Deal {d} damage 4 times." },
  pyre:     { name: "Funeral Pyre", cost: 2, type: "attack", rarity: "uncommon", icon: "🏮", target: "all",
              dmg: 9, dmgU: 12, burn: 2, text: "Deal {d} damage to ALL enemies. Apply 2 Burn." },
  execute:  { name: "Final Rite", cost: 1, type: "attack", rarity: "uncommon", icon: "⚰️", target: "enemy",
              dmg: 8, dmgU: 11, text: "Deal {d} damage. Double against enemies below half HP." },
  mirror:   { name: "Mirror Ward", cost: 1, type: "skill", rarity: "uncommon", icon: "🪞", target: "self",
              blk: 6, blkU: 9, thorns: 3, text: "Gain {b} Block and 3 Thorns this turn." },
  trance:   { name: "Spirit Trance", cost: 1, type: "skill", rarity: "uncommon", icon: "🧘", target: "self",
              draw: 3, drawU: 4, exhaust: true, text: "Draw {n} cards. Exhaust." },
  fortify:  { name: "Ironwood Door", cost: 2, type: "skill", rarity: "uncommon", icon: "🚪", target: "self",
              blk: 14, blkU: 18, text: "Gain {b} Block." },
  plague:   { name: "Grave Miasma", cost: 1, type: "skill", rarity: "uncommon", icon: "🦠", target: "all",
              poison: 3, poisonU: 4, text: "Apply {n} Poison to ALL enemies." },
  rally:    { name: "War Drum", cost: 1, type: "power", rarity: "uncommon", icon: "🥁", target: "self",
              str: 2, strU: 3, text: "Gain {n} Strength." },
  skin:     { name: "Stone Skin Sutra", cost: 1, type: "power", rarity: "uncommon", icon: "🪨", target: "self",
              dex: 2, dexU: 3, text: "Gain {n} Dexterity." },
  // ---- rare ----
  supernova:{ name: "Lantern Supernova", cost: 3, type: "attack", rarity: "rare", icon: "💥", target: "all",
              dmg: 22, dmgU: 28, text: "Deal {d} damage to ALL enemies." },
  reaper:   { name: "Reaper's Ledger", cost: 2, type: "attack", rarity: "rare", icon: "📜", target: "enemy",
              dmg: 12, dmgU: 16, text: "Deal {d} damage. If fatal, gain 1 Energy and draw 2." },
  phoenix:  { name: "Phoenix Rebirth", cost: 2, type: "skill", rarity: "rare", icon: "🦚", target: "self",
              heal: 10, healU: 14, exhaust: true, text: "Heal {n} HP. Exhaust." },
  aegis:    { name: "Aegis of Dawn", cost: 2, type: "power", rarity: "rare", icon: "🌅", target: "self",
              plated: 4, platedU: 6, text: "At end of your turn, gain {n} Block." },
  inferno:  { name: "Heart of the Pyre", cost: 2, type: "power", rarity: "rare", icon: "❤️‍🔥", target: "self",
              str: 3, strU: 4, text: "Gain {n} Strength. Attacks apply 1 Burn." },
  // ---- kindling archetype: burn talismans, feed on the ash ----
  emberoffer:{ name: "Ember Offering", cost: 1, type: "attack", rarity: "common", icon: "🔥", target: "enemy",
              dmg: 6, dmgU: 9, draw: 1, exhaust: true, text: "Deal {d} damage. Draw 1 card. Exhaust." },
  ashveil:  { name: "Ash Veil", cost: 1, type: "skill", rarity: "common", icon: "🌫️", target: "self",
              blk: 8, blkU: 12, exhaust: true, text: "Gain {b} Block. Exhaust." },
  cinderstorm:{ name: "Cinder Storm", cost: 2, type: "attack", rarity: "uncommon", icon: "🌋", target: "all",
              dmg: 4, dmgU: 6, perExhaust: 3, text: "Deal {d} damage to ALL enemies, +3 for each card in your Exhaust pile." },
  ashward:  { name: "Ashen Ward", cost: 1, type: "power", rarity: "uncommon", icon: "🏺", target: "self",
              ashWard: 3, ashWardU: 5, text: "Whenever you Exhaust a card, gain {n} Block." },
  soulkindle:{ name: "Soul Kindling", cost: 0, type: "skill", rarity: "rare", icon: "🕯️", target: "self",
              exhaust: true, text: "Exhaust all Curses in your hand. Gain 1 Energy for each. Exhaust." },
  pyreheart:{ name: "Pyre Heart", cost: 2, type: "power", rarity: "rare", icon: "❤️‍🔥", target: "self",
              ashStr: 1, text: "Whenever you Exhaust a card, gain 1 Strength this turn." },
  // ---- foresight archetype: Retain holds a talisman past turn's end;
  //      Scry reads the top of the draw pile and buries what you reject ----
  foresight:{ name: "Foresight Sutra", cost: 1, type: "skill", rarity: "common", icon: "🔮", target: "self",
              scry: 3, scryU: 4, draw: 1, text: "Scry {n}. Draw 1 card." },
  moonmirror:{ name: "Moon Mirror", cost: 1, type: "skill", rarity: "common", icon: "🌙", target: "self",
              blk: 6, blkU: 9, retain: true, text: "Retain. Gain {b} Block." },
  heldblade:{ name: "Held Breath Blade", cost: 1, type: "attack", rarity: "uncommon", icon: "🗡️", target: "enemy",
              dmg: 9, dmgU: 13, retain: true, text: "Retain. Deal {d} damage." },
  starreading:{ name: "Star Reading", cost: 0, type: "skill", rarity: "uncommon", icon: "⭐", target: "self",
              scry: 4, scryU: 6, exhaust: true, text: "Scry {n}. Gain 1 Energy. Exhaust." },
  patientghost:{ name: "Patient Ghost", cost: 2, type: "attack", rarity: "rare", icon: "👻", target: "enemy",
              dmg: 16, dmgU: 22, retain: true, text: "Retain. Deal {d} damage. If Retained last turn, gain 1 Energy." },
  fateweaver:{ name: "Fate Weaver", cost: 1, type: "power", rarity: "rare", icon: "🧵", target: "self",
              scryPower: 2, text: "At the start of your turn, Scry 2." },
  // ---- paper servants: summon a companion that acts every turn ----
  cranecall:{ name: "Call the Paper Crane", cost: 1, type: "skill", rarity: "uncommon", icon: "🕊️", target: "self",
              summon: "crane", sumPow: 5, sumPowU: 8,
              text: "Summon Paper Crane: at end of your turn it strikes the weakest enemy for {n}." },
  lioncall: { name: "Wake the Stone Lion", cost: 1, type: "skill", rarity: "uncommon", icon: "🦁", target: "self",
              summon: "lion", sumPow: 6, sumPowU: 9,
              text: "Summon Stone Lion: at end of your turn gain {n} Block." },
  serpentcall:{ name: "Ink Serpent Rite", cost: 2, type: "skill", rarity: "rare", icon: "🐍", target: "self",
              summon: "serpent", sumPow: 3, sumPowU: 5,
              text: "Summon Ink Serpent: at end of your turn apply {n} Poison to ALL enemies." },
  // ---- venomflame reactions: Poison + Burn on one spirit detonates ----
  venomflame:{ name: "Venomflame Talisman", cost: 1, type: "attack", rarity: "uncommon", icon: "🧪", target: "enemy",
              dmg: 5, dmgU: 7, poison: 3, poisonU: 4, burn: 2, burnU: 3,
              text: "Deal {d} damage. Apply {n} Poison and Burn. Poison + Burn together DETONATE." },
  catalyst: { name: "Corpse-Oil Catalyst", cost: 1, type: "skill", rarity: "rare", icon: "⚗️", target: "enemy",
              detonate: true, exhaust: true,
              text: "Force a DETONATION: consume ALL Poison and Burn on an enemy for 6 damage per matched pair. Exhaust." },
  // ---- paper-dart archetype: fold 0-cost darts mid-battle, throw the storm ----
  paperdart:{ name: "Paper Dart", cost: 0, type: "attack", rarity: "token", icon: "🎯", target: "enemy",
              dmg: 3, exhaust: true, text: "Deal {d} damage. Exhaust. Folded mid-battle — never joins your deck, vanishes unthrown." },
  dartfold: { name: "Fold the Storm", cost: 1, type: "skill", rarity: "common", icon: "🦢", target: "self",
              darts: 2, dartsU: 3, text: "Add {n} Paper Darts to your hand." },
  dartpierce:{ name: "Dart and Dagger", cost: 1, type: "attack", rarity: "uncommon", icon: "🗡️", target: "enemy",
              dmg: 6, dmgU: 8, darts: 1, dartsU: 2, text: "Deal {d} damage. Add {n} Paper Dart(s) to your hand." },
  dartfan:  { name: "Thousand-Fold Fan", cost: 0, type: "skill", rarity: "uncommon", icon: "🪭", target: "self",
              darts: 3, dartsU: 4, exhaust: true, text: "Add {n} Paper Darts to your hand. Exhaust." },
  cranestorm:{ name: "Thousand Cranes", cost: 2, type: "power", rarity: "rare", icon: "🕊️", target: "self",
              dartPow: 2, text: "Paper Darts deal +2 damage. At the start of your turn, add a Paper Dart to your hand." },
  // ---- mirror archetype: Ephemeral copies of your own talismans.
  //      A copy exhausts when played and vanishes unplayed at turn's
  //      end; mirrors never reflect mirrors, so copies cannot chain. ----
  glassdouble:{ name: "Glass Double", cost: 0, type: "skill", rarity: "common", icon: "🪞", target: "self",
              copyLast: true, energy: 0, energyU: 1, exhaust: true,
              text: "Add an Ephemeral copy of the last talisman you played this combat to your hand. If none, draw 1 card. Exhaust." },
  reflectededge:{ name: "Reflected Edge", cost: 1, type: "attack", rarity: "common", icon: "🗡️", target: "enemy",
              dmg: 5, dmgU: 7, perCopyTurn: 3,
              text: "Deal {d} damage, +3 for each Ephemeral copy you played this turn." },
  secondimage:{ name: "Second Image", cost: 1, type: "skill", rarity: "uncommon", icon: "👥", target: "self",
              copies: 1, copiesU: 2,
              text: "Mirror a random talisman in your hand {n} time(s) — add Ephemeral copies of it." },
  hallmirrors:{ name: "Hall of Mirrors", cost: 2, type: "power", rarity: "rare", icon: "🏮", target: "self",
              mirrorPower: 1,
              text: "The first Attack or Skill you play each turn adds an Ephemeral copy of itself to your hand." },
  shardstorm:{ name: "Shard Storm", cost: 2, type: "attack", rarity: "rare", icon: "💠", target: "all",
              dmg: 4, dmgU: 6, perCopy: 2,
              text: "Deal {d} damage to ALL enemies, +2 for each Ephemeral copy you played this combat." },
  // ---- inscribed talismans: authored by the climber at a rest site.
  //      Form sets the numbers; the instance carries school, rune and
  //      name in c.custom, so no two climbs inscribe the same card.
  //      Rarity "custom" keeps them out of every draft/shop pool. ----
  customblade:{ name: "Inscribed Blade", cost: 1, type: "attack", rarity: "custom", icon: "✍️", target: "enemy",
              dmg: 9, dmgU: 12, text: "Deal {d} damage." },
  customsweep:{ name: "Inscribed Sweep", cost: 1, type: "attack", rarity: "custom", icon: "✍️", target: "all",
              dmg: 6, dmgU: 8, text: "Deal {d} damage to ALL enemies." },
  customward:{ name: "Inscribed Ward", cost: 1, type: "skill", rarity: "custom", icon: "✍️", target: "self",
              blk: 9, blkU: 12, text: "Gain {b} Block." },
  // ---- fuse archetype: light it now, it answers later. A Fuse
  //      talisman does nothing the turn it is played — it queues, ticks
  //      down at each of your turn starts, and fires on schedule for
  //      numbers no instant talisman its cost could afford. Planning
  //      two turns out is the whole build; the queue is always shown. ----
  slowbell: { name: "Slow Bell", cost: 1, type: "skill", rarity: "common", icon: "🔔", target: "self",
              fuse: 1, fuseDmg: 9, fuseDmgU: 13,
              text: "⏳ Fuse 1: at the start of next turn, deal {d} damage to ALL enemies." },
  paperbomb:{ name: "Paper Bomb", cost: 1, type: "skill", rarity: "common", icon: "🧨", target: "enemy",
              fuse: 1, fuseDmg: 16, fuseDmgU: 22,
              text: "⏳ Fuse 1: at the start of next turn, deal {d} damage to this enemy. If it is gone, the weakest spirit takes it." },
  dawnward: { name: "Dawn Ward", cost: 1, type: "skill", rarity: "uncommon", icon: "🌄", target: "self",
              fuse: 1, fuseBlk: 16, fuseBlkU: 22, fuseDraw: 1,
              text: "⏳ Fuse 1: at the start of next turn, gain {b} Block and draw 1 card." },
  twincharge:{ name: "Twin Charge", cost: 1, type: "skill", rarity: "uncommon", icon: "🧵", target: "self",
              fuse: 2, fuseDmg: 14, fuseDmgU: 19, fuseBurn: 2,
              text: "⏳ Fuse 2: in two turns, deal {d} damage to ALL enemies and apply 2 Burn." },
  hundredbells:{ name: "Hundred Bells", cost: 2, type: "skill", rarity: "rare", icon: "🎐", target: "self",
              fuse: 2, fuseDmg: 26, fuseDmgU: 34, exhaust: true,
              text: "⏳ Fuse 2: in two turns, deal {d} damage to ALL enemies. Exhaust." },
  clocktower:{ name: "Clocktower Heart", cost: 1, type: "power", rarity: "rare", icon: "🕰️", target: "self",
              fusePower: 1,
              text: "Whenever a Fuse fires, draw 1 card and gain 4 Block." },
  // ---- shed archetype: some talismans are worth more thrown away.
  //      A Shed talisman pays its 🦋 line only when an effect discards
  //      it — the end-of-turn sweep never triggers it, so the build is
  //      about choosing what leaves your hand, and when. Shed effects
  //      never discard, so a molt can never chain into another molt. ----
  molt:     { name: "Paper Molt", cost: 0, type: "skill", rarity: "common", icon: "🦋", target: "self",
              discardRandom: 1, draw: 2, drawU: 3,
              text: "Discard 1 random other talisman. Draw {n} cards." },
  shedblade:{ name: "Shedding Blade", cost: 1, type: "attack", rarity: "common", icon: "🗡️", target: "enemy",
              dmg: 7, dmgU: 10, discardRandom: 1,
              text: "Deal {d} damage. Discard 1 random other talisman." },
  cocoon:   { name: "Paper Cocoon", cost: 1, type: "skill", rarity: "common", icon: "🐛", target: "self",
              blk: 7, blkU: 10, shedBlk: 9, shedBlkU: 13,
              text: "Gain {b} Block." },
  chrysalis:{ name: "Ember Chrysalis", cost: 1, type: "attack", rarity: "uncommon", icon: "🔥", target: "enemy",
              dmg: 6, dmgU: 9, shedDmg: 10, shedDmgU: 14,
              text: "Deal {d} damage." },
  shedstorm:{ name: "Moltstorm", cost: 1, type: "skill", rarity: "uncommon", icon: "🌪️", target: "self",
              discardHand: true, discardHandBonus: 1, discardHandBonusU: 2,
              text: "Discard your hand. Draw that many cards +1." },
  goldenmolt:{ name: "Golden Molt", cost: 0, type: "skill", rarity: "rare", icon: "✨", target: "self",
              draw: 1, exhaust: true, shedEnergy: 1, shedDraw: 1,
              text: "Draw 1 card. Exhaust." },
  // ---- two-faced talismans: one sheet of paper, inked on both
  //      sides. Play a face and it lands in the discard pile flipped
  //      to its other face, so the next time it cycles back it is a
  //      different talisman — attack becomes ward, day becomes
  //      night. Upgrade, foil, enchantment, evolution and mastery
  //      kills ride the instance across the flip. Only the front
  //      faces are drafted; the backs (rarity "flip") are earned by
  //      playing. Discarding unplayed never flips it. ----
  coinface: { name: "Coin of Two Faces", cost: 1, type: "attack", rarity: "common", icon: "🪙", target: "enemy",
              dmg: 7, dmgU: 10, flipTo: "coinward",
              text: "Deal {d} damage." },
  coinward: { name: "Coin Ward", cost: 1, type: "skill", rarity: "flip", icon: "🛡️", target: "self",
              blk: 8, blkU: 11, flipTo: "coinface",
              text: "Gain {b} Block." },
  dayblade: { name: "Day Blade", cost: 1, type: "attack", rarity: "uncommon", icon: "🌞", target: "enemy",
              dmg: 9, dmgU: 13, flipTo: "nightveil",
              text: "Deal {d} damage." },
  nightveil:{ name: "Night Veil", cost: 1, type: "skill", rarity: "flip", icon: "🌚", target: "self",
              blk: 6, blkU: 9, draw: 1, flipTo: "dayblade",
              text: "Gain {b} Block. Draw 1 card." },
  sunmoon:  { name: "Sun-and-Moon Seal", cost: 2, type: "attack", rarity: "rare", icon: "🌗", target: "all",
              dmg: 11, dmgU: 15, flipTo: "moonmend",
              text: "Deal {d} damage to ALL enemies." },
  moonmend: { name: "Moon Mend", cost: 1, type: "skill", rarity: "flip", icon: "🌙", target: "self",
              blk: 6, blkU: 9, heal: 6, healU: 9, flipTo: "sunmoon",
              text: "Gain {b} Block. Heal {n} HP." },
  // ---- vow talismans: a modest talisman carrying a written promise.
  //      While it rides in your deck (not the sideboard case) the
  //      climb itself counts toward the vow — spirits banished, poison
  //      applied, talismans played. Fulfil it and the reward pays at
  //      once; when the fight ends the talisman burns away and leaves
  //      the deck for good, so a kept vow is also deck-thinning.
  //      Progress rides the instance through saves and Undo; mirror
  //      copies carry no vow, and frozen trials never count. ----
  vowashes: { name: "Vow of Ashes", cost: 1, type: "attack", rarity: "uncommon", icon: "📜", target: "enemy",
              dmg: 8, dmgU: 11,
              vow: { kind: "banish", need: 6, goal: "Banish 6 spirits",
                     reward: "+50 gold" },
              text: "Deal {d} damage." },
  vowvenom: { name: "Vow of Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "📜", target: "enemy",
              poison: 5, poisonU: 7,
              vow: { kind: "poison", need: 24, goal: "Apply 24 Poison",
                     reward: "+4 Max HP and heal 14" },
              text: "Apply {n} Poison." },
  vowechoes:{ name: "Vow of Echoes", cost: 0, type: "skill", rarity: "rare", icon: "📜", target: "self",
              draw: 1, blk: 3, blkU: 6,
              vow: { kind: "play", need: 20, goal: "Play 20 talismans",
                     reward: "+1 Lantern Oil and upgrade a random talisman" },
              text: "Draw 1 card. Gain {b} Block." },
  // ---- sealed talismans: patience, weaponised. A Sealed talisman
  //      is Retain, and every turn it ends still in your hand the
  //      seal drinks lantern-light: +1 charge (cap 3), each charge
  //      adding its printed bonus to damage, Block or Poison. The
  //      card face always quotes the charged number, so holding is
  //      a priced decision — play it modest now, or feed it turns
  //      while the spirits hit you. Playing spends the charge;
  //      the next cycle starts unsealed. Mirror copies arrive
  //      uncharged, and charge never leaves the combat. ----
  sealedblade:{ name: "Sealed Blade", cost: 1, type: "attack", rarity: "common", icon: "🔏", target: "enemy",
              dmg: 6, dmgU: 9, retain: true, sealPer: 3, sealCap: 3,
              text: "Deal {d} damage." },
  sealedward:{ name: "Sealed Ward", cost: 1, type: "skill", rarity: "common", icon: "🧿", target: "self",
              blk: 6, blkU: 9, retain: true, sealPer: 3, sealCap: 3,
              text: "Gain {b} Block." },
  sealedvenom:{ name: "Sealed Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🫙", target: "enemy",
              poison: 3, poisonU: 5, retain: true, sealPer: 2, sealCap: 3,
              text: "Apply {n} Poison." },
  sealedsweep:{ name: "Sealed Sweep", cost: 2, type: "attack", rarity: "uncommon", icon: "🌊", target: "all",
              dmg: 5, dmgU: 8, retain: true, sealPer: 2, sealCap: 3,
              text: "Deal {d} damage to ALL enemies." },
  sealedheart:{ name: "Sealed Heart", cost: 1, type: "power", rarity: "rare", icon: "💟", target: "self",
              sealPower: 1,
              text: "Sealed talismans charge 1 extra at end of turn and their cap rises by 1." },
  grandseal: { name: "Grand Seal", cost: 2, type: "attack", rarity: "rare", icon: "🏮", target: "enemy",
              dmg: 10, dmgU: 14, retain: true, exhaust: true, sealPer: 5, sealCap: 3,
              text: "Deal {d} damage. Exhaust." },
  // ---- dance talismans: the lantern stance is a step, not a switch.
  //      A Dance talisman pays a different line in Bright than in Dim,
  //      quoted live on the face for the stance you stand in — and
  //      playing one unlocks the stance toggle again this turn, so a
  //      hand of dances waltzes Bright-Dim-Bright while ordinary
  //      talismans cash each step. The Dance Heart pays every toggle. ----
  wickstep: { name: "Wick Step", cost: 0, type: "skill", rarity: "common", icon: "💃", target: "self",
              draw: 1, dance: true, brightEnergy: 1, dimBlk: 6, dimBlkU: 9,
              text: "Draw 1 card." },
  flaredance:{ name: "Flare Dance", cost: 1, type: "attack", rarity: "common", icon: "🔥", target: "enemy",
              dmg: 7, dmgU: 10, dance: true, brightDmg: 4, brightDmgU: 6, dimBlk: 6, dimBlkU: 9,
              text: "Deal {d} damage." },
  veilstep: { name: "Veil Step", cost: 1, type: "skill", rarity: "uncommon", icon: "🌫️", target: "self",
              blk: 6, blkU: 9, dance: true, brightDraw: 1, dimThorns: 4,
              text: "Gain {b} Block." },
  moonstep: { name: "Moon Step", cost: 1, type: "skill", rarity: "uncommon", icon: "🌙", target: "enemy",
              poison: 4, poisonU: 6, dance: true, brightWeak: 1, dimHeal: 4,
              text: "Apply {n} Poison." },
  emberwaltz:{ name: "Ember Waltz", cost: 2, type: "attack", rarity: "rare", icon: "🌀", target: "all",
              dmg: 8, dmgU: 11, dance: true, brightBurn: 2, dimBlk: 10, dimBlkU: 14,
              text: "Deal {d} damage to ALL enemies." },
  danceheart:{ name: "Dance Heart", cost: 1, type: "power", rarity: "rare", icon: "💓", target: "self",
              dancePower: 1,
              text: "Whenever you toggle your lantern stance, draw 1 card and gain 4 Block." },
  // ---- edge talismans: where a talisman sits in your hand is a
  //      resource. An Edge talisman pays its printed line anywhere,
  //      but played from the leftmost or rightmost slot of your
  //      hand it pays a second, sharper line — so the order you
  //      play the rest of the hand is the setup: spend the middle
  //      first to walk an Edge talisman out to the rim, or cash it
  //      modest now. A lone talisman is both edges at once. The
  //      badge reads LIVE on the rim and middle in between, and
  //      the damage preview quotes the rim number only when the
  //      card truly stands there. ----
  edgeblade:{ name: "Edge Blade", cost: 1, type: "attack", rarity: "common", icon: "🗡️", target: "enemy",
              dmg: 7, dmgU: 10, edge: true, edgeDmg: 4, edgeDmgU: 6,
              text: "Deal {d} damage." },
  edgeward: { name: "Edge Ward", cost: 1, type: "skill", rarity: "common", icon: "🧱", target: "self",
              blk: 6, blkU: 9, edge: true, edgeBlk: 5, edgeBlkU: 7,
              text: "Gain {b} Block." },
  edgevenom:{ name: "Edge Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🐍", target: "enemy",
              poison: 4, poisonU: 6, edge: true, edgePoison: 3, edgePoisonU: 4,
              text: "Apply {n} Poison." },
  edgestep: { name: "Edge Step", cost: 0, type: "skill", rarity: "uncommon", icon: "👣", target: "self",
              draw: 1, edge: true, edgeEnergy: 1,
              text: "Draw 1 card." },
  edgesweep:{ name: "Edge Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🌾", target: "all",
              dmg: 6, dmgU: 9, edge: true, edgeBurn: 2, edgeDraw: 1,
              text: "Deal {d} damage to ALL enemies." },
  edgeheart:{ name: "Framing Heart", cost: 1, type: "power", rarity: "rare", icon: "🖼️", target: "self",
              edgePower: 1,
              text: "Whenever an Edge talisman triggers from the rim of your hand, draw 1 card and gain 4 Block." },
  // ---- blood-price talismans: the lantern accepts a second
  //      currency. A Blood talisman is priced in your own HP on
  //      top of its Energy — numbers no ordinary talisman its
  //      Energy could afford, paid in the one resource that does
  //      not refill next turn. Block never pays the price; only
  //      real blood does, and the tower refuses a price that
  //      would kill you outright, so a Blood talisman at death's
  //      door simply will not play. Healing, the Blood Heart
  //      engine and a fat health bar turn the price into a plan;
  //      a thin one turns every play into a wager. ----
  bloodblade:{ name: "Blood Blade", cost: 0, type: "attack", rarity: "common", icon: "🩸", target: "enemy",
              dmg: 10, dmgU: 14, blood: 3,
              text: "Deal {d} damage." },
  bloodward: { name: "Blood Ward", cost: 0, type: "skill", rarity: "common", icon: "🩸", target: "self",
              blk: 11, blkU: 15, blood: 3,
              text: "Gain {b} Block." },
  bloodvenom:{ name: "Blood Venom", cost: 0, type: "skill", rarity: "uncommon", icon: "🩸", target: "enemy",
              poison: 7, poisonU: 10, blood: 4,
              text: "Apply {n} Poison." },
  bloodstep: { name: "Blood Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🩸", target: "self",
              draw: 2, energy: 1, exhaust: true, blood: 3,
              text: "Draw 2 cards. Gain 1 Energy. Exhaust." },
  bloodtide: { name: "Blood Tide", cost: 1, type: "attack", rarity: "rare", icon: "🩸", target: "all",
              dmg: 16, dmgU: 22, burn: 2, blood: 6,
              text: "Deal {d} damage to ALL enemies. Apply 2 Burn." },
  bloodheart:{ name: "Blood Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              bloodPower: 1, blood: 4,
              text: "Whenever you pay a Blood price, gain 5 Block and charge Lantern Flare +10%." },
  // ---- all-in talismans: the whole lantern, poured out at once.
  //      An All-In talisman costs X — every point of Energy you
  //      hold — and pays its printed number per point spent, so
  //      the decision is never the card, it is the moment: cash a
  //      modest X now, or bank Energy, wicks and relic arts into
  //      one enormous pour and end the turn empty-handed. At
  //      0 Energy the tower refuses the empty pour outright.
  //      Swift script cannot shave an X; the pour is the price. ----
  allinblade:{ name: "All-In Blade", cost: 0, type: "attack", rarity: "common", icon: "✖️", target: "enemy",
              dmg: 5, dmgU: 7, xcost: true,
              text: "Deal {d} damage per Energy spent." },
  allinward: { name: "All-In Ward", cost: 0, type: "skill", rarity: "common", icon: "✖️", target: "self",
              blk: 6, blkU: 8, xcost: true,
              text: "Gain {b} Block per Energy spent." },
  allinvenom:{ name: "All-In Venom", cost: 0, type: "skill", rarity: "uncommon", icon: "✖️", target: "enemy",
              poison: 3, poisonU: 4, xcost: true,
              text: "Apply {n} Poison per Energy spent." },
  allinstep: { name: "All-In Step", cost: 0, type: "skill", rarity: "uncommon", icon: "✖️", target: "self",
              draw: 1, xcost: true, xDrawBonus: 1, exhaust: true,
              text: "Draw 1 card per Energy spent. Exhaust." },
  allintide: { name: "All-In Tide", cost: 0, type: "attack", rarity: "rare", icon: "🌊", target: "all",
              dmg: 4, dmgU: 6, burn: 1, xcost: true,
              text: "Deal {d} damage and apply 1 Burn to ALL enemies per Energy spent." },
  allinheart:{ name: "All-In Heart", cost: 1, type: "power", rarity: "rare", icon: "🎰", target: "self",
              xPower: 1,
              text: "Whenever you play an All-In talisman spending 3 or more Energy, refund 1 Energy and gain 6 Block." },
  // ---- finale talismans: save the last word for last. A Finale
  //      talisman pays its printed line anywhere, but played as
  //      the last talisman in your hand — or spending your last
  //      Energy — its Finale line pays too, so sequencing the
  //      whole turn around one closing note is the decision. ----
  finaleblade:{ name: "Finale Blade", cost: 1, type: "attack", rarity: "common", icon: "🎆", target: "enemy",
              dmg: 7, dmgU: 10, finale: true, finaleDmg: 6, finaleDmgU: 9,
              text: "Deal {d} damage." },
  finaleward:{ name: "Finale Ward", cost: 1, type: "skill", rarity: "common", icon: "🎆", target: "self",
              blk: 7, blkU: 10, finale: true, finaleBlk: 7, finaleBlkU: 10,
              text: "Gain {b} Block." },
  finalevenom:{ name: "Finale Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🎆", target: "enemy",
              poison: 4, poisonU: 6, finale: true, finalePoison: 4, finalePoisonU: 6,
              text: "Apply {n} Poison." },
  finalestep:{ name: "Finale Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🎆", target: "self",
              draw: 1, finale: true, finaleDraw: 2, finaleEnergy: 1,
              text: "Draw 1 card." },
  finalesweep:{ name: "Finale Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🎆", target: "all",
              dmg: 7, dmgU: 10, finale: true, finaleBurn: 3, finaleDraw: 1,
              text: "Deal {d} damage to ALL enemies." },
  finaleheart:{ name: "Curtain Heart", cost: 1, type: "power", rarity: "rare", icon: "🎭", target: "self",
              finalePower: 1,
              text: "Whenever a Finale talisman closes the turn, draw 1 card and gain 5 Block." },
  // ---- archive talismans: the discard pile is a ledger, and every
  //      two spent talismans shelved there are one Archive step
  //      (cap 6). Archive lines grow with the steps, so cycling a
  //      fat deck first — or holding the ledger card until the pile
  //      is deep — is the decision. Steps are captured before the
  //      play itself joins the pile. ----
  ledgerblade:{ name: "Ledger Blade", cost: 1, type: "attack", rarity: "common", icon: "📚", target: "enemy",
              dmg: 6, dmgU: 9, archive: true, archiveDmg: 1,
              text: "Deal {d} damage." },
  ledgerward:{ name: "Ledger Ward", cost: 1, type: "skill", rarity: "common", icon: "📚", target: "self",
              blk: 6, blkU: 9, archive: true, archiveBlk: 1,
              text: "Gain {b} Block." },
  ledgervenom:{ name: "Ledger Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "📚", target: "enemy",
              poison: 3, poisonU: 5, archive: true, archivePoison: 1,
              text: "Apply {n} Poison." },
  ledgerstep:{ name: "Ledger Step", cost: 0, type: "skill", rarity: "uncommon", icon: "📚", target: "self",
              draw: 1, archive: true, archiveDrawAt: 3, archiveEnergyAt: 6,
              text: "Draw 1 card." },
  ledgersweep:{ name: "Ledger Sweep", cost: 2, type: "attack", rarity: "rare", icon: "📚", target: "all",
              dmg: 5, dmgU: 8, archive: true, archiveDmg: 1, archiveBurnPer: 3,
              text: "Deal {d} damage to ALL enemies." },
  ledgerheart:{ name: "Archivist Heart", cost: 1, type: "power", rarity: "rare", icon: "🗄️", target: "self",
              archive: true, archivePower: 1,
              text: "Archive talismans count +2 steps (cap 6). Whenever you play an Archive talisman with 3 or more steps, draw 1 card and gain 4 Block." },
  // ---- opening talismans: the first word, spoken first. An
  //      Opening talisman pays its printed line anywhere, but
  //      played as the very first talisman of your turn its
  //      Opening line pays too — and only one talisman can open,
  //      so a hand holding two of them must choose which voice
  //      starts the turn. The mirror of Finale. ----
  dawnblade:{ name: "Dawn Blade", cost: 1, type: "attack", rarity: "common", icon: "🌅", target: "enemy",
              dmg: 7, dmgU: 10, opening: true, openingDmg: 6, openingDmgU: 9,
              text: "Deal {d} damage." },
  firstward:{ name: "First Ward", cost: 1, type: "skill", rarity: "common", icon: "🌅", target: "self",
              blk: 7, blkU: 10, opening: true, openingBlk: 7, openingBlkU: 10,
              text: "Gain {b} Block." },
  dawnvenom:{ name: "Dawn Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🌅", target: "enemy",
              poison: 4, poisonU: 6, opening: true, openingPoison: 4, openingPoisonU: 6,
              text: "Apply {n} Poison." },
  dawnstep: { name: "Dawn Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🌅", target: "self",
              draw: 1, opening: true, openingDraw: 1, openingEnergy: 1,
              text: "Draw 1 card." },
  dawnsweep:{ name: "Dawn Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🌅", target: "all",
              dmg: 7, dmgU: 10, opening: true, openingBurn: 3, openingDraw: 1,
              text: "Deal {d} damage to ALL enemies." },
  dawnheart:{ name: "First Light Heart", cost: 1, type: "power", rarity: "rare", icon: "🌄", target: "self",
              opening: true, openingPower: 1,
              text: "Whenever an Opening talisman opens your turn, draw 1 card and gain 5 Block. (This counts, if it opens.)" },
  // ---- wall talismans: your Block is a weapon, not just a shield.
  //      A Wall talisman pays its printed line anywhere, but its
  //      Wall line grows with the Block you are standing behind —
  //      build the wall first, then strike from it. Wall Sweep
  //      spends the whole wall, so the biggest swing leaves you
  //      bare. The badge quotes the live Block, and the damage
  //      preview quotes the wall number. ----
  wallblade:{ name: "Wall Blade", cost: 1, type: "attack", rarity: "common", icon: "🧱", target: "enemy",
              dmg: 5, dmgU: 8, wall: true, wallDmgDiv: 2,
              text: "Deal {d} damage." },
  wallward: { name: "Wall Ward", cost: 1, type: "skill", rarity: "common", icon: "🧱", target: "self",
              blk: 6, blkU: 9, wall: true, wallBlkDiv: 3,
              text: "Gain {b} Block." },
  wallvenom:{ name: "Wall Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🧱", target: "enemy",
              poison: 3, poisonU: 5, wall: true, wallPoisonDiv: 4,
              text: "Apply {n} Poison." },
  wallstep: { name: "Wall Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🧱", target: "self",
              draw: 1, wall: true, wallDrawAt: 12, wallEnergyAt: 24,
              text: "Draw 1 card." },
  wallsweep:{ name: "Wall Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🧱", target: "all",
              dmg: 4, dmgU: 6, wall: true, wallDmgDiv: 3, wallSpend: true,
              text: "Deal {d} damage to ALL enemies." },
  wallheart:{ name: "Wall Heart", cost: 1, type: "power", rarity: "rare", icon: "🏯", target: "self",
              wall: true, wallPower: 1,
              text: "Whenever you play a Wall talisman behind 10 or more Block, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- last-stand talismans: the river at your back. A Last
  //      Stand talisman pays its printed line at full health, but
  //      its Last Stand line grows with the HP you are missing —
  //      healing is no longer free, because every point mended is
  //      a point of desperation spent. Last Sweep mends you after
  //      its swing, trading the stance away. The badge quotes the
  //      missing HP, and the damage preview quotes the number. ----
  lastblade:{ name: "Last Blade", cost: 1, type: "attack", rarity: "common", icon: "🌊", target: "enemy",
              dmg: 6, dmgU: 9, last: true, lastDmgDiv: 5,
              text: "Deal {d} damage." },
  lastward: { name: "Last Ward", cost: 1, type: "skill", rarity: "common", icon: "🌊", target: "self",
              blk: 6, blkU: 9, last: true, lastBlkDiv: 6,
              text: "Gain {b} Block." },
  lastvenom:{ name: "Last Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🌊", target: "enemy",
              poison: 3, poisonU: 5, last: true, lastPoisonDiv: 8,
              text: "Apply {n} Poison." },
  laststep: { name: "Last Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🌊", target: "self",
              draw: 1, last: true, lastDrawAt: 18, lastEnergyAt: 36,
              text: "Draw 1 card." },
  lastsweep:{ name: "Last Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🌊", target: "all",
              dmg: 5, dmgU: 7, last: true, lastDmgDiv: 7, lastMend: 5,
              text: "Deal {d} damage to ALL enemies." },
  lastheart:{ name: "River Heart", cost: 1, type: "power", rarity: "rare", icon: "🏞️", target: "self",
              last: true, lastPower: 1,
              text: "Whenever you play a Last Stand talisman at half HP or less, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- purse talismans: gold is a weapon, not just shop money.
  //      A Purse talisman pays its printed line empty-handed, but
  //      its Purse line grows with the gold you carry (counted up
  //      to 200) — every shop purchase honestly shrinks it, so
  //      hoarding for power and spending for the deck pull against
  //      each other. Purse Sweep throws 40 gold into the swing.
  //      The badge quotes the live purse, and the damage preview
  //      quotes the number. ----
  purseblade:{ name: "Purse Blade", cost: 1, type: "attack", rarity: "common", icon: "👛", target: "enemy",
              dmg: 6, dmgU: 9, purse: true, purseDmgDiv: 25,
              text: "Deal {d} damage." },
  purseward: { name: "Purse Ward", cost: 1, type: "skill", rarity: "common", icon: "👛", target: "self",
              blk: 6, blkU: 9, purse: true, purseBlkDiv: 30,
              text: "Gain {b} Block." },
  pursevenom:{ name: "Purse Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "👛", target: "enemy",
              poison: 3, poisonU: 5, purse: true, pursePoisonDiv: 40,
              text: "Apply {n} Poison." },
  pursestep: { name: "Purse Step", cost: 0, type: "skill", rarity: "uncommon", icon: "👛", target: "self",
              draw: 1, purse: true, purseDrawAt: 75, purseEnergyAt: 150,
              text: "Draw 1 card." },
  pursesweep:{ name: "Purse Sweep", cost: 2, type: "attack", rarity: "rare", icon: "👛", target: "all",
              dmg: 5, dmgU: 7, purse: true, purseDmgDiv: 35, purseSpend: 40,
              text: "Deal {d} damage to ALL enemies." },
  purseheart:{ name: "Merchant Heart", cost: 1, type: "power", rarity: "rare", icon: "🧮", target: "self",
              purse: true, pursePower: 1,
              text: "Whenever you play a Purse talisman carrying 100 or more gold, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- cabinet talismans: the collection is a weapon. A Cabinet
  //      talisman pays its printed line with bare shelves, but its
  //      Cabinet line grows with the relics you carry (counted up
  //      to 8) — every elite, chest and auction lot makes the whole
  //      family stronger, so skipping a relic for gold is a real
  //      price. Cabinet Sweep shuts the doors after its swing and
  //      gains Block for every relic inside. The badge quotes the
  //      live shelves, and the damage preview quotes the number. ----
  cabinetblade:{ name: "Cabinet Blade", cost: 1, type: "attack", rarity: "common", icon: "🗄️", target: "enemy",
              dmg: 6, dmgU: 9, cabinet: true, cabinetDmgPer: 1,
              text: "Deal {d} damage." },
  cabinetward: { name: "Cabinet Ward", cost: 1, type: "skill", rarity: "common", icon: "🗄️", target: "self",
              blk: 6, blkU: 9, cabinet: true, cabinetBlkPer: 1,
              text: "Gain {b} Block." },
  cabinetvenom:{ name: "Cabinet Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🗄️", target: "enemy",
              poison: 3, poisonU: 5, cabinet: true, cabinetPoisonPer: 2,
              text: "Apply {n} Poison." },
  cabinetstep: { name: "Cabinet Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🗄️", target: "self",
              draw: 1, cabinet: true, cabinetDrawAt: 4, cabinetEnergyAt: 7,
              text: "Draw 1 card." },
  cabinetsweep:{ name: "Cabinet Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🗄️", target: "all",
              dmg: 5, dmgU: 7, cabinet: true, cabinetDmgPer: 2, cabinetShut: true,
              text: "Deal {d} damage to ALL enemies." },
  cabinetheart:{ name: "Curator Heart", cost: 1, type: "power", rarity: "rare", icon: "🏛️", target: "self",
              cabinet: true, cabinetPower: 1,
              text: "Whenever you play a Cabinet talisman carrying 4 or more relics, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- altitude talismans: height is a weapon. An Altitude
  //      talisman pays its printed line at the tower's foot, but
  //      its Altitude line grows with how high you stand when you
  //      play it — floor reached, plus 3 per deeper act, counted
  //      up to 18 — so the secret stair, a deeper act and every
  //      floor survived all sharpen the family, while a fresh
  //      climb honestly starts thin. Altitude Sweep breathes the
  //      thin air after its swing and feeds the lantern charge.
  //      The badge quotes the live height, and the damage preview
  //      quotes the number. ----
  altitudeblade:{ name: "Altitude Blade", cost: 1, type: "attack", rarity: "common", icon: "🗼", target: "enemy",
              dmg: 6, dmgU: 9, altitude: true, altitudeDmgPer: 2,
              text: "Deal {d} damage." },
  altitudeward: { name: "Altitude Ward", cost: 1, type: "skill", rarity: "common", icon: "🗼", target: "self",
              blk: 6, blkU: 9, altitude: true, altitudeBlkPer: 2,
              text: "Gain {b} Block." },
  altitudevenom:{ name: "Altitude Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🗼", target: "enemy",
              poison: 3, poisonU: 5, altitude: true, altitudePoisonPer: 3,
              text: "Apply {n} Poison." },
  altitudestep: { name: "Altitude Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🗼", target: "self",
              draw: 1, altitude: true, altitudeDrawAt: 6, altitudeEnergyAt: 11,
              text: "Draw 1 card." },
  altitudesweep:{ name: "Altitude Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🗼", target: "all",
              dmg: 5, dmgU: 7, altitude: true, altitudeDmgPer: 3, altitudeThinAir: true,
              text: "Deal {d} damage to ALL enemies." },
  altitudeheart:{ name: "Summit Heart", cost: 1, type: "power", rarity: "rare", icon: "🏔️", target: "self",
              altitude: true, altitudePower: 1,
              text: "Whenever you play an Altitude talisman standing at height 8 or more, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- handful talismans: a full hand is a weapon. A Handful
  //      talisman pays its printed line alone, but its Handful
  //      line grows with the OTHER talismans beside it in your
  //      hand (counted up to 8) — so draw, retain and scry all
  //      sharpen the family, while spending the hand first
  //      honestly shrinks it. Play it early while the fan is
  //      wide, or hold the fan together and pay for it in tempo.
  //      Handful Sweep fans the whole hand open after its swing
  //      and gains Block for every talisman still held. The
  //      badge quotes the live count, and the damage preview
  //      quotes the number. ----
  handfulblade:{ name: "Handful Blade", cost: 1, type: "attack", rarity: "common", icon: "🤲", target: "enemy",
              dmg: 6, dmgU: 9, handful: true, handfulDmgPer: 1,
              text: "Deal {d} damage." },
  handfulward: { name: "Handful Ward", cost: 1, type: "skill", rarity: "common", icon: "🤲", target: "self",
              blk: 6, blkU: 9, handful: true, handfulBlkPer: 1,
              text: "Gain {b} Block." },
  handfulvenom:{ name: "Handful Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🤲", target: "enemy",
              poison: 3, poisonU: 5, handful: true, handfulPoisonPer: 2,
              text: "Apply {n} Poison." },
  handfulstep: { name: "Handful Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🤲", target: "self",
              draw: 1, handful: true, handfulDrawAt: 4, handfulEnergyAt: 7,
              text: "Draw 1 card." },
  handfulsweep:{ name: "Handful Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🤲", target: "all",
              dmg: 5, dmgU: 7, handful: true, handfulDmgPer: 2, handfulFan: true,
              text: "Deal {d} damage to ALL enemies." },
  handfulheart:{ name: "Open Palm Heart", cost: 1, type: "power", rarity: "rare", icon: "🪬", target: "self",
              handful: true, handfulPower: 1,
              text: "Whenever you play a Handful talisman holding 4 or more other talismans, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- lean talismans: a small deck is a sharp deck. A Lean
  //      talisman pays its printed line in a bloated deck, but
  //      its Lean line grows as the deck shrinks below fourteen
  //      talismans (counted up to 6) — so every purge, skipped
  //      draft and burned vow sharpens the family, while every
  //      card folded in honestly dulls it. Lean Sweep threads
  //      the needle after its swing and gains Block equal to
  //      its leanness. The badge quotes the live count, and the
  //      damage preview quotes the number. ----
  leanblade:  { name: "Lean Blade", cost: 1, type: "attack", rarity: "common", icon: "🪡", target: "enemy",
              dmg: 6, dmgU: 9, lean: true, leanDmgPer: 1,
              text: "Deal {d} damage." },
  leanward:   { name: "Lean Ward", cost: 1, type: "skill", rarity: "common", icon: "🪡", target: "self",
              blk: 6, blkU: 9, lean: true, leanBlkPer: 1,
              text: "Gain {b} Block." },
  leanvenom:  { name: "Lean Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🪡", target: "enemy",
              poison: 3, poisonU: 5, lean: true, leanPoisonPer: 2,
              text: "Apply {n} Poison." },
  leanstep:   { name: "Lean Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🪡", target: "self",
              draw: 1, lean: true, leanDrawAt: 3, leanEnergyAt: 5,
              text: "Draw 1 card." },
  leansweep:  { name: "Lean Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🪡", target: "all",
              dmg: 5, dmgU: 7, lean: true, leanDmgPer: 2, leanThread: true,
              text: "Deal {d} damage to ALL enemies." },
  leanheart:  { name: "Needle Heart", cost: 1, type: "power", rarity: "rare", icon: "🧵", target: "self",
              lean: true, leanPower: 1,
              text: "Whenever you play a Lean talisman with leanness 4 or more, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- ashfall talismans: what you burned still fights. An
  //      Ashfall talisman pays its printed line over a cold
  //      exhaust pile, but its Ashfall line grows with every
  //      talisman already exhausted this combat (counted up
  //      to 8) — so kindling, offerings and one-shot wonders
  //      feed the family, while hoarding them starves it.
  //      Ashfall Sweep then scatters the ashes and gains
  //      Block equal to the count, and exhausts itself into
  //      the pile it just read. The badge quotes the live
  //      count, and the damage preview quotes the number. ----
  ashfallblade:{ name: "Ashfall Blade", cost: 1, type: "attack", rarity: "common", icon: "🌫️", target: "enemy",
              dmg: 6, dmgU: 9, ashfall: true, ashfallDmgPer: 1,
              text: "Deal {d} damage." },
  ashfallward: { name: "Ashfall Ward", cost: 1, type: "skill", rarity: "common", icon: "🌫️", target: "self",
              blk: 6, blkU: 9, ashfall: true, ashfallBlkPer: 1,
              text: "Gain {b} Block." },
  ashfallvenom:{ name: "Ashfall Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🌫️", target: "enemy",
              poison: 3, poisonU: 5, ashfall: true, ashfallPoisonPer: 2,
              text: "Apply {n} Poison." },
  ashfallstep: { name: "Ashfall Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🌫️", target: "self",
              draw: 1, ashfall: true, ashfallDrawAt: 4, ashfallEnergyAt: 7,
              text: "Draw 1 card." },
  ashfallsweep:{ name: "Ashfall Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🌫️", target: "all",
              dmg: 5, dmgU: 7, exhaust: true, ashfall: true, ashfallDmgPer: 2, ashfallScatter: true,
              text: "Deal {d} damage to ALL enemies. Exhaust." },
  ashfallheart:{ name: "Urn Heart", cost: 1, type: "power", rarity: "rare", icon: "⚱️", target: "self",
              ashfall: true, ashfallPower: 1,
              text: "Whenever you play an Ashfall talisman with 4 or more talismans in your Exhaust pile, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- borrowed talismans: the blow aimed at you is a weapon.
  //      Momentum is the gross attack the spirits have already
  //      telegraphed — every 6 incoming damage is one step,
  //      counted up to 8 — so a calm room pays only the printed
  //      line, while a heavy volley feeds the family. Killing
  //      or weakening an attacker first honestly spends the
  //      wind; Borrowed Sweep turns what remains into Block. ----
  borrowedblade:{ name: "Borrowed Blade", cost: 1, type: "attack", rarity: "common", icon: "🌬️", target: "enemy",
              dmg: 6, dmgU: 9, borrowed: true, borrowedDmgPer: 1,
              text: "Deal {d} damage." },
  borrowedward: { name: "Borrowed Ward", cost: 1, type: "skill", rarity: "common", icon: "🌬️", target: "self",
              blk: 6, blkU: 9, borrowed: true, borrowedBlkPer: 1,
              text: "Gain {b} Block." },
  borrowedvenom:{ name: "Borrowed Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🌬️", target: "enemy",
              poison: 3, poisonU: 5, borrowed: true, borrowedPoisonPer: 2,
              text: "Apply {n} Poison." },
  borrowedstep: { name: "Borrowed Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🌬️", target: "self",
              draw: 1, borrowed: true, borrowedDrawAt: 3, borrowedEnergyAt: 6,
              text: "Draw 1 card." },
  borrowedsweep:{ name: "Borrowed Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🌬️", target: "all",
              dmg: 5, dmgU: 7, borrowed: true, borrowedDmgPer: 2, borrowedTurn: true,
              text: "Deal {d} damage to ALL enemies." },
  borrowedheart:{ name: "Wind Heart", cost: 1, type: "power", rarity: "rare", icon: "🌀", target: "self",
              borrowed: true, borrowedPower: 1,
              text: "Whenever you play a Borrowed talisman while 18 or more damage is incoming, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- apothecary talismans: the belt you refuse to drink
  //      is a weapon. Every bottle on the elixir belt is two
  //      Tincture steps (a golden Grand Elixir counts double,
  //      four), counted up to 8 — so a full belt feeds the
  //      family, while quaffing or brewing honestly shrinks
  //      it. Apothecary Sweep uncorks the vapours for Block
  //      without spending a single bottle. ----
  apothblade:  { name: "Apothecary Blade", cost: 1, type: "attack", rarity: "common", icon: "🧪", target: "enemy",
              dmg: 6, dmgU: 9, apoth: true, apothDmgPer: 1,
              text: "Deal {d} damage." },
  apothward:   { name: "Apothecary Ward", cost: 1, type: "skill", rarity: "common", icon: "🧪", target: "self",
              blk: 6, blkU: 9, apoth: true, apothBlkPer: 1,
              text: "Gain {b} Block." },
  apothvenom:  { name: "Apothecary Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🧪", target: "enemy",
              poison: 3, poisonU: 5, apoth: true, apothPoisonPer: 2,
              text: "Apply {n} Poison." },
  apothstep:   { name: "Apothecary Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🧪", target: "self",
              draw: 1, apoth: true, apothDrawAt: 3, apothEnergyAt: 6,
              text: "Draw 1 card." },
  apothsweep:  { name: "Apothecary Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🧪", target: "all",
              dmg: 5, dmgU: 7, apoth: true, apothDmgPer: 2, apothUncork: true,
              text: "Deal {d} damage to ALL enemies." },
  apothheart:  { name: "Still Heart", cost: 1, type: "power", rarity: "rare", icon: "⚗️", target: "self",
              apoth: true, apothPower: 1,
              text: "Whenever you play an Apothecary talisman with 2 or more bottles on your belt, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- soul shard talismans: the shards you refuse to forge
  //      are a weapon. Every Soul Shard carried in the lantern
  //      is one Facet step, counted up to 8 — so saving toward
  //      the Master Forge feeds the family, while melting four
  //      or eight at a rest site honestly shrinks it. Soul
  //      Shard Sweep rings the shards for Block and spends
  //      none of them. ----
  shardblade:  { name: "Soul Shard Blade", cost: 1, type: "attack", rarity: "common", icon: "💎", target: "enemy",
              dmg: 6, dmgU: 9, shardborn: true, shardDmgPer: 1,
              text: "Deal {d} damage." },
  shardward:   { name: "Soul Shard Ward", cost: 1, type: "skill", rarity: "common", icon: "💎", target: "self",
              blk: 6, blkU: 9, shardborn: true, shardBlkPer: 1,
              text: "Gain {b} Block." },
  shardvenom:  { name: "Soul Shard Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "💎", target: "enemy",
              poison: 3, poisonU: 5, shardborn: true, shardPoisonPer: 2,
              text: "Apply {n} Poison." },
  shardstep:   { name: "Soul Shard Step", cost: 0, type: "skill", rarity: "uncommon", icon: "💎", target: "self",
              draw: 1, shardborn: true, shardDrawAt: 3, shardEnergyAt: 6,
              text: "Draw 1 card." },
  shardsweep:  { name: "Soul Shard Sweep", cost: 2, type: "attack", rarity: "rare", icon: "💎", target: "all",
              dmg: 5, dmgU: 7, shardborn: true, shardDmgPer: 2, shardRing: true,
              text: "Deal {d} damage to ALL enemies." },
  shardheart:  { name: "Facet Heart", cost: 1, type: "power", rarity: "rare", icon: "🔷", target: "self",
              shardborn: true, shardPower: 1,
              text: "Whenever you play a Soul Shard talisman while carrying 4 or more Soul Shards, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- kindled talismans: the ultimate you refuse to unleash
  //      is a weapon. Every full 10% of signature-ultimate
  //      charge held is one Kindling step, counted up to 8 —
  //      so a lantern nursed toward full feeds the family,
  //      while unleashing it (or a Wick Moth drinking it)
  //      honestly shrinks it back to a cold wick. Kindled
  //      Sweep fans the held flame for Block and spends no
  //      charge at all. ----
  kindledblade: { name: "Kindled Blade", cost: 1, type: "attack", rarity: "common", icon: "🕯️", target: "enemy",
              dmg: 6, dmgU: 9, kindled: true, kindledDmgPer: 1,
              text: "Deal {d} damage." },
  kindledward:  { name: "Kindled Ward", cost: 1, type: "skill", rarity: "common", icon: "🕯️", target: "self",
              blk: 6, blkU: 9, kindled: true, kindledBlkPer: 1,
              text: "Gain {b} Block." },
  kindledvenom: { name: "Kindled Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🕯️", target: "enemy",
              poison: 3, poisonU: 5, kindled: true, kindledPoisonPer: 2,
              text: "Apply {n} Poison." },
  kindledstep:  { name: "Kindled Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🕯️", target: "self",
              draw: 1, kindled: true, kindledDrawAt: 3, kindledEnergyAt: 6,
              text: "Draw 1 card." },
  kindledsweep: { name: "Kindled Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🕯️", target: "all",
              dmg: 5, dmgU: 7, kindled: true, kindledDmgPer: 2, kindledFan: true,
              text: "Deal {d} damage to ALL enemies." },
  kindledheart: { name: "Kindled Heart", cost: 1, type: "power", rarity: "rare", icon: "❤️‍🔥", target: "self",
              kindled: true, kindledPower: 1,
              text: "Whenever you play a Kindled talisman while your ultimate is 40% or more charged, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- brimful talismans: the lantern oil you refuse to
  //      burn is a weapon. Every flask of Lantern Oil still
  //      in reserve is two Sheen steps, counted up to 8 —
  //      so a full reserve feeds the family, while spending
  //      an oil art honestly dims it back toward a dry lamp.
  //      Brimful Sweep lets the sheen catch the light for
  //      Block and burns no oil at all. ----
  brimblade: { name: "Brimful Blade", cost: 1, type: "attack", rarity: "common", icon: "🪔", target: "enemy",
              dmg: 6, dmgU: 9, brimful: true, brimDmgPer: 1,
              text: "Deal {d} damage." },
  brimward:  { name: "Brimful Ward", cost: 1, type: "skill", rarity: "common", icon: "🪔", target: "self",
              blk: 6, blkU: 9, brimful: true, brimBlkPer: 1,
              text: "Gain {b} Block." },
  brimvenom: { name: "Brimful Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🪔", target: "enemy",
              poison: 3, poisonU: 5, brimful: true, brimPoisonPer: 2,
              text: "Apply {n} Poison." },
  brimstep:  { name: "Brimful Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🪔", target: "self",
              draw: 1, brimful: true, brimDrawAt: 3, brimEnergyAt: 6,
              text: "Draw 1 card." },
  brimsweep: { name: "Brimful Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🪔", target: "all",
              dmg: 5, dmgU: 7, brimful: true, brimDmgPer: 2, brimSheen: true,
              text: "Deal {d} damage to ALL enemies." },
  brimheart: { name: "Brim Heart", cost: 1, type: "power", rarity: "rare", icon: "💛", target: "self",
              brimful: true, brimPower: 1,
              text: "Whenever you play a Brimful talisman while holding 2 or more Lantern Oil, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- crescendo talismans: the turn itself gets louder.
  //      Every talisman already played this turn is one
  //      Crescendo step, counted up to 8 — so cheap openers,
  //      paper darts and draw chains feed the family, while
  //      leading with it honestly pays only the first note.
  //      Crescendo Sweep lets the drumroll settle for Block
  //      and spends no combo at all. ----
  crescblade: { name: "Crescendo Blade", cost: 1, type: "attack", rarity: "common", icon: "🎼", target: "enemy",
              dmg: 6, dmgU: 9, crescendo: true, crescDmgPer: 1,
              text: "Deal {d} damage." },
  crescward:  { name: "Crescendo Ward", cost: 1, type: "skill", rarity: "common", icon: "🎼", target: "self",
              blk: 6, blkU: 9, crescendo: true, crescBlkPer: 1,
              text: "Gain {b} Block." },
  crescvenom: { name: "Crescendo Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🎼", target: "enemy",
              poison: 3, poisonU: 5, crescendo: true, crescPoisonPer: 2,
              text: "Apply {n} Poison." },
  crescstep:  { name: "Crescendo Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🎼", target: "self",
              draw: 1, crescendo: true, crescDrawAt: 3, crescEnergyAt: 6,
              text: "Draw 1 card." },
  crescsweep: { name: "Crescendo Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🎼", target: "all",
              dmg: 5, dmgU: 7, crescendo: true, crescDmgPer: 2, crescSettle: true,
              text: "Deal {d} damage to ALL enemies." },
  crescheart: { name: "Crescendo Heart", cost: 1, type: "power", rarity: "rare", icon: "🥁", target: "self",
              crescendo: true, crescPower: 1,
              text: "Whenever you play a Crescendo talisman after 3 or more talismans already played this turn, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- miasma talismans: the poison already in their
  //      paper is a weapon. Every 3 Poison stacked across
  //      living spirits is one Miasma step, counted up to
  //      8 — so poisoning first and striking second feeds
  //      the family, while a clean room honestly pays only
  //      the printed line. Miasma Sweep stirs the fog for
  //      Block and spends no poison at all. ----
  miasmablade: { name: "Miasma Blade", cost: 1, type: "attack", rarity: "common", icon: "☣️", target: "enemy",
              dmg: 6, dmgU: 9, miasma: true, miasmaDmgPer: 1,
              text: "Deal {d} damage." },
  miasmaward:  { name: "Miasma Ward", cost: 1, type: "skill", rarity: "common", icon: "☣️", target: "self",
              blk: 6, blkU: 9, miasma: true, miasmaBlkPer: 1,
              text: "Gain {b} Block." },
  miasmavenom: { name: "Miasma Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "☣️", target: "enemy",
              poison: 3, poisonU: 5, miasma: true, miasmaPoisonPer: 2,
              text: "Apply {n} Poison." },
  miasmastep:  { name: "Miasma Step", cost: 0, type: "skill", rarity: "uncommon", icon: "☣️", target: "self",
              draw: 1, miasma: true, miasmaDrawAt: 3, miasmaEnergyAt: 6,
              text: "Draw 1 card." },
  miasmasweep: { name: "Miasma Sweep", cost: 2, type: "attack", rarity: "rare", icon: "☣️", target: "all",
              dmg: 5, dmgU: 7, miasma: true, miasmaDmgPer: 2, miasmaStir: true,
              text: "Deal {d} damage to ALL enemies." },
  miasmaheart: { name: "Miasma Heart", cost: 1, type: "power", rarity: "rare", icon: "🫁", target: "self",
              miasma: true, miasmaPower: 1,
              text: "Whenever you play a Miasma talisman while living spirits carry 9 or more Poison between them, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- scar talismans: the wounds already torn in their
  //      paper are a weapon. Every 10 HP missing across
  //      living spirits is one Scar step, counted up to
  //      8 — so wounding first and striking second feeds
  //      the family, while an unscarred room honestly
  //      pays only the printed line. Scar Sweep tears
  //      the scars wider for Block and mends nothing. ----
  scarblade: { name: "Scar Blade", cost: 1, type: "attack", rarity: "common", icon: "🩹", target: "enemy",
              dmg: 6, dmgU: 9, scar: true, scarDmgPer: 1,
              text: "Deal {d} damage." },
  scarward:  { name: "Scar Ward", cost: 1, type: "skill", rarity: "common", icon: "🩹", target: "self",
              blk: 6, blkU: 9, scar: true, scarBlkPer: 1,
              text: "Gain {b} Block." },
  scarvenom: { name: "Scar Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🩹", target: "enemy",
              poison: 3, poisonU: 5, scar: true, scarPoisonPer: 2,
              text: "Apply {n} Poison." },
  scarstep:  { name: "Scar Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🩹", target: "self",
              draw: 1, scar: true, scarDrawAt: 3, scarEnergyAt: 6,
              text: "Draw 1 card." },
  scarsweep: { name: "Scar Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🩹", target: "all",
              dmg: 5, dmgU: 7, scar: true, scarDmgPer: 2, scarTear: true,
              text: "Deal {d} damage to ALL enemies." },
  scarheart: { name: "Scar Heart", cost: 1, type: "power", rarity: "rare", icon: "❤️‍🩹", target: "self",
              scar: true, scarPower: 1,
              text: "Whenever you play a Scar talisman while living spirits are missing 30 or more HP between them, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- pyre talismans: the fire already eating their
  //      paper is a weapon. Every 3 Burn stacked across
  //      living spirits is one Pyre step, counted up to
  //      8 — so lighting them first and striking second
  //      feeds the family, while an unlit room honestly
  //      pays only the printed line. Pyre Sweep fans the
  //      flames for Block and spends no Burn at all;
  //      Pyre Venom feeds the fire it reads. ----
  pyreblade: { name: "Pyre Blade", cost: 1, type: "attack", rarity: "common", icon: "🔥", target: "enemy",
              dmg: 6, dmgU: 9, pyre: true, pyreDmgPer: 1,
              text: "Deal {d} damage." },
  pyreward:  { name: "Pyre Ward", cost: 1, type: "skill", rarity: "common", icon: "🔥", target: "self",
              blk: 6, blkU: 9, pyre: true, pyreBlkPer: 1,
              text: "Gain {b} Block." },
  pyrevenom: { name: "Pyre Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🔥", target: "enemy",
              burn: 3, burnU: 5, pyre: true, pyreBurnPer: 2,
              text: "Apply {n} Burn." },
  pyrestep:  { name: "Pyre Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🔥", target: "self",
              draw: 1, pyre: true, pyreDrawAt: 3, pyreEnergyAt: 6,
              text: "Draw 1 card." },
  pyresweep: { name: "Pyre Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🔥", target: "all",
              dmg: 5, dmgU: 7, pyre: true, pyreDmgPer: 2, pyreFan: true,
              text: "Deal {d} damage to ALL enemies." },
  pyrelung:  { name: "Pyre Lung", cost: 1, type: "power", rarity: "rare", icon: "🌋", target: "self",
              pyre: true, pyrePower: 1,
              text: "Whenever you play a Pyre talisman while living spirits carry 9 or more Burn between them, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- unravel talismans: the loose threads already
  //      hanging off their paper are a weapon. Every
  //      2 Weak + Vulnerable stacked across living
  //      spirits is one Unravel step, counted up to
  //      8 — so cursing them first and pulling second
  //      feeds the family, while a tidy room honestly
  //      pays only the printed line. Unravel Sweep
  //      pulls the threads for Block and spends no
  //      curse at all; Unravel Venom loosens the
  //      thread it reads. ----
  unravelblade: { name: "Unravel Blade", cost: 1, type: "attack", rarity: "common", icon: "🧶", target: "enemy",
              dmg: 6, dmgU: 9, unravel: true, unravelDmgPer: 1,
              text: "Deal {d} damage." },
  unravelward:  { name: "Unravel Ward", cost: 1, type: "skill", rarity: "common", icon: "🧶", target: "self",
              blk: 6, blkU: 9, unravel: true, unravelBlkPer: 1,
              text: "Gain {b} Block." },
  unravelvenom: { name: "Unravel Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🧶", target: "enemy",
              vuln: 2, vulnU: 3, unravel: true, unravelVulnPer: 2,
              text: "Apply {n} Vulnerable." },
  unravelstep:  { name: "Unravel Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🧶", target: "self",
              draw: 1, unravel: true, unravelDrawAt: 3, unravelEnergyAt: 6,
              text: "Draw 1 card." },
  unravelsweep: { name: "Unravel Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🧶", target: "all",
              dmg: 5, dmgU: 7, unravel: true, unravelDmgPer: 2, unravelPull: true,
              text: "Deal {d} damage to ALL enemies." },
  unravelheart: { name: "Unravel Heart", cost: 1, type: "power", rarity: "rare", icon: "🪢", target: "self",
              unravel: true, unravelPower: 1,
              text: "Whenever you play an Unravel talisman while living spirits carry 6 or more Weak + Vulnerable between them, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- throng talismans: the crowd itself is a
  //      weapon. Every living spirit past the first
  //      is 3 Throng steps, counted up to 8 — so
  //      leaving the room full and striking second
  //      feeds the family, while a lone spirit
  //      honestly pays only the printed line, and
  //      banishing one thins the crowd it reads.
  //      Throng Sweep gathers the crowd for Block;
  //      Throng Venom poisons one of the many. ----
  throngblade: { name: "Throng Blade", cost: 1, type: "attack", rarity: "common", icon: "👥", target: "enemy",
              dmg: 6, dmgU: 9, throng: true, throngDmgPer: 1,
              text: "Deal {d} damage." },
  throngward:  { name: "Throng Ward", cost: 1, type: "skill", rarity: "common", icon: "👥", target: "self",
              blk: 6, blkU: 9, throng: true, throngBlkPer: 1,
              text: "Gain {b} Block." },
  throngvenom: { name: "Throng Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "👥", target: "enemy",
              poison: 3, poisonU: 5, throng: true, throngPoisonPer: 2,
              text: "Apply {n} Poison." },
  throngstep:  { name: "Throng Step", cost: 0, type: "skill", rarity: "uncommon", icon: "👥", target: "self",
              draw: 1, throng: true, throngDrawAt: 3, throngEnergyAt: 6,
              text: "Draw 1 card." },
  throngsweep: { name: "Throng Sweep", cost: 2, type: "attack", rarity: "rare", icon: "👥", target: "all",
              dmg: 5, dmgU: 7, throng: true, throngDmgPer: 2, throngGather: true,
              text: "Deal {d} damage to ALL enemies." },
  throngheart: { name: "Throng Heart", cost: 1, type: "power", rarity: "rare", icon: "🫂", target: "self",
              throng: true, throngPower: 1,
              text: "Whenever you play a Throng talisman while 3 or more spirits stand living, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- reserve talismans: the energy you refuse
  //      to spend first is a weapon. Every point of
  //      Energy held when the talisman is played is
  //      2 Reserve steps, counted up to 8 — captured
  //      before its own cost leaves, so leading with
  //      it at a full lantern feeds the family, while
  //      spending down first honestly starves it.
  //      Reserve Sweep banks the surplus for Block
  //      and spends no extra Energy. ----
  reserveblade: { name: "Reserve Blade", cost: 1, type: "attack", rarity: "common", icon: "🔋", target: "enemy",
              dmg: 6, dmgU: 9, reserve: true, reserveDmgPer: 1,
              text: "Deal {d} damage." },
  reserveward:  { name: "Reserve Ward", cost: 1, type: "skill", rarity: "common", icon: "🔋", target: "self",
              blk: 6, blkU: 9, reserve: true, reserveBlkPer: 1,
              text: "Gain {b} Block." },
  reservevenom: { name: "Reserve Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🔋", target: "enemy",
              poison: 3, poisonU: 5, reserve: true, reservePoisonPer: 2,
              text: "Apply {n} Poison." },
  reservestep:  { name: "Reserve Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🔋", target: "self",
              draw: 1, reserve: true, reserveDrawAt: 3, reserveEnergyAt: 6,
              text: "Draw 1 card." },
  reservesweep: { name: "Reserve Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🔋", target: "all",
              dmg: 5, dmgU: 7, reserve: true, reserveDmgPer: 2, reserveBank: true,
              text: "Deal {d} damage to ALL enemies." },
  reserveheart: { name: "Reserve Heart", cost: 1, type: "power", rarity: "rare", icon: "🔌", target: "self",
              reserve: true, reservePower: 1,
              text: "Whenever you play a Reserve talisman while holding 3 or more Energy, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- patience talismans: the long night itself
  //      is a weapon. Every turn already survived
  //      past the first is 1 Patience step, counted
  //      up to 8 — so a fight that drags feeds the
  //      family, while a swift kill honestly
  //      starves it, and the Midnight Toll from
  //      turn 9 makes waiting a real race.
  //      Patience Sweep lets the night settle for
  //      Block equal to your Patience. ----
  patienceblade: { name: "Patience Blade", cost: 1, type: "attack", rarity: "common", icon: "🌌", target: "enemy",
              dmg: 6, dmgU: 9, patience: true, patienceDmgPer: 1,
              text: "Deal {d} damage." },
  patienceward:  { name: "Patience Ward", cost: 1, type: "skill", rarity: "common", icon: "🌌", target: "self",
              blk: 6, blkU: 9, patience: true, patienceBlkPer: 1,
              text: "Gain {b} Block." },
  patiencevenom: { name: "Patience Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🌌", target: "enemy",
              poison: 3, poisonU: 5, patience: true, patiencePoisonPer: 2,
              text: "Apply {n} Poison." },
  patiencestep:  { name: "Patience Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🌌", target: "self",
              draw: 1, patience: true, patienceDrawAt: 3, patienceEnergyAt: 6,
              text: "Draw 1 card." },
  patiencesweep: { name: "Patience Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🌌", target: "all",
              dmg: 5, dmgU: 7, patience: true, patienceDmgPer: 2, patienceSettle: true,
              text: "Deal {d} damage to ALL enemies." },
  patienceheart: { name: "Patience Heart", cost: 1, type: "power", rarity: "rare", icon: "🌠", target: "self",
              patience: true, patiencePower: 1,
              text: "Whenever you play a Patience talisman on turn 4 or later, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- well talismans: the draw pile itself
  //      is a weapon. Every 2 talismans still
  //      waiting in the draw pile are 1 Well
  //      step, counted up to 8 — so striking
  //      while the well is deep feeds the
  //      family, while drawing it shallow
  //      honestly starves it until the discard
  //      reshuffles back in. Well Sweep scoops
  //      the well for Block equal to its steps. ----
  wellblade: { name: "Well Blade", cost: 1, type: "attack", rarity: "common", icon: "⛲", target: "enemy",
              dmg: 6, dmgU: 9, well: true, wellDmgPer: 1,
              text: "Deal {d} damage." },
  wellward:  { name: "Well Ward", cost: 1, type: "skill", rarity: "common", icon: "⛲", target: "self",
              blk: 6, blkU: 9, well: true, wellBlkPer: 1,
              text: "Gain {b} Block." },
  wellvenom: { name: "Well Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "⛲", target: "enemy",
              poison: 3, poisonU: 5, well: true, wellPoisonPer: 2,
              text: "Apply {n} Poison." },
  wellstep:  { name: "Well Step", cost: 0, type: "skill", rarity: "uncommon", icon: "⛲", target: "self",
              draw: 1, well: true, wellDrawAt: 3, wellEnergyAt: 6,
              text: "Draw 1 card." },
  wellsweep: { name: "Well Sweep", cost: 2, type: "attack", rarity: "rare", icon: "⛲", target: "all",
              dmg: 5, dmgU: 7, well: true, wellDmgPer: 2, wellScoop: true,
              text: "Deal {d} damage to ALL enemies." },
  wellheart: { name: "Well Heart", cost: 1, type: "power", rarity: "rare", icon: "💧", target: "self",
              well: true, wellPower: 1,
              text: "Whenever you play a Well talisman while 8 or more talismans wait in your draw pile, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- craft talismans: the work already
  //      done on the deck itself is a weapon.
  //      Every upgraded talisman in your deck
  //      is 1 Craft step, counted up to 8 —
  //      so smithing at rest sites, fusing and
  //      drafting already-upgraded rares feed
  //      the family, while a raw unworked deck
  //      honestly starves it. Cased sideboard
  //      talismans do not count: the work must
  //      ride in the deck. Craft Sweep polishes
  //      the whole deck for Block equal to its
  //      steps. ----
  craftblade: { name: "Craft Blade", cost: 1, type: "attack", rarity: "common", icon: "🛠️", target: "enemy",
              dmg: 6, dmgU: 9, craft: true, craftDmgPer: 1,
              text: "Deal {d} damage." },
  craftward:  { name: "Craft Ward", cost: 1, type: "skill", rarity: "common", icon: "🛠️", target: "self",
              blk: 6, blkU: 9, craft: true, craftBlkPer: 1,
              text: "Gain {b} Block." },
  craftvenom: { name: "Craft Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🛠️", target: "enemy",
              poison: 3, poisonU: 5, craft: true, craftPoisonPer: 2,
              text: "Apply {n} Poison." },
  craftstep:  { name: "Craft Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🛠️", target: "self",
              draw: 1, craft: true, craftDrawAt: 3, craftEnergyAt: 6,
              text: "Draw 1 card." },
  craftsweep: { name: "Craft Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🛠️", target: "all",
              dmg: 5, dmgU: 7, craft: true, craftDmgPer: 2, craftPolish: true,
              text: "Deal {d} damage to ALL enemies." },
  craftheart: { name: "Craft Heart", cost: 1, type: "power", rarity: "rare", icon: "⚒️", target: "self",
              craft: true, craftPower: 1,
              text: "Whenever you play a Craft talisman while 4 or more talismans in your deck are upgraded, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- tally talismans: every spirit you
  //      have banished this climb is a notch
  //      on the lantern post, and the notches
  //      fight. One Tally step per 4 spirits
  //      banished this run, counted up to 8 —
  //      so the family starts honest and
  //      printed-only on floor 1 and grows
  //      teeth as the climb's record deepens.
  //      Captures and banishes both notch;
  //      paying a spirit off with paper money
  //      does not. Tally Sweep carves the
  //      record for Block equal to its steps.
  tallyblade: { name: "Tally Blade", cost: 1, type: "attack", rarity: "common", icon: "🪵", target: "enemy",
              dmg: 6, dmgU: 9, tally: true, tallyDmgPer: 1,
              text: "Deal {d} damage." },
  tallyward:  { name: "Tally Ward", cost: 1, type: "skill", rarity: "common", icon: "🪵", target: "self",
              blk: 6, blkU: 9, tally: true, tallyBlkPer: 1,
              text: "Gain {b} Block." },
  tallyvenom: { name: "Tally Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🪵", target: "enemy",
              poison: 3, poisonU: 5, tally: true, tallyPoisonPer: 2,
              text: "Apply {n} Poison." },
  tallystep:  { name: "Tally Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🪵", target: "self",
              draw: 1, tally: true, tallyDrawAt: 3, tallyEnergyAt: 6,
              text: "Draw 1 card." },
  tallysweep: { name: "Tally Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🪵", target: "all",
              dmg: 5, dmgU: 7, tally: true, tallyDmgPer: 2, tallyCarve: true,
              text: "Deal {d} damage to ALL enemies." },
  tallyheart: { name: "Tally Heart", cost: 1, type: "power", rarity: "rare", icon: "📿", target: "self",
              tally: true, tallyPower: 1,
              text: "Whenever you play a Tally talisman after banishing 16 or more spirits this climb, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- gleam talismans: the gold leaf in
  //      your deck catches the lantern light
  //      and the shine itself fights. One
  //      Gleam step per foil talisman in
  //      your deck, counted up to 8 — cased
  //      sideboard foils shine for nobody.
  //      A matte deck pays only the printed
  //      line; draft the gilded rares and
  //      keep them in the deck. Gleam Sweep
  //      turns the shine outward for Block
  //      equal to its steps.
  gleamblade: { name: "Gleam Blade", cost: 1, type: "attack", rarity: "common", icon: "✨", target: "enemy",
              dmg: 6, dmgU: 9, gleam: true, gleamDmgPer: 1,
              text: "Deal {d} damage." },
  gleamward:  { name: "Gleam Ward", cost: 1, type: "skill", rarity: "common", icon: "✨", target: "self",
              blk: 6, blkU: 9, gleam: true, gleamBlkPer: 1,
              text: "Gain {b} Block." },
  gleamvenom: { name: "Gleam Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "✨", target: "enemy",
              poison: 3, poisonU: 5, gleam: true, gleamPoisonPer: 2,
              text: "Apply {n} Poison." },
  gleamstep:  { name: "Gleam Step", cost: 0, type: "skill", rarity: "uncommon", icon: "✨", target: "self",
              draw: 1, gleam: true, gleamDrawAt: 3, gleamEnergyAt: 6,
              text: "Draw 1 card." },
  gleamsweep: { name: "Gleam Sweep", cost: 2, type: "attack", rarity: "rare", icon: "✨", target: "all",
              dmg: 5, dmgU: 7, gleam: true, gleamDmgPer: 2, gleamShine: true,
              text: "Deal {d} damage to ALL enemies." },
  gleamheart: { name: "Gleam Heart", cost: 1, type: "power", rarity: "rare", icon: "🌟", target: "self",
              gleam: true, gleamPower: 1,
              text: "Whenever you play a Gleam talisman while 4 or more talismans in your deck are foil, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- prism talismans: one school is a
  //      note, four schools are a chord.
  //      Prism steps read the distinct
  //      schools riding in your deck:
  //      1 school = 0 steps, 2 = 2, 3 = 4,
  //      all 4 = 6. Cased sideboard schools
  //      sing for nobody. A one-school deck
  //      pays only the printed line; draft
  //      across the schools — the same
  //      spread that answers Bane and
  //      starves Adaptation — and the chord
  //      fights. Prism Sweep refracts the
  //      chord into Block equal to its steps.
  prismblade: { name: "Prism Blade", cost: 1, type: "attack", rarity: "common", icon: "🌈", target: "enemy",
              dmg: 6, dmgU: 9, prism: true, prismDmgPer: 1,
              text: "Deal {d} damage." },
  prismward:  { name: "Prism Ward", cost: 1, type: "skill", rarity: "common", icon: "🌈", target: "self",
              blk: 6, blkU: 9, prism: true, prismBlkPer: 1,
              text: "Gain {b} Block." },
  prismvenom: { name: "Prism Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🌈", target: "enemy",
              poison: 3, poisonU: 5, prism: true, prismPoisonPer: 2,
              text: "Apply {n} Poison." },
  prismstep:  { name: "Prism Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🌈", target: "self",
              draw: 1, prism: true, prismDrawAt: 4, prismEnergyAt: 6,
              text: "Draw 1 card." },
  prismsweep: { name: "Prism Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🌈", target: "all",
              dmg: 5, dmgU: 7, prism: true, prismDmgPer: 2, prismRefract: true,
              text: "Deal {d} damage to ALL enemies." },
  prismheart: { name: "Prism Heart", cost: 1, type: "power", rarity: "rare", icon: "🔷", target: "self",
              prism: true, prismPower: 1,
              text: "Whenever you play a Prism talisman while 3 or more schools ride in your deck, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- breach talismans: the wall they
  //      hide behind is a weapon. Breach
  //      steps read the total Block standing
  //      across living spirits: 1 step per
  //      4 Block, counted up to 8. Against
  //      bare paper one pays only its printed
  //      line; let them turtle up — armored
  //      affixes, boss phases, block intents
  //      — and every point of their wall
  //      sharpens the ram. Breach Sweep
  //      shatters the wall into Block of
  //      your own equal to its steps.
  breachblade: { name: "Breach Blade", cost: 1, type: "attack", rarity: "common", icon: "🧱", target: "enemy",
              dmg: 6, dmgU: 9, breach: true, breachDmgPer: 1,
              text: "Deal {d} damage." },
  breachward:  { name: "Breach Ward", cost: 1, type: "skill", rarity: "common", icon: "🧱", target: "self",
              blk: 6, blkU: 9, breach: true, breachBlkPer: 1,
              text: "Gain {b} Block." },
  breachvenom: { name: "Breach Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🧱", target: "enemy",
              poison: 3, poisonU: 5, breach: true, breachPoisonPer: 2,
              text: "Apply {n} Poison." },
  breachstep:  { name: "Breach Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🧱", target: "self",
              draw: 1, breach: true, breachDrawAt: 3, breachEnergyAt: 6,
              text: "Draw 1 card." },
  breachsweep: { name: "Breach Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🧱", target: "all",
              dmg: 5, dmgU: 7, breach: true, breachDmgPer: 2, breachShatter: true,
              text: "Deal {d} damage to ALL enemies." },
  breachheart: { name: "Breach Heart", cost: 1, type: "power", rarity: "rare", icon: "🔨", target: "self",
              breach: true, breachPower: 1,
              text: "Whenever you play a Breach talisman while living spirits hold 12 or more Block between them, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- hexbound talismans: the curses you
  //      carry are a weapon. Hex steps read
  //      the curses riding in your deck: 3
  //      steps per curse, counted up to 8.
  //      A clean deck pays only the printed
  //      line; take the relic and the Doubt,
  //      drink and the Wound, and every curse
  //      you refused to purge sharpens the
  //      hex. Hex Sweep turns the curse
  //      outward into Block of your own
  //      equal to its steps, spending none.
  hexblade: { name: "Hex Blade", cost: 1, type: "attack", rarity: "common", icon: "🧿", target: "enemy",
              dmg: 6, dmgU: 9, hexbound: true, hexDmgPer: 1,
              text: "Deal {d} damage." },
  hexward:  { name: "Hex Ward", cost: 1, type: "skill", rarity: "common", icon: "🧿", target: "self",
              blk: 6, blkU: 9, hexbound: true, hexBlkPer: 1,
              text: "Gain {b} Block." },
  hexvenom: { name: "Hex Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🧿", target: "enemy",
              poison: 3, poisonU: 5, hexbound: true, hexPoisonPer: 2,
              text: "Apply {n} Poison." },
  hexstep:  { name: "Hex Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🧿", target: "self",
              draw: 1, hexbound: true, hexDrawAt: 3, hexEnergyAt: 6,
              text: "Draw 1 card." },
  hexsweep: { name: "Hex Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🧿", target: "all",
              dmg: 5, dmgU: 7, hexbound: true, hexDmgPer: 2, hexTurn: true,
              text: "Deal {d} damage to ALL enemies." },
  hexheart: { name: "Hex Heart", cost: 1, type: "power", rarity: "rare", icon: "🖤", target: "self",
              hexbound: true, hexPower: 1,
              text: "Whenever you play a Hexbound talisman while 2 or more curses ride in your deck, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- debtbound talismans: the ledger
  //      you owe is a weapon. Debt steps
  //      read your Paper Credit debt: one
  //      step per 25 gold owed, counted up
  //      to 8. A clear ledger pays only the
  //      printed line; buy on credit, let
  //      interest breathe, and strike
  //      before you repay — the Collector
  //      is already coming either way.
  //      Debt Sweep shows the ledger and
  //      gains Block equal to its steps,
  //      repaying nothing.
  debtblade: { name: "Debt Blade", cost: 1, type: "attack", rarity: "common", icon: "📜", target: "enemy",
              dmg: 6, dmgU: 9, debtbound: true, debtDmgPer: 1,
              text: "Deal {d} damage." },
  debtward:  { name: "Debt Ward", cost: 1, type: "skill", rarity: "common", icon: "📜", target: "self",
              blk: 6, blkU: 9, debtbound: true, debtBlkPer: 1,
              text: "Gain {b} Block." },
  debtvenom: { name: "Debt Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "📜", target: "enemy",
              poison: 3, poisonU: 5, debtbound: true, debtPoisonPer: 2,
              text: "Apply {n} Poison." },
  debtstep:  { name: "Debt Step", cost: 0, type: "skill", rarity: "uncommon", icon: "📜", target: "self",
              draw: 1, debtbound: true, debtDrawAt: 3, debtEnergyAt: 6,
              text: "Draw 1 card." },
  debtsweep: { name: "Debt Sweep", cost: 2, type: "attack", rarity: "rare", icon: "📜", target: "all",
              dmg: 5, dmgU: 7, debtbound: true, debtDmgPer: 2, debtShow: true,
              text: "Deal {d} damage to ALL enemies." },
  debtheart: { name: "Debt Heart", cost: 1, type: "power", rarity: "rare", icon: "🧾", target: "self",
              debtbound: true, debtPower: 1,
              text: "Whenever you play a Debtbound talisman while you owe 75 or more gold on the ledger, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- briar talismans: the thorns you
  //      wear are a weapon. Briar steps
  //      read your standing Thorns: one
  //      step per 2 Thorns, counted up
  //      to 8. Bare skin pays only the
  //      printed line; grow the hedge
  //      first — gravedigger, thorn crown,
  //      thorn seals — then strike from
  //      inside it. Briar Sweep fans the
  //      hedge and gains Block equal to
  //      its steps, spending no thorn.
  briarblade: { name: "Briar Blade", cost: 1, type: "attack", rarity: "common", icon: "🌵", target: "enemy",
              dmg: 6, dmgU: 9, briar: true, briarDmgPer: 1,
              text: "Deal {d} damage." },
  briarward:  { name: "Briar Ward", cost: 1, type: "skill", rarity: "common", icon: "🌵", target: "self",
              blk: 6, blkU: 9, briar: true, briarBlkPer: 1,
              text: "Gain {b} Block." },
  briarvenom: { name: "Briar Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🌵", target: "enemy",
              poison: 3, poisonU: 5, briar: true, briarPoisonPer: 2,
              text: "Apply {n} Poison." },
  briarstep:  { name: "Briar Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🌵", target: "self",
              draw: 1, briar: true, briarDrawAt: 3, briarEnergyAt: 6,
              text: "Draw 1 card." },
  briarsweep: { name: "Briar Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🌵", target: "all",
              dmg: 5, dmgU: 7, briar: true, briarDmgPer: 2, briarFan: true,
              text: "Deal {d} damage to ALL enemies." },
  briarheart: { name: "Briar Heart", cost: 1, type: "power", rarity: "rare", icon: "🌿", target: "self",
              briar: true, briarPower: 1,
              text: "Whenever you play a Briar talisman while wearing 6 or more Thorns, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- might talismans: your Strength
  //      counts twice. Might steps read
  //      the Strength standing on you:
  //      one step per point, counted up
  //      to 8 — on top of the Strength
  //      every attack already adds. Weak
  //      arms pay only the printed line;
  //      raise Strength first — oath,
  //      relics, wound whispers — then
  //      strike with both hands. Might
  //      Sweep flexes for Block equal to
  //      its steps, spending no Strength.
  mightblade: { name: "Might Blade", cost: 1, type: "attack", rarity: "common", icon: "💪", target: "enemy",
              dmg: 5, dmgU: 8, might: true, mightDmgPer: 1,
              text: "Deal {d} damage." },
  mightward:  { name: "Might Ward", cost: 1, type: "skill", rarity: "common", icon: "💪", target: "self",
              blk: 6, blkU: 9, might: true, mightBlkPer: 1,
              text: "Gain {b} Block." },
  mightvenom: { name: "Might Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "💪", target: "enemy",
              poison: 3, poisonU: 5, might: true, mightPoisonPer: 2,
              text: "Apply {n} Poison." },
  mightstep:  { name: "Might Step", cost: 0, type: "skill", rarity: "uncommon", icon: "💪", target: "self",
              draw: 1, might: true, mightDrawAt: 3, mightEnergyAt: 6,
              text: "Draw 1 card." },
  mightsweep: { name: "Might Sweep", cost: 2, type: "attack", rarity: "rare", icon: "💪", target: "all",
              dmg: 4, dmgU: 6, might: true, mightDmgPer: 2, mightFlex: true,
              text: "Deal {d} damage to ALL enemies." },
  mightheart: { name: "Might Heart", cost: 1, type: "power", rarity: "rare", icon: "🏋️", target: "self",
              might: true, mightPower: 1,
              text: "Whenever you play a Might talisman while you have 3 or more Strength, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- grace talismans: your Dexterity
  //      counts twice. Grace steps read
  //      the Dexterity standing on you:
  //      one step per point, counted up
  //      to 8 — on top of the Dexterity
  //      every Block card already adds.
  //      Stiff feet pay only the printed
  //      line; raise Dexterity first —
  //      paper armor, jade spine, bastion
  //      set — then dance. Grace Sweep
  //      pirouettes for Block equal to
  //      its steps, spending no Dexterity.
  graceblade: { name: "Grace Blade", cost: 1, type: "attack", rarity: "common", icon: "🩰", target: "enemy",
              dmg: 6, dmgU: 9, grace: true, graceDmgPer: 1,
              text: "Deal {d} damage." },
  graceward:  { name: "Grace Ward", cost: 1, type: "skill", rarity: "common", icon: "🩰", target: "self",
              blk: 5, blkU: 8, grace: true, graceBlkPer: 1,
              text: "Gain {b} Block." },
  gracevenom: { name: "Grace Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🩰", target: "enemy",
              poison: 3, poisonU: 5, grace: true, gracePoisonPer: 2,
              text: "Apply {n} Poison." },
  gracestep:  { name: "Grace Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🩰", target: "self",
              draw: 1, grace: true, graceDrawAt: 3, graceEnergyAt: 6,
              text: "Draw 1 card." },
  gracesweep: { name: "Grace Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🩰", target: "all",
              dmg: 5, dmgU: 7, grace: true, graceDmgPer: 2, gracePirouette: true,
              text: "Deal {d} damage to ALL enemies." },
  graceheart: { name: "Grace Heart", cost: 1, type: "power", rarity: "rare", icon: "🦢", target: "self",
              grace: true, gracePower: 1,
              text: "Whenever you play a Grace talisman while you have 3 or more Dexterity, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- tyrant talismans: the spirits'
  //      own Strength is turned against
  //      them. Tyrant steps read the
  //      total Strength standing on
  //      living spirits: one step per
  //      point, counted up to 8. A meek
  //      room pays only the printed
  //      line; enraged bosses, buffing
  //      spirits, elite affixes and the
  //      Midnight Toll all feed it, and
  //      banishing a strong spirit
  //      honestly shrinks the count.
  //      Tyrant Sweep then bows to no
  //      one and gains Block equal to
  //      its steps, spending none of
  //      their Strength.
  tyrantblade: { name: "Tyrant Blade", cost: 1, type: "attack", rarity: "common", icon: "👑", target: "enemy",
              dmg: 6, dmgU: 9, tyrant: true, tyrantDmgPer: 1,
              text: "Deal {d} damage." },
  tyrantward:  { name: "Tyrant Ward", cost: 1, type: "skill", rarity: "common", icon: "👑", target: "self",
              blk: 6, blkU: 9, tyrant: true, tyrantBlkPer: 1,
              text: "Gain {b} Block." },
  tyrantvenom: { name: "Tyrant Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "👑", target: "enemy",
              poison: 3, poisonU: 5, tyrant: true, tyrantPoisonPer: 2,
              text: "Apply {n} Poison." },
  tyrantstep:  { name: "Tyrant Step", cost: 0, type: "skill", rarity: "uncommon", icon: "👑", target: "self",
              draw: 1, tyrant: true, tyrantDrawAt: 3, tyrantEnergyAt: 6,
              text: "Draw 1 card." },
  tyrantsweep: { name: "Tyrant Sweep", cost: 2, type: "attack", rarity: "rare", icon: "👑", target: "all",
              dmg: 5, dmgU: 7, tyrant: true, tyrantDmgPer: 2, tyrantBow: true,
              text: "Deal {d} damage to ALL enemies." },
  tyrantheart: { name: "Tyrant Heart", cost: 1, type: "power", rarity: "rare", icon: "🦁", target: "self",
              tyrant: true, tyrantPower: 1,
              text: "Whenever you play a Tyrant talisman while living spirits have 3 or more total Strength, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- burden talismans: the curses
  //      standing on you are carried,
  //      not merely suffered. Burden
  //      steps read your own Weak and
  //      Vulnerable together: two steps
  //      per stack, counted up to 8.
  //      Clean shoulders pay only the
  //      printed line; enemy curses,
  //      weekly laws and stance prices
  //      all load the pack, and letting
  //      the stacks fade honestly
  //      lightens it. Burden Sweep then
  //      shoulders the load for Block
  //      equal to its steps, cleansing
  //      neither Weak nor Vulnerable.
  burdenblade: { name: "Burden Blade", cost: 1, type: "attack", rarity: "common", icon: "🎒", target: "enemy",
              dmg: 6, dmgU: 9, burden: true, burdenDmgPer: 1,
              text: "Deal {d} damage." },
  burdenward:  { name: "Burden Ward", cost: 1, type: "skill", rarity: "common", icon: "🎒", target: "self",
              blk: 6, blkU: 9, burden: true, burdenBlkPer: 1,
              text: "Gain {b} Block." },
  burdenvenom: { name: "Burden Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🎒", target: "enemy",
              poison: 3, poisonU: 5, burden: true, burdenPoisonPer: 2,
              text: "Apply {n} Poison." },
  burdenstep:  { name: "Burden Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🎒", target: "self",
              draw: 1, burden: true, burdenDrawAt: 3, burdenEnergyAt: 6,
              text: "Draw 1 card." },
  burdensweep: { name: "Burden Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🎒", target: "all",
              dmg: 5, dmgU: 7, burden: true, burdenDmgPer: 2, burdenShoulder: true,
              text: "Deal {d} damage to ALL enemies." },
  burdenheart: { name: "Burden Heart", cost: 1, type: "power", rarity: "rare", icon: "❤️‍🩹", target: "self",
              burden: true, burdenPower: 1,
              text: "Whenever you play a Burden talisman while you carry 2 or more stacks of Weak and Vulnerable combined, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- plate talismans: the plated
  //      armor standing on you is a
  //      weapon, not only a wall.
  //      Plate steps read your Plated
  //      Armor — one step per point,
  //      counted up to 8. Unarmored
  //      pays only the printed line;
  //      Stone Skin, Aegis of Dawn and
  //      the jade spine plate you
  //      first, then strike from
  //      inside the armor. Plate
  //      Sweep rings the plates for
  //      Block equal to its steps,
  //      spending no Plated Armor —
  //      it still pays its Block at
  //      end of turn.
  plateblade: { name: "Plate Blade", cost: 1, type: "attack", rarity: "common", icon: "🛡️", target: "enemy",
              dmg: 6, dmgU: 9, plate: true, plateDmgPer: 1,
              text: "Deal {d} damage." },
  plateward:  { name: "Plate Ward", cost: 1, type: "skill", rarity: "common", icon: "🛡️", target: "self",
              blk: 6, blkU: 9, plate: true, plateBlkPer: 1,
              text: "Gain {b} Block." },
  platevenom: { name: "Plate Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🛡️", target: "enemy",
              poison: 3, poisonU: 5, plate: true, platePoisonPer: 2,
              text: "Apply {n} Poison." },
  platestep:  { name: "Plate Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🛡️", target: "self",
              draw: 1, plate: true, plateDrawAt: 3, plateEnergyAt: 6,
              text: "Draw 1 card." },
  platesweep: { name: "Plate Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🛡️", target: "all",
              dmg: 5, dmgU: 7, plate: true, plateDmgPer: 2, plateRing: true,
              text: "Deal {d} damage to ALL enemies." },
  plateheart: { name: "Plate Heart", cost: 1, type: "power", rarity: "rare", icon: "⚙️", target: "self",
              plate: true, platePower: 1,
              text: "Whenever you play a Plate talisman while wearing 4 or more Plated Armor, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- household talismans: the
  //      servants standing beside
  //      you are a weapon, not only
  //      end-of-turn help. Household
  //      steps read the combined
  //      power of your paper servant
  //      and your Soulbound Servant
  //      — one step per 2 power,
  //      counted up to 8. An empty
  //      room pays only the printed
  //      line; summon, empower or
  //      bind a soul first, then
  //      strike with the household
  //      behind you. Household Sweep
  //      calls the household to
  //      witness for Block equal to
  //      its steps, spending none of
  //      their power — they still
  //      act at end of turn.
  houseblade: { name: "Household Blade", cost: 1, type: "attack", rarity: "common", icon: "🏠", target: "enemy",
              dmg: 6, dmgU: 9, household: true, householdDmgPer: 1,
              text: "Deal {d} damage." },
  houseward:  { name: "Household Ward", cost: 1, type: "skill", rarity: "common", icon: "🏠", target: "self",
              blk: 6, blkU: 9, household: true, householdBlkPer: 1,
              text: "Gain {b} Block." },
  housevenom: { name: "Household Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🏠", target: "enemy",
              poison: 3, poisonU: 5, household: true, householdPoisonPer: 2,
              text: "Apply {n} Poison." },
  housestep:  { name: "Household Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🏠", target: "self",
              draw: 1, household: true, householdDrawAt: 3, householdEnergyAt: 6,
              text: "Draw 1 card." },
  housesweep: { name: "Household Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🏠", target: "all",
              dmg: 5, dmgU: 7, household: true, householdDmgPer: 2, householdWitness: true,
              text: "Deal {d} damage to ALL enemies." },
  househeart: { name: "Household Heart", cost: 1, type: "power", rarity: "rare", icon: "🫖", target: "self",
              household: true, householdPower: 1,
              text: "Whenever you play a Household talisman while your servants hold 8 or more total power, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- topple talismans: the
  //      cracked paper legs under
  //      living spirits are a
  //      weapon. Topple steps read
  //      the total Poise already
  //      worn away across living
  //      spirits — one step per 6
  //      missing Poise, counted up
  //      to 8. Steady legs pay only
  //      the printed line; wear
  //      their stance down first,
  //      then strike while they
  //      sway. Topple Sweep leans
  //      on the sway for Block
  //      without restoring or
  //      spending any Poise — a
  //      stagger still resets the
  //      bar taller, so cash the
  //      wobble before it breaks.
  toppleblade: { name: "Topple Blade", cost: 1, type: "attack", rarity: "common", icon: "💫", target: "enemy",
              dmg: 6, dmgU: 9, topple: true, toppleDmgPer: 1,
              text: "Deal {d} damage." },
  toppleward:  { name: "Topple Ward", cost: 1, type: "skill", rarity: "common", icon: "💫", target: "self",
              blk: 6, blkU: 9, topple: true, toppleBlkPer: 1,
              text: "Gain {b} Block." },
  topplevenom: { name: "Topple Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "💫", target: "enemy",
              poison: 3, poisonU: 5, topple: true, topplePoisonPer: 2,
              text: "Apply {n} Poison." },
  topplestep:  { name: "Topple Step", cost: 0, type: "skill", rarity: "uncommon", icon: "💫", target: "self",
              draw: 1, topple: true, toppleDrawAt: 3, toppleEnergyAt: 6,
              text: "Draw 1 card." },
  topplesweep: { name: "Topple Sweep", cost: 2, type: "attack", rarity: "rare", icon: "💫", target: "all",
              dmg: 5, dmgU: 7, topple: true, toppleDmgPer: 2, toppleLean: true,
              text: "Deal {d} damage to ALL enemies." },
  toppleheart: { name: "Topple Heart", cost: 1, type: "power", rarity: "rare", icon: "🌀", target: "self",
              topple: true, topplePower: 1,
              text: "Whenever you play a Topple talisman while living spirits are missing 18 or more total Poise, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- decree talismans: the laws
  //      you signed are a weapon.
  //      Decree steps read every
  //      Tower Decree and Soul Pact
  //      standing on the climb —
  //      two steps per signed law,
  //      counted up to 8. A climb
  //      under no law pays only the
  //      printed line; sign the
  //      contracts, take the decrees
  //      at the stair, and strike
  //      with the whole statute
  //      book behind the blow.
  //      Decree Sweep reads the
  //      laws aloud for Block and
  //      repeals none of them.
  decreeblade: { name: "Decree Blade", cost: 1, type: "attack", rarity: "common", icon: "⚖️", target: "enemy",
              dmg: 6, dmgU: 9, decree: true, decreeDmgPer: 1,
              text: "Deal {d} damage." },
  decreeward:  { name: "Decree Ward", cost: 1, type: "skill", rarity: "common", icon: "⚖️", target: "self",
              blk: 6, blkU: 9, decree: true, decreeBlkPer: 1,
              text: "Gain {b} Block." },
  decreevenom: { name: "Decree Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "⚖️", target: "enemy",
              poison: 3, poisonU: 5, decree: true, decreePoisonPer: 2,
              text: "Apply {n} Poison." },
  decreestep:  { name: "Decree Step", cost: 0, type: "skill", rarity: "uncommon", icon: "⚖️", target: "self",
              draw: 1, decree: true, decreeDrawAt: 3, decreeEnergyAt: 6,
              text: "Draw 1 card." },
  decreesweep: { name: "Decree Sweep", cost: 2, type: "attack", rarity: "rare", icon: "⚖️", target: "all",
              dmg: 5, dmgU: 7, decree: true, decreeDmgPer: 2, decreeProclaim: true,
              text: "Deal {d} damage to ALL enemies." },
  decreeheart: { name: "Decree Heart", cost: 1, type: "power", rarity: "rare", icon: "📜", target: "self",
              decree: true, decreePower: 1,
              text: "Whenever you play a Decree talisman while 2 or more laws stand signed on your climb, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- ordeal talismans: the
  //      hardships you swore are
  //      a weapon. Ordeal steps
  //      read the Ascension level
  //      and every challenge
  //      modifier standing on
  //      your climb — one step
  //      per hardship, counted
  //      up to 8. A gentle climb
  //      pays only its printed
  //      line; swear the thin
  //      paper and the glass
  //      lantern, climb at
  //      Ascension, and strike
  //      with the whole weight
  //      of the road behind the
  //      blow. Ordeal Sweep
  //      shoulders the climb
  //      for Block and sheds
  //      none of its hardships.
  ordealblade: { name: "Ordeal Blade", cost: 1, type: "attack", rarity: "common", icon: "⛓️", target: "enemy",
              dmg: 6, dmgU: 9, ordeal: true, ordealDmgPer: 1,
              text: "Deal {d} damage." },
  ordealward:  { name: "Ordeal Ward", cost: 1, type: "skill", rarity: "common", icon: "⛓️", target: "self",
              blk: 6, blkU: 9, ordeal: true, ordealBlkPer: 1,
              text: "Gain {b} Block." },
  ordealvenom: { name: "Ordeal Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "⛓️", target: "enemy",
              poison: 3, poisonU: 5, ordeal: true, ordealPoisonPer: 2,
              text: "Apply {n} Poison." },
  ordealstep:  { name: "Ordeal Step", cost: 0, type: "skill", rarity: "uncommon", icon: "⛓️", target: "self",
              draw: 1, ordeal: true, ordealDrawAt: 3, ordealEnergyAt: 6,
              text: "Draw 1 card." },
  ordealsweep: { name: "Ordeal Sweep", cost: 2, type: "attack", rarity: "rare", icon: "⛓️", target: "all",
              dmg: 5, dmgU: 7, ordeal: true, ordealDmgPer: 2, ordealShoulder: true,
              text: "Deal {d} damage to ALL enemies." },
  ordealheart: { name: "Ordeal Heart", cost: 1, type: "power", rarity: "rare", icon: "🏔️", target: "self",
              ordeal: true, ordealPower: 1,
              text: "Whenever you play an Ordeal talisman while 3 or more hardships stand on your climb, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- flawless talismans: the
  //      untouched chain is a
  //      weapon. Flawless steps
  //      read the flawless
  //      streak — battles won
  //      without losing HP,
  //      chained — two steps
  //      per link, counted up
  //      to 8. No streak pays
  //      only its printed line;
  //      block the big hits,
  //      heal back to the line
  //      and finish untouched,
  //      and every link you
  //      kept strikes with you.
  //      One wounded win breaks
  //      the chain to zero.
  //      Flawless Sweep keeps
  //      the chain for Block
  //      and spends none of it.
  flawblade: { name: "Flawless Blade", cost: 1, type: "attack", rarity: "common", icon: "🔗", target: "enemy",
              dmg: 6, dmgU: 9, flawless: true, flawDmgPer: 1,
              text: "Deal {d} damage." },
  flawward:  { name: "Flawless Ward", cost: 1, type: "skill", rarity: "common", icon: "🔗", target: "self",
              blk: 6, blkU: 9, flawless: true, flawBlkPer: 1,
              text: "Gain {b} Block." },
  flawvenom: { name: "Flawless Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🔗", target: "enemy",
              poison: 3, poisonU: 5, flawless: true, flawPoisonPer: 2,
              text: "Apply {n} Poison." },
  flawstep:  { name: "Flawless Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🔗", target: "self",
              draw: 1, flawless: true, flawDrawAt: 3, flawEnergyAt: 6,
              text: "Draw 1 card." },
  flawsweep: { name: "Flawless Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🔗", target: "all",
              dmg: 5, dmgU: 7, flawless: true, flawDmgPer: 2, flawKeep: true,
              text: "Deal {d} damage to ALL enemies." },
  flawheart: { name: "Flawless Heart", cost: 1, type: "power", rarity: "rare", icon: "🌟", target: "self",
              flawless: true, flawPower: 1,
              text: "Whenever you play a Flawless talisman while a flawless streak of 2 or more stands, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- pace talismans: the
  //      lead over your rival
  //      climber is a weapon.
  //      Pace steps read how
  //      many floors you stand
  //      above the rival on
  //      the same stairs — two
  //      steps per floor of
  //      lead, counted up to
  //      8. Tied or trailing
  //      pays only its printed
  //      line, so take the
  //      secret stair, claim
  //      the race gates first
  //      and stay ahead — the
  //      rival moves every
  //      room you enter, and
  //      a lead left unspent
  //      is a lead they close.
  //      Pace Sweep plants the
  //      flag for Block and
  //      spends none of it.
  paceblade: { name: "Pace Blade", cost: 1, type: "attack", rarity: "common", icon: "🏁", target: "enemy",
              dmg: 6, dmgU: 9, pace: true, paceDmgPer: 1,
              text: "Deal {d} damage." },
  paceward:  { name: "Pace Ward", cost: 1, type: "skill", rarity: "common", icon: "🏁", target: "self",
              blk: 6, blkU: 9, pace: true, paceBlkPer: 1,
              text: "Gain {b} Block." },
  pacevenom: { name: "Pace Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🏁", target: "enemy",
              poison: 3, poisonU: 5, pace: true, pacePoisonPer: 2,
              text: "Apply {n} Poison." },
  pacestep:  { name: "Pace Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🏁", target: "self",
              draw: 1, pace: true, paceDrawAt: 3, paceEnergyAt: 6,
              text: "Draw 1 card." },
  pacesweep: { name: "Pace Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🏁", target: "all",
              dmg: 5, dmgU: 7, pace: true, paceDmgPer: 2, paceFlag: true,
              text: "Deal {d} damage to ALL enemies." },
  paceheart: { name: "Pace Heart", cost: 1, type: "power", rarity: "rare", icon: "🚩", target: "self",
              pace: true, pacePower: 1,
              text: "Whenever you play a Pace talisman while you lead your rival climber by 2 or more floors, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- arsenal talismans: the
  //      relic arts still
  //      glowing are a weapon.
  //      Arsenal steps read how
  //      many active relic arts
  //      stand ready off
  //      cooldown — three steps
  //      per ready art, counted
  //      up to 8. No ready art
  //      pays only its printed
  //      line, so strike from
  //      a full rack before you
  //      spend the arts, and
  //      let the cooldowns come
  //      back around. Arsenal
  //      Sweep salutes the rack
  //      for Block and cools
  //      nothing down.
  arsenalblade: { name: "Arsenal Blade", cost: 1, type: "attack", rarity: "common", icon: "⚔️", target: "enemy",
              dmg: 6, dmgU: 9, arsenal: true, arsenalDmgPer: 1,
              text: "Deal {d} damage." },
  arsenalward:  { name: "Arsenal Ward", cost: 1, type: "skill", rarity: "common", icon: "⚔️", target: "self",
              blk: 6, blkU: 9, arsenal: true, arsenalBlkPer: 1,
              text: "Gain {b} Block." },
  arsenalvenom: { name: "Arsenal Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "⚔️", target: "enemy",
              poison: 3, poisonU: 5, arsenal: true, arsenalPoisonPer: 2,
              text: "Apply {n} Poison." },
  arsenalstep:  { name: "Arsenal Step", cost: 0, type: "skill", rarity: "uncommon", icon: "⚔️", target: "self",
              draw: 1, arsenal: true, arsenalDrawAt: 3, arsenalEnergyAt: 6,
              text: "Draw 1 card." },
  arsenalsweep: { name: "Arsenal Sweep", cost: 2, type: "attack", rarity: "rare", icon: "⚔️", target: "all",
              dmg: 5, dmgU: 7, arsenal: true, arsenalDmgPer: 2, arsenalSalute: true,
              text: "Deal {d} damage to ALL enemies." },
  arsenalheart: { name: "Arsenal Heart", cost: 1, type: "power", rarity: "rare", icon: "🗡️", target: "self",
              arsenal: true, arsenalPower: 1,
              text: "Whenever you play an Arsenal talisman while 2 or more relic arts stand ready, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- spotlight talismans: how
  //      long the lantern's Focus
  //      has burned on one spirit
  //      is a weapon. Spotlight
  //      steps read the age of
  //      the mark — two steps
  //      for every turn it has
  //      held, counted up to 8.
  //      No mark pays only its
  //      printed line, so pin
  //      the light early and let
  //      it cook; moving the
  //      mark or banishing the
  //      spirit resets the age.
  //      Spotlight Sweep basks
  //      in the beam for Block
  //      and dims nothing.
  spotlightblade: { name: "Spotlight Blade", cost: 1, type: "attack", rarity: "common", icon: "🔆", target: "enemy",
              dmg: 6, dmgU: 9, spotlight: true, spotlightDmgPer: 1,
              text: "Deal {d} damage." },
  spotlightward:  { name: "Spotlight Ward", cost: 1, type: "skill", rarity: "common", icon: "🔆", target: "self",
              blk: 6, blkU: 9, spotlight: true, spotlightBlkPer: 1,
              text: "Gain {b} Block." },
  spotlightvenom: { name: "Spotlight Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🔆", target: "enemy",
              poison: 3, poisonU: 5, spotlight: true, spotlightPoisonPer: 2,
              text: "Apply {n} Poison." },
  spotlightstep:  { name: "Spotlight Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🔆", target: "self",
              draw: 1, spotlight: true, spotlightDrawAt: 3, spotlightEnergyAt: 6,
              text: "Draw 1 card." },
  spotlightsweep: { name: "Spotlight Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🔆", target: "all",
              dmg: 5, dmgU: 7, spotlight: true, spotlightDmgPer: 2, spotlightBask: true,
              text: "Deal {d} damage to ALL enemies." },
  spotlightheart: { name: "Spotlight Heart", cost: 1, type: "power", rarity: "rare", icon: "💡", target: "self",
              spotlight: true, spotlightPower: 1,
              text: "Whenever you play a Spotlight talisman while the lantern's Focus has held for 2 or more turns, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- cased talismans: what
  //      you set aside in the
  //      sideboard case is a
  //      weapon. Cased steps
  //      read the talismans
  //      riding in the case —
  //      three steps for every
  //      one cased, counted up
  //      to 8. An empty case
  //      pays only its printed
  //      line, so case the
  //      answers you are not
  //      drawing; swapping one
  //      back into the deck
  //      honestly shrinks the
  //      count. Cased Sweep
  //      answers the case for
  //      Block and empties
  //      nothing.
  casedblade: { name: "Cased Blade", cost: 1, type: "attack", rarity: "common", icon: "🗃️", target: "enemy",
              dmg: 6, dmgU: 9, cased: true, casedDmgPer: 1,
              text: "Deal {d} damage." },
  casedward:  { name: "Cased Ward", cost: 1, type: "skill", rarity: "common", icon: "🗃️", target: "self",
              blk: 6, blkU: 9, cased: true, casedBlkPer: 1,
              text: "Gain {b} Block." },
  casedvenom: { name: "Cased Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🗃️", target: "enemy",
              poison: 3, poisonU: 5, cased: true, casedPoisonPer: 2,
              text: "Apply {n} Poison." },
  casedstep:  { name: "Cased Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🗃️", target: "self",
              draw: 1, cased: true, casedDrawAt: 3, casedEnergyAt: 6,
              text: "Draw 1 card." },
  casedsweep: { name: "Cased Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🗃️", target: "all",
              dmg: 5, dmgU: 7, cased: true, casedDmgPer: 2, casedAnswer: true,
              text: "Deal {d} damage to ALL enemies." },
  casedheart: { name: "Cased Heart", cost: 1, type: "power", rarity: "rare", icon: "🧳", target: "self",
              cased: true, casedPower: 1,
              text: "Whenever you play a Cased talisman while 2 or more talismans ride in the sideboard case, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- seasoned talismans:
  //      the inscriptions your
  //      deck has earned are a
  //      weapon. Seasoned steps
  //      read the total mastery
  //      tiers standing in your
  //      deck — two steps for
  //      every tier, counted up
  //      to 8. A green deck pays
  //      only its printed line,
  //      so let your old
  //      talismans finish what
  //      they start; purging a
  //      veteran honestly
  //      shrinks the count.
  //      Seasoned Sweep salutes
  //      the veterans for Block
  //      and spends no tier.
  seasonedblade: { name: "Seasoned Blade", cost: 1, type: "attack", rarity: "common", icon: "✒️", target: "enemy",
              dmg: 6, dmgU: 9, seasoned: true, seasonedDmgPer: 1,
              text: "Deal {d} damage." },
  seasonedward:  { name: "Seasoned Ward", cost: 1, type: "skill", rarity: "common", icon: "✒️", target: "self",
              blk: 6, blkU: 9, seasoned: true, seasonedBlkPer: 1,
              text: "Gain {b} Block." },
  seasonedvenom: { name: "Seasoned Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "✒️", target: "enemy",
              poison: 3, poisonU: 5, seasoned: true, seasonedPoisonPer: 2,
              text: "Apply {n} Poison." },
  seasonedstep:  { name: "Seasoned Step", cost: 0, type: "skill", rarity: "uncommon", icon: "✒️", target: "self",
              draw: 1, seasoned: true, seasonedDrawAt: 3, seasonedEnergyAt: 6,
              text: "Draw 1 card." },
  seasonedsweep: { name: "Seasoned Sweep", cost: 2, type: "attack", rarity: "rare", icon: "✒️", target: "all",
              dmg: 5, dmgU: 7, seasoned: true, seasonedDmgPer: 2, seasonedSalute: true,
              text: "Deal {d} damage to ALL enemies." },
  seasonedheart: { name: "Seasoned Heart", cost: 1, type: "power", rarity: "rare", icon: "🖋️", target: "self",
              seasoned: true, seasonedPower: 1,
              text: "Whenever you play a Seasoned talisman while your deck stands at 3 or more total mastery tiers, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- momentum talismans:
  //      the damage already
  //      dealt is a weapon.
  //      Momentum steps read
  //      the real HP removed
  //      since you last ended
  //      a turn — one step for
  //      every 6, counted up
  //      to 8. Standing still
  //      pays only the printed
  //      line, so strike first
  //      and spend the wave
  //      before the turn ends
  //      and it breaks.
  //      Momentum Sweep rides
  //      the wave for Block
  //      and spends no
  //      momentum.
  momentumblade: { name: "Momentum Blade", cost: 1, type: "attack", rarity: "common", icon: "🌀", target: "enemy",
              dmg: 6, dmgU: 9, momentum: true, momentumDmgPer: 1,
              text: "Deal {d} damage." },
  momentumward:  { name: "Momentum Ward", cost: 1, type: "skill", rarity: "common", icon: "🌀", target: "self",
              blk: 6, blkU: 9, momentum: true, momentumBlkPer: 1,
              text: "Gain {b} Block." },
  momentumvenom: { name: "Momentum Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🌀", target: "enemy",
              poison: 3, poisonU: 5, momentum: true, momentumPoisonPer: 2,
              text: "Apply {n} Poison." },
  momentumstep:  { name: "Momentum Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🌀", target: "self",
              draw: 1, momentum: true, momentumDrawAt: 3, momentumEnergyAt: 6,
              text: "Draw 1 card." },
  momentumsweep: { name: "Momentum Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🌀", target: "all",
              dmg: 5, dmgU: 7, momentum: true, momentumDmgPer: 2, momentumRide: true,
              text: "Deal {d} damage to ALL enemies." },
  momentumheart: { name: "Momentum Heart", cost: 1, type: "power", rarity: "rare", icon: "🌪️", target: "self",
              momentum: true, momentumPower: 1,
              text: "Whenever you play a Momentum talisman while 36 or more damage stands dealt since you last ended a turn, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- flow talismans:
  //      the cards already
  //      drawn are a weapon.
  //      Flow steps read the
  //      extra talismans drawn
  //      beyond the turn's
  //      opening five since
  //      you last ended a
  //      turn — two steps for
  //      every extra card,
  //      counted up to 8.
  //      A still hand pays
  //      only its printed
  //      line, so draw first
  //      and spend the current
  //      before the turn ends
  //      and it settles. Flow
  //      Sweep banks the
  //      current for Block
  //      and spends no flow.
  //      Generated darts and
  //      mirrored copies are
  //      not drawn and never
  //      feed it; a Second
  //      Deal merely replaces
  //      the opening hand.
  flowblade: { name: "Flow Blade", cost: 1, type: "attack", rarity: "common", icon: "🌊", target: "enemy",
              dmg: 6, dmgU: 9, flow: true, flowDmgPer: 1,
              text: "Deal {d} damage." },
  flowward:  { name: "Flow Ward", cost: 1, type: "skill", rarity: "common", icon: "🌊", target: "self",
              blk: 6, blkU: 9, flow: true, flowBlkPer: 1,
              text: "Gain {b} Block." },
  flowvenom: { name: "Flow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🌊", target: "enemy",
              poison: 3, poisonU: 5, flow: true, flowPoisonPer: 2,
              text: "Apply {n} Poison." },
  flowstep:  { name: "Flow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🌊", target: "self",
              draw: 1, flow: true, flowDrawAt: 3, flowEnergyAt: 6,
              text: "Draw 1 card." },
  flowsweep: { name: "Flow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🌊", target: "all",
              dmg: 5, dmgU: 7, flow: true, flowDmgPer: 2, flowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  flowheart: { name: "Flow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫧", target: "self",
              flow: true, flowPower: 1,
              text: "Whenever you play a Flow talisman while 3 or more extra cards stand drawn beyond the opening five since you last ended a turn, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- retort talismans:
  //      the wound already
  //      taken is a weapon.
  //      Retort steps read
  //      the real HP lost to
  //      spirits since you
  //      last ended a turn —
  //      one step for every
  //      3 HP, counted up
  //      to 8. Block that
  //      absorbs a blow
  //      leaves no wound and
  //      feeds nothing, and
  //      blood you pay
  //      yourself — Blood
  //      Price, Blood Wick,
  //      a Doubt's sting —
  //      never counts: only
  //      what the tower did
  //      to you answers.
  //      An unmarked turn
  //      pays only its
  //      printed line, so
  //      let the small hit
  //      through, block the
  //      killing one, and
  //      spend the answer
  //      before the turn
  //      ends and the wound
  //      cools. Retort Sweep
  //      answers in kind for
  //      Block and spends no
  //      hurt.
  retortblade: { name: "Retort Blade", cost: 1, type: "attack", rarity: "common", icon: "🗡️", target: "enemy",
              dmg: 6, dmgU: 9, retort: true, retortDmgPer: 1,
              text: "Deal {d} damage." },
  retortward:  { name: "Retort Ward", cost: 1, type: "skill", rarity: "common", icon: "🗡️", target: "self",
              blk: 6, blkU: 9, retort: true, retortBlkPer: 1,
              text: "Gain {b} Block." },
  retortvenom: { name: "Retort Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🗡️", target: "enemy",
              poison: 3, poisonU: 5, retort: true, retortPoisonPer: 2,
              text: "Apply {n} Poison." },
  retortstep:  { name: "Retort Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🗡️", target: "self",
              draw: 1, retort: true, retortDrawAt: 3, retortEnergyAt: 6,
              text: "Draw 1 card." },
  retortsweep: { name: "Retort Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🗡️", target: "all",
              dmg: 5, dmgU: 7, retort: true, retortDmgPer: 2, retortAnswer: true,
              text: "Deal {d} damage to ALL enemies." },
  retortheart: { name: "Retort Heart", cost: 1, type: "power", rarity: "rare", icon: "💢", target: "self",
              retort: true, retortPower: 1,
              text: "Whenever you play a Retort talisman while 9 or more HP stands lost to spirits since you last ended a turn, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- litwick talismans:
  //      the fuses already
  //      burning are a
  //      weapon. Litwick
  //      steps read the lit
  //      fuses still ticking
  //      toward their turn —
  //      three steps for
  //      every fuse, counted
  //      up to 8. A fuse
  //      that already fired
  //      feeds nothing, so
  //      light the Slow Bell
  //      and Paper Mine
  //      first, spend the
  //      burning fuse-line
  //      while it still
  //      hisses, and let
  //      the detonations
  //      land on schedule.
  //      An unlit room pays
  //      only its printed
  //      line. Litwick Sweep
  //      stands in the
  //      sparks for Block
  //      and shortens no
  //      fuse by a turn.
  litwickblade: { name: "Litwick Blade", cost: 1, type: "attack", rarity: "common", icon: "🧨", target: "enemy",
              dmg: 6, dmgU: 9, litwick: true, litwickDmgPer: 1,
              text: "Deal {d} damage." },
  litwickward:  { name: "Litwick Ward", cost: 1, type: "skill", rarity: "common", icon: "🧨", target: "self",
              blk: 6, blkU: 9, litwick: true, litwickBlkPer: 1,
              text: "Gain {b} Block." },
  litwickvenom: { name: "Litwick Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🧨", target: "enemy",
              poison: 3, poisonU: 5, litwick: true, litwickPoisonPer: 2,
              text: "Apply {n} Poison." },
  litwickstep:  { name: "Litwick Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🧨", target: "self",
              draw: 1, litwick: true, litwickDrawAt: 3, litwickEnergyAt: 6,
              text: "Draw 1 card." },
  litwicksweep: { name: "Litwick Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🧨", target: "all",
              dmg: 5, dmgU: 7, litwick: true, litwickDmgPer: 2, litwickSparks: true,
              text: "Deal {d} damage to ALL enemies." },
  litwickheart: { name: "Litwick Heart", cost: 1, type: "power", rarity: "rare", icon: "🎇", target: "self",
              litwick: true, litwickPower: 1,
              text: "Whenever you play a Litwick talisman while 2 or more lit fuses stand ticking, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- glassbound talismans:
  //      the reflections
  //      already standing
  //      in your hand are
  //      a weapon. Glass
  //      steps read the
  //      Ephemeral copies
  //      still unplayed —
  //      three steps for
  //      every reflection,
  //      counted up to 8.
  //      A copy already
  //      played, or one
  //      that vanished at
  //      turn's end, feeds
  //      nothing, so mirror
  //      first, spend the
  //      glass while the
  //      reflections stand,
  //      and only then play
  //      the copies
  //      themselves. A hand
  //      with no reflections
  //      pays only its
  //      printed line.
  //      Glassbound Sweep
  //      bows to the hall
  //      for Block and
  //      shatters no copy
  //      early.
  glassboundblade: { name: "Glassbound Blade", cost: 1, type: "attack", rarity: "common", icon: "🪞", target: "enemy",
              dmg: 6, dmgU: 9, glassbound: true, glassDmgPer: 1,
              text: "Deal {d} damage." },
  glassboundward:  { name: "Glassbound Ward", cost: 1, type: "skill", rarity: "common", icon: "🪞", target: "self",
              blk: 6, blkU: 9, glassbound: true, glassBlkPer: 1,
              text: "Gain {b} Block." },
  glassboundvenom: { name: "Glassbound Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🪞", target: "enemy",
              poison: 3, poisonU: 5, glassbound: true, glassPoisonPer: 2,
              text: "Apply {n} Poison." },
  glassboundstep:  { name: "Glassbound Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🪞", target: "self",
              draw: 1, glassbound: true, glassDrawAt: 3, glassEnergyAt: 6,
              text: "Draw 1 card." },
  glassboundsweep: { name: "Glassbound Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🪞", target: "all",
              dmg: 5, dmgU: 7, glassbound: true, glassDmgPer: 2, glassBow: true,
              text: "Deal {d} damage to ALL enemies." },
  glassboundheart: { name: "Glassbound Heart", cost: 1, type: "power", rarity: "rare", icon: "💎", target: "self",
              glassbound: true, glassPower: 1,
              text: "Whenever you play a Glassbound talisman while 2 or more Ephemeral copies stand unplayed in your hand, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- quiver talismans: the Paper Darts still unthrown in your
  //      hand are a weapon. Quiver steps read the darts riding in
  //      the quiver — three steps for every dart, counted up to 8.
  //      A dart already thrown, or one that unfolded into scraps at
  //      turn's end, feeds nothing, so fold first, spend the quiver
  //      while the darts ride, and only then throw them. An empty
  //      quiver pays only its printed line. Quiver Sweep rattles
  //      the quiver for Block and throws no dart.
  quiverblade: { name: "Quiver Blade", cost: 1, type: "attack", rarity: "common", icon: "🏹", target: "enemy",
              dmg: 6, dmgU: 9, quiver: true, quiverDmgPer: 1,
              text: "Deal {d} damage." },
  quiverward:  { name: "Quiver Ward", cost: 1, type: "skill", rarity: "common", icon: "🏹", target: "self",
              blk: 6, blkU: 9, quiver: true, quiverBlkPer: 1,
              text: "Gain {b} Block." },
  quivervenom: { name: "Quiver Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🏹", target: "enemy",
              poison: 3, poisonU: 5, quiver: true, quiverPoisonPer: 2,
              text: "Apply {n} Poison." },
  quiverstep:  { name: "Quiver Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🏹", target: "self",
              draw: 1, quiver: true, quiverDrawAt: 3, quiverEnergyAt: 6,
              text: "Draw 1 card." },
  quiversweep: { name: "Quiver Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🏹", target: "all",
              dmg: 5, dmgU: 7, quiver: true, quiverDmgPer: 2, quiverRattle: true,
              text: "Deal {d} damage to ALL enemies." },
  quiverheart: { name: "Quiver Heart", cost: 1, type: "power", rarity: "rare", icon: "🪶", target: "self",
              quiver: true, quiverPower: 1,
              text: "Whenever you play a Quiver talisman while 2 or more Paper Darts ride unthrown in your hand, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- banner talismans: every Power you have raised this
  //      combat is a banner still flying. Banner steps read the
  //      banners raised — three steps for every Power played,
  //      counted up to 8. A Power still in hand or buried in the
  //      draw pile flies nothing, so raise your banners first and
  //      spend the Banner line under them; the banners never come
  //      down mid-combat, but a fresh fight starts with bare
  //      poles. No banner flying pays only its printed line.
  //      Banner Sweep salutes the banners for Block and lowers
  //      none of them. The Banner Heart is itself a banner.
  bannerblade: { name: "Banner Blade", cost: 1, type: "attack", rarity: "common", icon: "🚩", target: "enemy",
              dmg: 6, dmgU: 9, banner: true, bannerDmgPer: 1,
              text: "Deal {d} damage." },
  bannerward:  { name: "Banner Ward", cost: 1, type: "skill", rarity: "common", icon: "🚩", target: "self",
              blk: 6, blkU: 9, banner: true, bannerBlkPer: 1,
              text: "Gain {b} Block." },
  bannervenom: { name: "Banner Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🚩", target: "enemy",
              poison: 3, poisonU: 5, banner: true, bannerPoisonPer: 2,
              text: "Apply {n} Poison." },
  bannerstep:  { name: "Banner Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🚩", target: "self",
              draw: 1, banner: true, bannerDrawAt: 3, bannerEnergyAt: 6,
              text: "Draw 1 card." },
  bannersweep: { name: "Banner Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🚩", target: "all",
              dmg: 5, dmgU: 7, banner: true, bannerDmgPer: 2, bannerSalute: true,
              text: "Deal {d} damage to ALL enemies." },
  bannerheart: { name: "Banner Heart", cost: 1, type: "power", rarity: "rare", icon: "🎌", target: "self",
              banner: true, bannerPower: 1,
              text: "Whenever you play a Banner talisman while 2 or more banners fly (Powers played this combat), draw 1 card and gain 4 Block. (This banner counts.)" },
  // ---- reap talismans: every spirit already reaped this
  //      combat — banished or bottled — is a sheaf in the
  //      basket. Reap steps read the harvest gathered: three
  //      steps for every spirit reaped, counted up to 8. A
  //      spirit still standing, or one that took a paper
  //      offering and departed, fills no basket, so reap the
  //      wounded first and spend the Reap line over the
  //      harvest; the sheaves never unbind mid-combat, but a
  //      fresh fight starts with an empty field. Nothing
  //      reaped pays only its printed line. Reap Sweep gathers
  //      the harvest for Block and unbinds no sheaf.
  reapblade: { name: "Reap Blade", cost: 1, type: "attack", rarity: "common", icon: "🌾", target: "enemy",
              dmg: 6, dmgU: 9, reap: true, reapDmgPer: 1,
              text: "Deal {d} damage." },
  reapward:  { name: "Reap Ward", cost: 1, type: "skill", rarity: "common", icon: "🌾", target: "self",
              blk: 6, blkU: 9, reap: true, reapBlkPer: 1,
              text: "Gain {b} Block." },
  reapvenom: { name: "Reap Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🌾", target: "enemy",
              poison: 3, poisonU: 5, reap: true, reapPoisonPer: 2,
              text: "Apply {n} Poison." },
  reapstep:  { name: "Reap Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🌾", target: "self",
              draw: 1, reap: true, reapDrawAt: 3, reapEnergyAt: 6,
              text: "Draw 1 card." },
  reapsweep: { name: "Reap Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🌾", target: "all",
              dmg: 5, dmgU: 7, reap: true, reapDmgPer: 2, reapGather: true,
              text: "Deal {d} damage to ALL enemies." },
  reapheart: { name: "Reap Heart", cost: 1, type: "power", rarity: "rare", icon: "🧺", target: "self",
              reap: true, reapPower: 1,
              text: "Whenever you play a Reap talisman while 2 or more spirits have been reaped this combat (banished or bottled), draw 1 card and gain 4 Block. (This counts.)" },
  // ---- chorus talismans: every different talisman already
  //      sung this combat is a voice in the chorus. Chorus
  //      steps read the voices gathered: one step for every
  //      distinct card played, counted up to 8. Singing the
  //      same talisman again adds no voice, so vary the song
  //      and spend the Chorus line over the full choir; the
  //      voices never scatter mid-combat, but a fresh fight
  //      starts with a silent hall. No voices pays only its
  //      printed line. Chorus Sweep lets the choir swell for
  //      Block and silences no voice.
  chorusblade: { name: "Chorus Blade", cost: 1, type: "attack", rarity: "common", icon: "🎶", target: "enemy",
              dmg: 6, dmgU: 9, chorus: true, chorusDmgPer: 1,
              text: "Deal {d} damage." },
  chorusward:  { name: "Chorus Ward", cost: 1, type: "skill", rarity: "common", icon: "🎶", target: "self",
              blk: 6, blkU: 9, chorus: true, chorusBlkPer: 1,
              text: "Gain {b} Block." },
  chorusvenom: { name: "Chorus Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🎶", target: "enemy",
              poison: 3, poisonU: 5, chorus: true, chorusPoisonPer: 2,
              text: "Apply {n} Poison." },
  chorusstep:  { name: "Chorus Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🎶", target: "self",
              draw: 1, chorus: true, chorusDrawAt: 3, chorusEnergyAt: 6,
              text: "Draw 1 card." },
  chorussweep: { name: "Chorus Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🎶", target: "all",
              dmg: 5, dmgU: 7, chorus: true, chorusDmgPer: 2, chorusSwell: true,
              text: "Deal {d} damage to ALL enemies." },
  chorusheart: { name: "Chorus Heart", cost: 1, type: "power", rarity: "rare", icon: "🎼", target: "self",
              chorus: true, chorusPower: 1,
              text: "Whenever you play a Chorus talisman while 4 or more different talismans have been sung this combat, draw 1 card and gain 4 Block. (Its own voice counts.)" },
  // ---- shieldwall talismans: the blow your Block already
  //      swallowed is a weapon. Shieldwall steps read the
  //      real damage your Block has absorbed since you last
  //      ended a turn: one step for every 3 points turned
  //      aside, counted up to 8. Damage that lands, and
  //      Block that never meets a blow, raise no wall — so
  //      over-block the killing hit, let the wall drink it,
  //      and spend the Shieldwall line before the turn ends
  //      and the wall comes down. An untested wall pays only
  //      its printed line. Shieldwall Sweep braces behind
  //      the wall for Block and lowers no stone of it.
  shieldblade: { name: "Shieldwall Blade", cost: 1, type: "attack", rarity: "common", icon: "🧱", target: "enemy",
              dmg: 6, dmgU: 9, shieldwall: true, shieldDmgPer: 1,
              text: "Deal {d} damage." },
  shieldward:  { name: "Shieldwall Ward", cost: 1, type: "skill", rarity: "common", icon: "🧱", target: "self",
              blk: 6, blkU: 9, shieldwall: true, shieldBlkPer: 1,
              text: "Gain {b} Block." },
  shieldvenom: { name: "Shieldwall Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🧱", target: "enemy",
              poison: 3, poisonU: 5, shieldwall: true, shieldPoisonPer: 2,
              text: "Apply {n} Poison." },
  shieldstep:  { name: "Shieldwall Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🧱", target: "self",
              draw: 1, shieldwall: true, shieldDrawAt: 3, shieldEnergyAt: 6,
              text: "Draw 1 card." },
  shieldsweep: { name: "Shieldwall Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🧱", target: "all",
              dmg: 5, dmgU: 7, shieldwall: true, shieldDmgPer: 2, shieldBrace: true,
              text: "Deal {d} damage to ALL enemies." },
  shieldheart: { name: "Shieldwall Heart", cost: 1, type: "power", rarity: "rare", icon: "🏰", target: "self",
              shieldwall: true, shieldPower: 1,
              text: "Whenever you play a Shieldwall talisman while 12 or more damage stands blocked since you last ended a turn, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- mending talismans: the wound that closed is a
  //      weapon. Mending steps read the real HP you have
  //      actually healed this combat: one step for every
  //      3 points mended, counted up to 8. Overheal that
  //      spills past full health mends nothing and counts
  //      nothing — so take the hit first, then drink, then
  //      spend the Mending line while the scar is fresh.
  //      An unmended body pays only its printed line.
  //      Mending Sweep binds the wound for Block and
  //      uncloses nothing of it.
  mendblade: { name: "Mending Blade", cost: 1, type: "attack", rarity: "common", icon: "🩹", target: "enemy",
              dmg: 6, dmgU: 9, mending: true, mendDmgPer: 1,
              text: "Deal {d} damage." },
  mendward:  { name: "Mending Ward", cost: 1, type: "skill", rarity: "common", icon: "🩹", target: "self",
              blk: 6, blkU: 9, mending: true, mendBlkPer: 1,
              text: "Gain {b} Block." },
  mendvenom: { name: "Mending Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🩹", target: "enemy",
              poison: 3, poisonU: 5, mending: true, mendPoisonPer: 2,
              text: "Apply {n} Poison." },
  mendstep:  { name: "Mending Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🩹", target: "self",
              draw: 1, mending: true, mendDrawAt: 3, mendEnergyAt: 6,
              text: "Draw 1 card." },
  mendsweep: { name: "Mending Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🩹", target: "all",
              dmg: 5, dmgU: 7, mending: true, mendDmgPer: 2, mendBind: true,
              text: "Deal {d} damage to ALL enemies." },
  mendheart: { name: "Mending Heart", cost: 1, type: "power", rarity: "rare", icon: "💗", target: "self",
              mending: true, mendPower: 1,
              text: "Whenever you play a Mending talisman while 12 or more HP has been mended this combat, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- furnace talismans: the Energy already spent is
  //      a weapon. Furnace steps read the real Energy
  //      you have paid for talismans this turn: two
  //      steps for every point spent, counted up to 8.
  //      Energy still held feeds nothing, and a talisman
  //      never feeds its own line — spend the expensive
  //      voices first, then strike from the heat before
  //      the turn ends and the furnace cools. A cold
  //      opening pays only its printed line. Furnace
  //      Sweep stokes the coals for Block and cools
  //      nothing of the fire.
  furnaceblade: { name: "Furnace Blade", cost: 1, type: "attack", rarity: "common", icon: "♨️", target: "enemy",
              dmg: 6, dmgU: 9, furnace: true, furnaceDmgPer: 1,
              text: "Deal {d} damage." },
  furnaceward:  { name: "Furnace Ward", cost: 1, type: "skill", rarity: "common", icon: "♨️", target: "self",
              blk: 6, blkU: 9, furnace: true, furnaceBlkPer: 1,
              text: "Gain {b} Block." },
  furnacevenom: { name: "Furnace Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "♨️", target: "enemy",
              poison: 3, poisonU: 5, furnace: true, furnacePoisonPer: 2,
              text: "Apply {n} Poison." },
  furnacestep:  { name: "Furnace Step", cost: 0, type: "skill", rarity: "uncommon", icon: "♨️", target: "self",
              draw: 1, furnace: true, furnaceDrawAt: 3, furnaceEnergyAt: 6,
              text: "Draw 1 card." },
  furnacesweep: { name: "Furnace Sweep", cost: 2, type: "attack", rarity: "rare", icon: "♨️", target: "all",
              dmg: 5, dmgU: 7, furnace: true, furnaceDmgPer: 2, furnaceStoke: true,
              text: "Deal {d} damage to ALL enemies." },
  furnaceheart: { name: "Furnace Heart", cost: 1, type: "power", rarity: "rare", icon: "❤️‍🔥", target: "self",
              furnace: true, furnacePower: 1,
              text: "Whenever you play a Furnace talisman while 3 or more Energy has been spent this turn, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- crossfire talismans: every raised weapon is a
  //      weapon. Crossfire steps read how many living
  //      spirits are telegraphing an attack right now:
  //      three steps for every attacker, counted up
  //      to 8. One huge blow is one voice however hard
  //      it lands, a multi-hit is still one voice, and
  //      Weak shrinks the blow without silencing it —
  //      only banishing, staggering or rerolling an
  //      attacker honestly thins the crossfire, so
  //      strike while every weapon is raised. A quiet
  //      room pays only its printed line. Crossfire
  //      Sweep stands in the crossfire for Block and
  //      turns no weapon aside.
  crossfireblade: { name: "Crossfire Blade", cost: 1, type: "attack", rarity: "common", icon: "🎇", target: "enemy",
              dmg: 6, dmgU: 9, crossfire: true, crossfireDmgPer: 1,
              text: "Deal {d} damage." },
  crossfireward:  { name: "Crossfire Ward", cost: 1, type: "skill", rarity: "common", icon: "🎇", target: "self",
              blk: 6, blkU: 9, crossfire: true, crossfireBlkPer: 1,
              text: "Gain {b} Block." },
  crossfirevenom: { name: "Crossfire Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🎇", target: "enemy",
              poison: 3, poisonU: 5, crossfire: true, crossfirePoisonPer: 2,
              text: "Apply {n} Poison." },
  crossfirestep:  { name: "Crossfire Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🎇", target: "self",
              draw: 1, crossfire: true, crossfireDrawAt: 3, crossfireEnergyAt: 6,
              text: "Draw 1 card." },
  crossfiresweep: { name: "Crossfire Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🎇", target: "all",
              dmg: 5, dmgU: 7, crossfire: true, crossfireDmgPer: 2, crossfireStand: true,
              text: "Deal {d} damage to ALL enemies." },
  crossfireheart: { name: "Crossfire Heart", cost: 1, type: "power", rarity: "rare", icon: "💥", target: "self",
              crossfire: true, crossfirePower: 1,
              text: "Whenever you play a Crossfire talisman while 2 or more spirits are telegraphing attacks, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- reeling talismans: a spirit on its knees is
  //      a weapon. Reeling steps read how many living
  //      spirits are staggered right now: three steps
  //      for every reeling spirit, counted up to 8.
  //      Topple cashes the wobble before the stagger;
  //      Reeling cashes the stagger itself, while the
  //      spirit loses its action and wears +2
  //      Vulnerable — so break their poise first and
  //      strike before they rise, knowing a banished
  //      spirit honestly steadies the room. Steady
  //      feet pay only the printed line. Reeling Sweep
  //      steadies itself for Block and sets no spirit
  //      upright.
  reelblade: { name: "Reeling Blade", cost: 1, type: "attack", rarity: "common", icon: "🥴", target: "enemy",
              dmg: 6, dmgU: 9, reeling: true, reelDmgPer: 1,
              text: "Deal {d} damage." },
  reelward:  { name: "Reeling Ward", cost: 1, type: "skill", rarity: "common", icon: "🥴", target: "self",
              blk: 6, blkU: 9, reeling: true, reelBlkPer: 1,
              text: "Gain {b} Block." },
  reelvenom: { name: "Reeling Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🥴", target: "enemy",
              poison: 3, poisonU: 5, reeling: true, reelPoisonPer: 2,
              text: "Apply {n} Poison." },
  reelstep:  { name: "Reeling Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🥴", target: "self",
              draw: 1, reeling: true, reelDrawAt: 3, reelEnergyAt: 6,
              text: "Draw 1 card." },
  reelsweep: { name: "Reeling Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🥴", target: "all",
              dmg: 5, dmgU: 7, reeling: true, reelDmgPer: 2, reelSteady: true,
              text: "Deal {d} damage to ALL enemies." },
  reelheart: { name: "Reeling Heart", cost: 1, type: "power", rarity: "rare", icon: "💫", target: "self",
              reeling: true, reelPower: 1,
              text: "Whenever you play a Reeling talisman while 2 or more spirits are staggered, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- scheme talismans: a whispered plan is a
  //      weapon. Scheme steps read how many living
  //      spirits are telegraphing a scheme right
  //      now — buff, debuff, block or trick, never
  //      an attack and never a flight: three steps
  //      for every schemer, counted up to 8.
  //      Crossfire cashes the raised weapons;
  //      Scheme cashes the lowered ones, the turns
  //      they spend growing stronger, cursing you,
  //      hiding or stealing — so strike while they
  //      whisper, knowing a banished, staggered or
  //      rerolled schemer honestly thins the web.
  //      An honest room pays only the printed line.
  //      Scheme Sweep listens in for Block and
  //      exposes no plan.
  schemeblade: { name: "Scheme Blade", cost: 1, type: "attack", rarity: "common", icon: "🕸️", target: "enemy",
              dmg: 6, dmgU: 9, scheme: true, schemeDmgPer: 1,
              text: "Deal {d} damage." },
  schemeward:  { name: "Scheme Ward", cost: 1, type: "skill", rarity: "common", icon: "🕸️", target: "self",
              blk: 6, blkU: 9, scheme: true, schemeBlkPer: 1,
              text: "Gain {b} Block." },
  schemevenom: { name: "Scheme Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🕸️", target: "enemy",
              poison: 3, poisonU: 5, scheme: true, schemePoisonPer: 2,
              text: "Apply {n} Poison." },
  schemestep:  { name: "Scheme Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🕸️", target: "self",
              draw: 1, scheme: true, schemeDrawAt: 3, schemeEnergyAt: 6,
              text: "Draw 1 card." },
  schemesweep: { name: "Scheme Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🕸️", target: "all",
              dmg: 5, dmgU: 7, scheme: true, schemeDmgPer: 2, schemeListen: true,
              text: "Deal {d} damage to ALL enemies." },
  schemeheart: { name: "Scheme Heart", cost: 1, type: "power", rarity: "rare", icon: "🔮", target: "self",
              scheme: true, schemePower: 1,
              text: "Whenever you play a Scheme talisman while 2 or more spirits are telegraphing schemes, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- affliction talismans: a marked spirit is
  //      a weapon. Afflict steps read how many
  //      living spirits carry an affliction right
  //      now — Poison, Burn, Weak or Vulnerable,
  //      any one of them, counted once however
  //      deep the stacks run: three steps for
  //      every afflicted spirit, counted up to 8.
  //      Miasma, Pyre and Unravel cash the stacks;
  //      Affliction cashes the spread, so marking
  //      a fresh spirit beats deepening a marked
  //      one, and banishing an afflicted spirit
  //      honestly thins the sickness. A healthy
  //      room pays only its printed line.
  //      Affliction Sweep breathes it in for
  //      Block and cleanses nothing.
  afflictblade: { name: "Affliction Blade", cost: 1, type: "attack", rarity: "common", icon: "🦠", target: "enemy",
              dmg: 6, dmgU: 9, afflict: true, afflictDmgPer: 1,
              text: "Deal {d} damage." },
  afflictward:  { name: "Affliction Ward", cost: 1, type: "skill", rarity: "common", icon: "🦠", target: "self",
              blk: 6, blkU: 9, afflict: true, afflictBlkPer: 1,
              text: "Gain {b} Block." },
  afflictvenom: { name: "Affliction Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🦠", target: "enemy",
              poison: 3, poisonU: 5, afflict: true, afflictPoisonPer: 2,
              text: "Apply {n} Poison." },
  afflictstep:  { name: "Affliction Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🦠", target: "self",
              draw: 1, afflict: true, afflictDrawAt: 3, afflictEnergyAt: 6,
              text: "Draw 1 card." },
  afflictsweep: { name: "Affliction Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🦠", target: "all",
              dmg: 5, dmgU: 7, afflict: true, afflictDmgPer: 2, afflictBreathe: true,
              text: "Deal {d} damage to ALL enemies." },
  afflictheart: { name: "Affliction Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              afflict: true, afflictPower: 1,
              text: "Whenever you play an Affliction talisman while 2 or more spirits are afflicted, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- rearguard talismans: the sheltered rank
  //      is a weapon. Rearguard steps read how
  //      many living spirits stand in the back
  //      row right now — screened behind the
  //      front rank, counted once each: three
  //      steps for every spirit in the rear,
  //      counted up to 8. Throng cashes every
  //      living spirit; Rearguard cashes only
  //      the sheltered ones, so felling the
  //      front rank leaves the rear standing
  //      and the steps untouched, while
  //      banishing a spirit in the rear
  //      honestly thins them. A front-only
  //      room pays only its printed line.
  //      Rearguard Sweep peers past the screen
  //      for Block and moves nobody.
  rearblade: { name: "Rearguard Blade", cost: 1, type: "attack", rarity: "common", icon: "🏰", target: "enemy",
              dmg: 6, dmgU: 9, rearguard: true, rearguardDmgPer: 1,
              text: "Deal {d} damage." },
  rearward:  { name: "Rearguard Ward", cost: 1, type: "skill", rarity: "common", icon: "🏰", target: "self",
              blk: 6, blkU: 9, rearguard: true, rearguardBlkPer: 1,
              text: "Gain {b} Block." },
  rearvenom: { name: "Rearguard Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🏰", target: "enemy",
              poison: 3, poisonU: 5, rearguard: true, rearguardPoisonPer: 2,
              text: "Apply {n} Poison." },
  rearstep:  { name: "Rearguard Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🏰", target: "self",
              draw: 1, rearguard: true, rearguardDrawAt: 3, rearguardEnergyAt: 6,
              text: "Draw 1 card." },
  rearsweep: { name: "Rearguard Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🏰", target: "all",
              dmg: 5, dmgU: 7, rearguard: true, rearguardDmgPer: 2, rearguardPeer: true,
              text: "Deal {d} damage to ALL enemies." },
  rearheart: { name: "Rearguard Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              rearguard: true, rearguardPower: 1,
              text: "Whenever you play a Rearguard talisman while 2 or more spirits stand in the back row, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- cull talismans: a spirit at half health
  //      or below is a weapon. Cull steps read
  //      how many living spirits stand wounded
  //      right now — at or below half their
  //      health, counted once each: three steps
  //      for every wounded spirit, counted up
  //      to 8. Scar cashes the total missing
  //      health; Cull cashes the spread, so
  //      wounding a fresh spirit past halfway
  //      beats deepening a wounded one, while
  //      banishing or healing a wounded spirit
  //      honestly thins the hunt. An unwounded
  //      room pays only its printed line.
  //      Cull Sweep marks the wounded for Block
  //      and heals nobody.
  cullblade: { name: "Cull Blade", cost: 1, type: "attack", rarity: "common", icon: "🐺", target: "enemy",
              dmg: 6, dmgU: 9, cull: true, cullDmgPer: 1,
              text: "Deal {d} damage." },
  cullward:  { name: "Cull Ward", cost: 1, type: "skill", rarity: "common", icon: "🐺", target: "self",
              blk: 6, blkU: 9, cull: true, cullBlkPer: 1,
              text: "Gain {b} Block." },
  cullvenom: { name: "Cull Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🐺", target: "enemy",
              poison: 3, poisonU: 5, cull: true, cullPoisonPer: 2,
              text: "Apply {n} Poison." },
  cullstep:  { name: "Cull Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🐺", target: "self",
              draw: 1, cull: true, cullDrawAt: 3, cullEnergyAt: 6,
              text: "Draw 1 card." },
  cullsweep: { name: "Cull Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🐺", target: "all",
              dmg: 5, dmgU: 7, cull: true, cullDmgPer: 2, cullMark: true,
              text: "Deal {d} damage to ALL enemies." },
  cullheart: { name: "Cull Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              cull: true, cullPower: 1,
              text: "Whenever you play a Cull talisman while 2 or more spirits are at half health or below, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- vigil talismans: a kept talisman is a
  //      weapon. Vigil steps read how many
  //      Retain talismans stand unplayed in
  //      your hand right now: three steps for
  //      every kept talisman, counted up to 8.
  //      Sealed talismans cash their own charge
  //      as they wait; Vigil cashes the watch
  //      itself, so holding a Retain talisman
  //      through the night beats spending it
  //      early, while playing or discarding a
  //      kept talisman honestly thins the
  //      watch. An empty watch pays only its
  //      printed line. Vigil Sweep keeps the
  //      watch for Block and spends no kept
  //      talisman.
  vigilblade: { name: "Vigil Blade", cost: 1, type: "attack", rarity: "common", icon: "🕯️", target: "enemy",
              dmg: 6, dmgU: 9, vigil: true, vigilDmgPer: 1,
              text: "Deal {d} damage." },
  vigilward:  { name: "Vigil Ward", cost: 1, type: "skill", rarity: "common", icon: "🕯️", target: "self",
              blk: 6, blkU: 9, vigil: true, vigilBlkPer: 1,
              text: "Gain {b} Block." },
  vigilvenom: { name: "Vigil Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🕯️", target: "enemy",
              poison: 3, poisonU: 5, vigil: true, vigilPoisonPer: 2,
              text: "Apply {n} Poison." },
  vigilstep:  { name: "Vigil Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🕯️", target: "self",
              draw: 1, vigil: true, vigilDrawAt: 3, vigilEnergyAt: 6,
              text: "Draw 1 card." },
  vigilsweep: { name: "Vigil Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🕯️", target: "all",
              dmg: 5, dmgU: 7, vigil: true, vigilDmgPer: 2, vigilKeep: true,
              text: "Deal {d} damage to ALL enemies." },
  vigilheart: { name: "Vigil Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              vigil: true, vigilPower: 1,
              text: "Whenever you play a Vigil talisman while 2 or more Retain talismans stand unplayed in your hand, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- harmony talismans: four schools, one
  //      chord. Harmony steps read how many
  //      different schools have been sung this
  //      combat: two steps for every school
  //      sounded, counted up to 8. Chorus
  //      cashes every different talisman;
  //      Harmony cashes the spread of schools,
  //      so singing a fresh school beats
  //      repeating a sounded one, and a chord
  //      of one school pays only its printed
  //      line plus its own two steps once
  //      sounded. Harmony Sweep tunes the
  //      chord and silences no school.
  harmonyblade: { name: "Harmony Blade", cost: 1, type: "attack", rarity: "common", icon: "🎼", target: "enemy",
              dmg: 6, dmgU: 9, harmony: true, harmonyDmgPer: 1,
              text: "Deal {d} damage." },
  harmonyward:  { name: "Harmony Ward", cost: 1, type: "skill", rarity: "common", icon: "🎼", target: "self",
              blk: 6, blkU: 9, harmony: true, harmonyBlkPer: 1,
              text: "Gain {b} Block." },
  harmonyvenom: { name: "Harmony Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🎼", target: "enemy",
              poison: 3, poisonU: 5, harmony: true, harmonyPoisonPer: 2,
              text: "Apply {n} Poison." },
  harmonystep:  { name: "Harmony Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🎼", target: "self",
              draw: 1, harmony: true, harmonyDrawAt: 3, harmonyEnergyAt: 6,
              text: "Draw 1 card." },
  harmonysweep: { name: "Harmony Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🎼", target: "all",
              dmg: 5, dmgU: 7, harmony: true, harmonyDmgPer: 2, harmonyTune: true,
              text: "Deal {d} damage to ALL enemies." },
  harmonyheart: { name: "Harmony Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              harmony: true, harmonyPower: 1,
              text: "Whenever you play a Harmony talisman while 3 or more different schools have been sung this combat, draw 1 card and gain 4 Block. (This counts.)" },
  // ---- tithe talismans: blood you chose to
  //      pay is a weapon. Tithe steps read
  //      the HP you have voluntarily paid
  //      this combat — Blood Price talismans
  //      and the Blood Wick, never damage a
  //      spirit dealt you and never a
  //      Doubt's sting: one step for every
  //      3 HP paid, counted up to 8. Retort
  //      cashes the wound they gave you;
  //      Tithe cashes the price you named
  //      yourself, so pay first and spend
  //      over the receipt. Tithe Sweep
  //      presents the receipt and refunds
  //      no blood.
  titheblade: { name: "Tithe Blade", cost: 1, type: "attack", rarity: "common", icon: "🩸", target: "enemy",
              dmg: 6, dmgU: 9, tithe: true, titheDmgPer: 1,
              text: "Deal {d} damage." },
  titheward:  { name: "Tithe Ward", cost: 1, type: "skill", rarity: "common", icon: "🩸", target: "self",
              blk: 6, blkU: 9, tithe: true, titheBlkPer: 1,
              text: "Gain {b} Block." },
  tithevenom: { name: "Tithe Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🩸", target: "enemy",
              poison: 3, poisonU: 5, tithe: true, tithePoisonPer: 2,
              text: "Apply {n} Poison." },
  tithestep:  { name: "Tithe Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🩸", target: "self",
              draw: 1, tithe: true, titheDrawAt: 3, titheEnergyAt: 6,
              text: "Draw 1 card." },
  tithesweep: { name: "Tithe Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🩸", target: "all",
              dmg: 5, dmgU: 7, tithe: true, titheDmgPer: 2, titheReceipt: true,
              text: "Deal {d} damage to ALL enemies." },
  titheheart: { name: "Tithe Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              tithe: true, tithePower: 1,
              text: "Whenever you play a Tithe talisman while 9 or more HP has been paid this combat, draw 1 card and gain 4 Block." },
  // ---- quaff talismans: the empty bottle
  //      is a weapon. Quaff steps read the
  //      elixirs you have actually drunk
  //      this combat — three steps per
  //      plain bottle, six for a Grand
  //      Elixir (two bottles in one slot),
  //      counted up to 8. Apothecary cashes
  //      the belt you refuse to drink;
  //      Quaff cashes the drinking itself,
  //      so drink first and strike while
  //      the elixir still burns. Brewing
  //      is not drinking and feeds nothing.
  //      Quaff Sweep drains the dregs and
  //      refills no bottle.
  quaffblade: { name: "Quaff Blade", cost: 1, type: "attack", rarity: "common", icon: "🍶", target: "enemy",
              dmg: 6, dmgU: 9, quaff: true, quaffDmgPer: 1,
              text: "Deal {d} damage." },
  quaffward:  { name: "Quaff Ward", cost: 1, type: "skill", rarity: "common", icon: "🍶", target: "self",
              blk: 6, blkU: 9, quaff: true, quaffBlkPer: 1,
              text: "Gain {b} Block." },
  quaffvenom: { name: "Quaff Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🍶", target: "enemy",
              poison: 3, poisonU: 5, quaff: true, quaffPoisonPer: 2,
              text: "Apply {n} Poison." },
  quaffstep:  { name: "Quaff Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🍶", target: "self",
              draw: 1, quaff: true, quaffDrawAt: 3, quaffEnergyAt: 6,
              text: "Draw 1 card." },
  quaffsweep: { name: "Quaff Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🍶", target: "all",
              dmg: 5, dmgU: 7, quaff: true, quaffDmgPer: 2, quaffDregs: true,
              text: "Deal {d} damage to ALL enemies." },
  quaffheart: { name: "Quaff Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              quaff: true, quaffPower: 1,
              text: "Whenever you play a Quaff talisman while 2 or more bottles have been drunk this combat, draw 1 card and gain 4 Block." },
  // ---- omen talismans: a fate read is
  //      a weapon. Omen steps read the
  //      talismans you have actually
  //      scried this combat — two steps
  //      per fate looked at, counted up
  //      to 8. Vigil cashes the talismans
  //      you keep; Omen cashes the ones
  //      you have seen coming, so read
  //      first and strike over the
  //      reading. Drawing a card sight
  //      unseen feeds nothing, and
  //      burying a fate is still having
  //      read it. Omen Sweep reads the
  //      omen aloud and unsees nothing.
  omenblade: { name: "Omen Blade", cost: 1, type: "attack", rarity: "common", icon: "🔮", target: "enemy",
              dmg: 6, dmgU: 9, omen: true, omenDmgPer: 1,
              text: "Deal {d} damage." },
  omenward:  { name: "Omen Ward", cost: 1, type: "skill", rarity: "common", icon: "🔮", target: "self",
              blk: 6, blkU: 9, omen: true, omenBlkPer: 1,
              text: "Gain {b} Block." },
  omenvenom: { name: "Omen Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🔮", target: "enemy",
              poison: 3, poisonU: 5, omen: true, omenPoisonPer: 2,
              text: "Apply {n} Poison." },
  omenstep:  { name: "Omen Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🔮", target: "self",
              draw: 1, omen: true, omenDrawAt: 3, omenEnergyAt: 6,
              text: "Draw 1 card." },
  omensweep: { name: "Omen Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🔮", target: "all",
              dmg: 5, dmgU: 7, omen: true, omenDmgPer: 2, omenAloud: true,
              text: "Deal {d} damage to ALL enemies." },
  omenheart: { name: "Omen Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              omen: true, omenPower: 1,
              text: "Whenever you play an Omen talisman while 3 or more talismans have been scried this combat, draw 1 card and gain 4 Block." },
  // ---- shedfall talismans: what you
  //      threw away is a weapon.
  //      Shedfall steps read the
  //      talismans an effect has
  //      discarded this combat — two
  //      steps per fallen talisman,
  //      counted up to 8. Archive
  //      cashes the pile as it stands
  //      and shrinks when it reshuffles;
  //      Shedfall cashes the throwing
  //      itself, so the fall stands all
  //      combat. The end-of-turn sweep,
  //      a scry burial and a played
  //      talisman landing in the pile
  //      throw nothing. Shed lines pay
  //      the victim; Shedfall pays the
  //      hand that remains. Shedfall
  //      Sweep gathers the fallen and
  //      recalls none of them.
  shedfallblade: { name: "Shedfall Blade", cost: 1, type: "attack", rarity: "common", icon: "🍂", target: "enemy",
              dmg: 6, dmgU: 9, shedfall: true, shedfallDmgPer: 1,
              text: "Deal {d} damage." },
  shedfallward:  { name: "Shedfall Ward", cost: 1, type: "skill", rarity: "common", icon: "🍂", target: "self",
              blk: 6, blkU: 9, shedfall: true, shedfallBlkPer: 1,
              text: "Gain {b} Block." },
  shedfallvenom: { name: "Shedfall Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🍂", target: "enemy",
              poison: 3, poisonU: 5, shedfall: true, shedfallPoisonPer: 2,
              text: "Apply {n} Poison." },
  shedfallstep:  { name: "Shedfall Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🍂", target: "self",
              draw: 1, shedfall: true, shedfallDrawAt: 3, shedfallEnergyAt: 6,
              text: "Draw 1 card." },
  shedfallsweep: { name: "Shedfall Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🍂", target: "all",
              dmg: 5, dmgU: 7, shedfall: true, shedfallDmgPer: 2, shedfallGather: true,
              text: "Deal {d} damage to ALL enemies." },
  shedfallheart: { name: "Shedfall Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              shedfall: true, shedfallPower: 1,
              text: "Whenever you play a Shedfall talisman while 3 or more talismans have been discarded by effects this combat, draw 1 card and gain 4 Block." },
  // ---- venomflow talismans: the poison
  //      already ticked is a weapon.
  //      Venomflow steps read the real
  //      HP poison ticks have removed
  //      this combat — one step per 6,
  //      counted up to 8. Miasma cashes
  //      the poison still standing in
  //      their paper and shrinks as it
  //      ticks down; Venomflow cashes
  //      the ticking itself, so the
  //      flow stands all combat.
  //      Applying poison feeds nothing,
  //      and a Venomflame detonation
  //      spends the stacks without
  //      ticking — only the end-of-turn
  //      tick writes the ledger, and
  //      only the HP it truly removed.
  //      Venomflow Sweep drinks deep
  //      and drains no poison.
  venomflowblade: { name: "Venomflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🧪", target: "enemy",
              dmg: 6, dmgU: 9, venomflow: true, venomflowDmgPer: 1,
              text: "Deal {d} damage." },
  venomflowward:  { name: "Venomflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🧪", target: "self",
              blk: 6, blkU: 9, venomflow: true, venomflowBlkPer: 1,
              text: "Gain {b} Block." },
  venomflowvenom: { name: "Venomflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🧪", target: "enemy",
              poison: 3, poisonU: 5, venomflow: true, venomflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  venomflowstep:  { name: "Venomflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🧪", target: "self",
              draw: 1, venomflow: true, venomflowDrawAt: 3, venomflowEnergyAt: 6,
              text: "Draw 1 card." },
  venomflowsweep: { name: "Venomflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🧪", target: "all",
              dmg: 5, dmgU: 7, venomflow: true, venomflowDmgPer: 2, venomflowDrink: true,
              text: "Deal {d} damage to ALL enemies." },
  venomflowheart: { name: "Venomflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              venomflow: true, venomflowPower: 1,
              text: "Whenever you play a Venomflow talisman while poison ticks have removed 18 or more HP this combat, draw 1 card and gain 4 Block." },
  // ---- burnflow talismans: the fire
  //      already burned through is a
  //      weapon. Burnflow steps read
  //      the real HP burn ticks have
  //      removed this combat — one
  //      step per 6, counted up to 8.
  //      Pyre cashes the Burn still
  //      standing in their paper and
  //      shrinks as it ticks down;
  //      Burnflow cashes the burning
  //      itself, so the flow stands
  //      all combat. Applying Burn
  //      feeds nothing, and a
  //      Venomflame detonation spends
  //      the stacks without ticking —
  //      only the end-of-turn tick
  //      writes the ledger, and only
  //      the HP it truly removed.
  //      Burnflow Sweep stokes the
  //      coals and spends no Burn.
  burnflowblade: { name: "Burnflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🔥", target: "enemy",
              dmg: 6, dmgU: 9, burnflow: true, burnflowDmgPer: 1,
              text: "Deal {d} damage." },
  burnflowward:  { name: "Burnflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🔥", target: "self",
              blk: 6, blkU: 9, burnflow: true, burnflowBlkPer: 1,
              text: "Gain {b} Block." },
  burnflowbrand: { name: "Burnflow Brand", cost: 1, type: "skill", rarity: "uncommon", icon: "🔥", target: "enemy",
              burn: 3, burnU: 5, burnflow: true, burnflowBurnPer: 2,
              text: "Apply {n} Burn." },
  burnflowstep:  { name: "Burnflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🔥", target: "self",
              draw: 1, burnflow: true, burnflowDrawAt: 3, burnflowEnergyAt: 6,
              text: "Draw 1 card." },
  burnflowsweep: { name: "Burnflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🔥", target: "all",
              dmg: 5, dmgU: 7, burnflow: true, burnflowDmgPer: 2, burnflowStoke: true,
              text: "Deal {d} damage to ALL enemies." },
  burnflowheart: { name: "Burnflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              burnflow: true, burnflowPower: 1,
              text: "Whenever you play a Burnflow talisman while burn ticks have removed 18 or more HP this combat, draw 1 card and gain 4 Block." },
  // ---- blast talismans: the blast
  //      already blown is a weapon.
  //      Blast steps read the real
  //      HP Venomflame detonations
  //      have removed this combat —
  //      main blast and splash, one
  //      step per 6, counted up to 8.
  //      Venomflow and Burnflow cash
  //      the ticks and call a
  //      detonation nothing; Blast
  //      cashes the detonation
  //      itself, so priming poison
  //      and burn together and
  //      blowing them early feeds
  //      every later talisman, and
  //      the flow stands all combat.
  //      Applying either stack feeds
  //      nothing, ticks feed the
  //      other flows, and overkill
  //      past a spirit's last HP
  //      removes nothing. Blast
  //      Sweep rides the shockwave
  //      and spends no stacks.
  blastblade: { name: "Blast Blade", cost: 1, type: "attack", rarity: "common", icon: "💥", target: "enemy",
              dmg: 6, dmgU: 9, blast: true, blastDmgPer: 1,
              text: "Deal {d} damage." },
  blastward:  { name: "Blast Ward", cost: 1, type: "skill", rarity: "common", icon: "💥", target: "self",
              blk: 6, blkU: 9, blast: true, blastBlkPer: 1,
              text: "Gain {b} Block." },
  blastvenom: { name: "Blast Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "💥", target: "enemy",
              poison: 3, poisonU: 5, blast: true, blastPoisonPer: 2,
              text: "Apply {n} Poison." },
  blaststep:  { name: "Blast Step", cost: 0, type: "skill", rarity: "uncommon", icon: "💥", target: "self",
              draw: 1, blast: true, blastDrawAt: 3, blastEnergyAt: 6,
              text: "Draw 1 card." },
  blastsweep: { name: "Blast Sweep", cost: 2, type: "attack", rarity: "rare", icon: "💥", target: "all",
              dmg: 5, dmgU: 7, blast: true, blastDmgPer: 2, blastRide: true,
              text: "Deal {d} damage to ALL enemies." },
  blastheart: { name: "Blast Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              blast: true, blastPower: 1,
              text: "Whenever you play a Blast talisman while Venomflame detonations have removed 18 or more HP this combat, draw 1 card and gain 4 Block." },
  // ---- thornflow talismans: the
  //      thorns that have already
  //      bitten are a weapon.
  //      Thornflow steps read the
  //      real HP your Thorns have
  //      removed this combat when
  //      spirits struck you — one
  //      step per 6, counted up
  //      to 8. Briar cashes the
  //      thorns still standing on
  //      you and starves when the
  //      hedge falls; Thornflow
  //      cashes the biting itself,
  //      so invite the blow, let
  //      every hit answer, and the
  //      flow stands all combat.
  //      Growing thorns nobody
  //      touches feeds nothing, a
  //      Perfect Guard riposte is
  //      lantern-light rather than
  //      thorn, and overkill past
  //      a spirit's last HP removes
  //      nothing beyond the real
  //      Ember Spill it throws.
  //      Thornflow Sweep gathers
  //      the bitten hedge and
  //      spends no thorn.
  thornflowblade: { name: "Thornflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🌹", target: "enemy",
              dmg: 6, dmgU: 9, thornflow: true, thornflowDmgPer: 1,
              text: "Deal {d} damage." },
  thornflowward:  { name: "Thornflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🌹", target: "self",
              blk: 6, blkU: 9, thornflow: true, thornflowBlkPer: 1,
              text: "Gain {b} Block." },
  thornflowvenom: { name: "Thornflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🌹", target: "enemy",
              poison: 3, poisonU: 5, thornflow: true, thornflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  thornflowstep:  { name: "Thornflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🌹", target: "self",
              draw: 1, thornflow: true, thornflowDrawAt: 3, thornflowEnergyAt: 6,
              text: "Draw 1 card." },
  thornflowsweep: { name: "Thornflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🌹", target: "all",
              dmg: 5, dmgU: 7, thornflow: true, thornflowDmgPer: 2, thornflowGather: true,
              text: "Deal {d} damage to ALL enemies." },
  thornflowheart: { name: "Thornflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              thornflow: true, thornflowPower: 1,
              text: "Whenever you play a Thornflow talisman while your Thorns have removed 18 or more HP this combat, draw 1 card and gain 4 Block." },
  // ---- servantflow talismans: the
  //      blows your household has
  //      already landed are a
  //      weapon. Servantflow steps
  //      read the real HP your
  //      servants have removed
  //      this combat — the Paper
  //      Crane's peck and the
  //      Soulbound Servant's strike
  //      at turn's end — one step
  //      per 6, counted up to 8.
  //      Household cashes the power
  //      still standing beside you
  //      and starves in an empty
  //      room; Servantflow cashes
  //      the striking itself, so
  //      fold the crane, bind the
  //      soul, let them work, and
  //      the flow stands all combat
  //      even after they fall. A
  //      Stone Lion guarding and an
  //      Ink Serpent poisoning land
  //      no blow and feed nothing,
  //      releasing a bottled soul
  //      is your hand, not theirs,
  //      and overkill past a
  //      spirit's last HP removes
  //      nothing beyond the real
  //      Ember Spill it throws.
  //      Servantflow Sweep musters
  //      the household and spends
  //      none of their strength.
  servantflowblade: { name: "Servantflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🪶", target: "enemy",
              dmg: 6, dmgU: 9, servantflow: true, servantflowDmgPer: 1,
              text: "Deal {d} damage." },
  servantflowward:  { name: "Servantflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🪶", target: "self",
              blk: 6, blkU: 9, servantflow: true, servantflowBlkPer: 1,
              text: "Gain {b} Block." },
  servantflowvenom: { name: "Servantflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🪶", target: "enemy",
              poison: 3, poisonU: 5, servantflow: true, servantflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  servantflowstep:  { name: "Servantflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🪶", target: "self",
              draw: 1, servantflow: true, servantflowDrawAt: 3, servantflowEnergyAt: 6,
              text: "Draw 1 card." },
  servantflowsweep: { name: "Servantflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🪶", target: "all",
              dmg: 5, dmgU: 7, servantflow: true, servantflowDmgPer: 2, servantflowMuster: true,
              text: "Deal {d} damage to ALL enemies." },
  servantflowheart: { name: "Servantflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              servantflow: true, servantflowPower: 1,
              text: "Whenever you play a Servantflow talisman while your servants have removed 18 or more HP this combat, draw 1 card and gain 4 Block." },
  // ---- riposteflow talismans: the
  //      answers your lantern has
  //      already thrown back are a
  //      weapon. Riposteflow steps
  //      read the real HP Perfect
  //      Guard ripostes have removed
  //      this combat — one step per
  //      6, counted up to 8. Shieldwall
  //      cashes the blow the wall
  //      swallowed and fades at turn
  //      end; Riposteflow cashes the
  //      answering itself, so over-
  //      block the heavy swing, let
  //      the lantern throw half of it
  //      back, and the flow stands
  //      all combat. A blow that
  //      lands, a blow too light to
  //      answer and a second blow in
  //      the same round throw nothing
  //      back, thorns are the hedge
  //      answering rather than the
  //      lantern, and overkill past a
  //      spirit's last HP removes
  //      nothing beyond the real
  //      Ember Spill it throws.
  //      Riposteflow Sweep answers
  //      again and spends no answer.
  riposteflowblade: { name: "Riposteflow Blade", cost: 1, type: "attack", rarity: "common", icon: "⚔️", target: "enemy",
              dmg: 6, dmgU: 9, riposteflow: true, riposteflowDmgPer: 1,
              text: "Deal {d} damage." },
  riposteflowward:  { name: "Riposteflow Ward", cost: 1, type: "skill", rarity: "common", icon: "⚔️", target: "self",
              blk: 6, blkU: 9, riposteflow: true, riposteflowBlkPer: 1,
              text: "Gain {b} Block." },
  riposteflowvenom: { name: "Riposteflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "⚔️", target: "enemy",
              poison: 3, poisonU: 5, riposteflow: true, riposteflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  riposteflowstep:  { name: "Riposteflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "⚔️", target: "self",
              draw: 1, riposteflow: true, riposteflowDrawAt: 3, riposteflowEnergyAt: 6,
              text: "Draw 1 card." },
  riposteflowsweep: { name: "Riposteflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "⚔️", target: "all",
              dmg: 5, dmgU: 7, riposteflow: true, riposteflowDmgPer: 2, riposteflowAnswer: true,
              text: "Deal {d} damage to ALL enemies." },
  riposteflowheart: { name: "Riposteflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              riposteflow: true, riposteflowPower: 1,
              text: "Whenever you play a Riposteflow talisman while your Perfect Guard ripostes have removed 18 or more HP this combat, draw 1 card and gain 4 Block." },
  // ---- oilflow talismans: the oil
  //      already burned is a weapon.
  //      Oilflow steps read the
  //      bottles of Lantern Oil spent
  //      on oil arts this combat —
  //      three steps per bottle,
  //      counted up to 8. Brimful
  //      cashes the oil still riding
  //      in the reserve and shrinks
  //      as you spend; Oilflow cashes
  //      the burning itself, so pour
  //      first and strike over the
  //      smoke. Oil merely gained,
  //      oil still held and a second
  //      press of an art already used
  //      this turn burn nothing.
  //      Oilflow Sweep breathes the
  //      smoke and refills no bottle.
  oilflowblade: { name: "Oilflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🪔", target: "enemy",
              dmg: 6, dmgU: 9, oilflow: true, oilflowDmgPer: 1,
              text: "Deal {d} damage." },
  oilflowward:  { name: "Oilflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🪔", target: "self",
              blk: 6, blkU: 9, oilflow: true, oilflowBlkPer: 1,
              text: "Gain {b} Block." },
  oilflowvenom: { name: "Oilflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🪔", target: "enemy",
              poison: 3, poisonU: 5, oilflow: true, oilflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  oilflowstep:  { name: "Oilflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🪔", target: "self",
              draw: 1, oilflow: true, oilflowDrawAt: 3, oilflowEnergyAt: 6,
              text: "Draw 1 card." },
  oilflowsweep: { name: "Oilflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🪔", target: "all",
              dmg: 5, dmgU: 7, oilflow: true, oilflowDmgPer: 2, oilflowSmoke: true,
              text: "Deal {d} damage to ALL enemies." },
  oilflowheart: { name: "Oilflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              oilflow: true, oilflowPower: 1,
              text: "Whenever you play an Oilflow talisman while 2 or more bottles of Lantern Oil have been burned this combat, draw 1 card and gain 4 Block." },
  // ---- artflow talismans: the arts
  //      already unleashed are a
  //      weapon. Artflow steps read
  //      the relic arts spent this
  //      combat — three steps per
  //      art, counted up to 8.
  //      Arsenal cashes the arts
  //      still standing ready and
  //      shrinks as you spend them;
  //      Artflow cashes the spending
  //      itself, so ring the bell,
  //      bite with the fang, then
  //      strike behind the echo. An
  //      art still ready, a press on
  //      a cooling icon and a passive
  //      relic unleash nothing.
  //      Artflow Sweep bows to the
  //      rack and shortens no
  //      cooldown.
  artflowblade: { name: "Artflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🔔", target: "enemy",
              dmg: 6, dmgU: 9, artflow: true, artflowDmgPer: 1,
              text: "Deal {d} damage." },
  artflowward:  { name: "Artflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🔔", target: "self",
              blk: 6, blkU: 9, artflow: true, artflowBlkPer: 1,
              text: "Gain {b} Block." },
  artflowvenom: { name: "Artflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🔔", target: "enemy",
              poison: 3, poisonU: 5, artflow: true, artflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  artflowstep:  { name: "Artflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🔔", target: "self",
              draw: 1, artflow: true, artflowDrawAt: 3, artflowEnergyAt: 6,
              text: "Draw 1 card." },
  artflowsweep: { name: "Artflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🔔", target: "all",
              dmg: 5, dmgU: 7, artflow: true, artflowDmgPer: 2, artflowBow: true,
              text: "Deal {d} damage to ALL enemies." },
  artflowheart: { name: "Artflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              artflow: true, artflowPower: 1,
              text: "Whenever you play an Artflow talisman while 2 or more relic arts have been unleashed this combat, draw 1 card and gain 4 Block." },
  // ---- afterglow talismans: the
  //      ultimate already unleashed
  //      is a weapon. Afterglow steps
  //      read the signature ultimates
  //      spent this combat — six
  //      steps per unleashing,
  //      counted up to 8. Kindled
  //      cashes the charge still held
  //      and starves when you spend
  //      it; Afterglow cashes the
  //      spending itself, so loose
  //      the flare first, then strike
  //      in its afterglow. Charge
  //      still riding at 100% and a
  //      press below full unleash
  //      nothing. Afterglow Sweep
  //      basks in the glow and
  //      refills no charge.
  afterglowblade: { name: "Afterglow Blade", cost: 1, type: "attack", rarity: "common", icon: "🌇", target: "enemy",
              dmg: 6, dmgU: 9, afterglow: true, afterglowDmgPer: 1,
              text: "Deal {d} damage." },
  afterglowward:  { name: "Afterglow Ward", cost: 1, type: "skill", rarity: "common", icon: "🌇", target: "self",
              blk: 6, blkU: 9, afterglow: true, afterglowBlkPer: 1,
              text: "Gain {b} Block." },
  afterglowvenom: { name: "Afterglow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🌇", target: "enemy",
              poison: 3, poisonU: 5, afterglow: true, afterglowPoisonPer: 2,
              text: "Apply {n} Poison." },
  afterglowstep:  { name: "Afterglow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🌇", target: "self",
              draw: 1, afterglow: true, afterglowDrawAt: 3, afterglowEnergyAt: 6,
              text: "Draw 1 card." },
  afterglowsweep: { name: "Afterglow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🌇", target: "all",
              dmg: 5, dmgU: 7, afterglow: true, afterglowDmgPer: 2, afterglowBask: true,
              text: "Deal {d} damage to ALL enemies." },
  afterglowheart: { name: "Afterglow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              afterglow: true, afterglowPower: 1,
              text: "Whenever you play an Afterglow talisman after your signature ultimate has been unleashed this combat, draw 1 card and gain 4 Block." },
  // ---- stanceflow talismans: the
  //      flips already swung are a
  //      weapon. Stanceflow steps
  //      read the lantern stance
  //      flips swung this combat —
  //      three steps per flip,
  //      counted up to 8. Dance
  //      cashes the stance you stand
  //      in; Stanceflow cashes the
  //      swinging itself, so flip
  //      early, let a dance unlock
  //      the toggle again, and
  //      strike over the swing.
  //      Standing in Bright or Dim
  //      feeds nothing, and a press
  //      on a locked toggle flips
  //      nothing. Stanceflow Sweep
  //      rides the swing for Block
  //      and moves no stance.
  stanceflowblade: { name: "Stanceflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🌓", target: "enemy",
              dmg: 6, dmgU: 9, stanceflow: true, stanceflowDmgPer: 1,
              text: "Deal {d} damage." },
  stanceflowward:  { name: "Stanceflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🌓", target: "self",
              blk: 6, blkU: 9, stanceflow: true, stanceflowBlkPer: 1,
              text: "Gain {b} Block." },
  stanceflowvenom: { name: "Stanceflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🌓", target: "enemy",
              poison: 3, poisonU: 5, stanceflow: true, stanceflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  stanceflowstep:  { name: "Stanceflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🌓", target: "self",
              draw: 1, stanceflow: true, stanceflowDrawAt: 3, stanceflowEnergyAt: 6,
              text: "Draw 1 card." },
  stanceflowsweep: { name: "Stanceflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🌓", target: "all",
              dmg: 5, dmgU: 7, stanceflow: true, stanceflowDmgPer: 2, stanceflowRide: true,
              text: "Deal {d} damage to ALL enemies." },
  stanceflowheart: { name: "Stanceflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              stanceflow: true, stanceflowPower: 1,
              text: "Whenever you play a Stanceflow talisman while 2 or more lantern stance flips have been swung this combat, draw 1 card and gain 4 Block." },
  // ---- weakflow talismans: the
  //      Weak already laid is a
  //      weapon. Weakflow steps
  //      read the Weak stacks your
  //      talismans and finales have
  //      applied this combat —
  //      two steps per stack,
  //      counted up to 8. Unravel
  //      cashes the debuffs still
  //      standing and shrinks as
  //      they decay; Weakflow
  //      cashes the laying itself,
  //      so weaken early and
  //      strike over the sagging
  //      arms. Weak that arrives
  //      by itself — the Qinist's
  //      opening note, yin wind
  //      terrain, a relic art, a
  //      servant's wail — writes
  //      nothing. Weakflow Sweep
  //      leans on the sag for
  //      Block and clears no Weak.
  weakflowblade: { name: "Weakflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🪫", target: "enemy",
              dmg: 6, dmgU: 9, weakflow: true, weakflowDmgPer: 1,
              text: "Deal {d} damage." },
  weakflowward:  { name: "Weakflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🪫", target: "self",
              blk: 6, blkU: 9, weakflow: true, weakflowBlkPer: 1,
              text: "Gain {b} Block." },
  weakflowvenom: { name: "Weakflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🪫", target: "enemy",
              poison: 3, poisonU: 5, weakflow: true, weakflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  weakflowstep:  { name: "Weakflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🪫", target: "self",
              draw: 1, weakflow: true, weakflowDrawAt: 3, weakflowEnergyAt: 6,
              text: "Draw 1 card." },
  weakflowsweep: { name: "Weakflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🪫", target: "all",
              dmg: 5, dmgU: 7, weakflow: true, weakflowDmgPer: 2, weakflowLean: true,
              text: "Deal {d} damage to ALL enemies." },
  weakflowheart: { name: "Weakflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              weakflow: true, weakflowPower: 1,
              text: "Whenever you play a Weakflow talisman while 3 or more Weak has been applied this combat, draw 1 card and gain 4 Block." },
  // ---- vulnflow talismans: the
  //      Vulnerable already laid
  //      is a weapon. Vulnflow
  //      steps read the Vulnerable
  //      stacks your talismans
  //      and finales have applied
  //      this combat — two steps
  //      per stack, counted up
  //      to 8. Unravel cashes the
  //      debuffs still standing
  //      and shrinks as they
  //      decay; Vulnflow cashes
  //      the laying itself, so
  //      open the wound early
  //      and strike into it.
  //      Vulnerable that arrives
  //      by itself — the Qinist's
  //      opening note, a stagger,
  //      a relic art, a servant —
  //      writes nothing, and
  //      Weak through the same
  //      door is not Vulnerable.
  //      Vulnflow Sweep presses
  //      the wound for Block and
  //      closes no Vulnerable.
  vulnflowblade: { name: "Vulnflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🩻", target: "enemy",
              dmg: 6, dmgU: 9, vulnflow: true, vulnflowDmgPer: 1,
              text: "Deal {d} damage." },
  vulnflowward:  { name: "Vulnflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🩻", target: "self",
              blk: 6, blkU: 9, vulnflow: true, vulnflowBlkPer: 1,
              text: "Gain {b} Block." },
  vulnflowvenom: { name: "Vulnflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🩻", target: "enemy",
              poison: 3, poisonU: 5, vulnflow: true, vulnflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  vulnflowstep:  { name: "Vulnflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🩻", target: "self",
              draw: 1, vulnflow: true, vulnflowDrawAt: 3, vulnflowEnergyAt: 6,
              text: "Draw 1 card." },
  vulnflowsweep: { name: "Vulnflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🩻", target: "all",
              dmg: 5, dmgU: 7, vulnflow: true, vulnflowDmgPer: 2, vulnflowPress: true,
              text: "Deal {d} damage to ALL enemies." },
  vulnflowheart: { name: "Vulnflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              vulnflow: true, vulnflowPower: 1,
              text: "Whenever you play a Vulnflow talisman while 3 or more Vulnerable has been applied this combat, draw 1 card and gain 4 Block." },
  // ---- poisonflow talismans: the
  //      Poison already poured is
  //      a weapon. Poisonflow
  //      steps read the Poison
  //      poured through
  //      applyPoison this combat
  //      — one step per 3 Poison,
  //      counted up to 8. Miasma
  //      cashes the Poison still
  //      standing and shrinks as
  //      it ticks down;
  //      Venomflow cashes the
  //      ticking itself;
  //      Poisonflow cashes the
  //      pouring, so pour early
  //      and strike over the
  //      vial. Poison that is
  //      simply standing there —
  //      a soul jar, terrain, a
  //      blessing, a set bonus
  //      writing straight onto
  //      the spirit — pours
  //      nothing, and Burn
  //      through its own door is
  //      not Poison. Poisonflow
  //      Sweep drinks from the
  //      vial for Block and
  //      drains no Poison.
  poisonflowblade: { name: "Poisonflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🧴", target: "enemy",
              dmg: 6, dmgU: 9, poisonflow: true, poisonflowDmgPer: 1,
              text: "Deal {d} damage." },
  poisonflowward:  { name: "Poisonflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🧴", target: "self",
              blk: 6, blkU: 9, poisonflow: true, poisonflowBlkPer: 1,
              text: "Gain {b} Block." },
  poisonflowvenom: { name: "Poisonflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🧴", target: "enemy",
              poison: 3, poisonU: 5, poisonflow: true, poisonflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  poisonflowstep:  { name: "Poisonflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🧴", target: "self",
              draw: 1, poisonflow: true, poisonflowDrawAt: 3, poisonflowEnergyAt: 6,
              text: "Draw 1 card." },
  poisonflowsweep: { name: "Poisonflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🧴", target: "all",
              dmg: 5, dmgU: 7, poisonflow: true, poisonflowDmgPer: 2, poisonflowDrink: true,
              text: "Deal {d} damage to ALL enemies." },
  poisonflowheart: { name: "Poisonflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              poisonflow: true, poisonflowPower: 1,
              text: "Whenever you play a Poisonflow talisman while 9 or more Poison has been applied this combat, draw 1 card and gain 4 Block." },
  // ---- brandflow talismans: the
  //      Burn already branded is
  //      a weapon. Brandflow
  //      steps read the Burn
  //      laid through applyBurn
  //      this combat — one step
  //      per 3 Burn, counted up
  //      to 8. Pyre cashes the
  //      Burn still standing and
  //      shrinks as it ticks
  //      down; Burnflow cashes
  //      the ticking itself;
  //      Brandflow cashes the
  //      branding, so brand
  //      early and strike over
  //      the iron. Burn that is
  //      simply standing there —
  //      terrain, a blessing, a
  //      set bonus writing
  //      straight onto the
  //      spirit — brands
  //      nothing, and Poison
  //      through its own door is
  //      not Burn. Brandflow
  //      Sweep fans the embers
  //      for Block and douses
  //      no Burn.
  brandflowblade: { name: "Brandflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🔖", target: "enemy",
              dmg: 6, dmgU: 9, brandflow: true, brandflowDmgPer: 1,
              text: "Deal {d} damage." },
  brandflowward:  { name: "Brandflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🔖", target: "self",
              blk: 6, blkU: 9, brandflow: true, brandflowBlkPer: 1,
              text: "Gain {b} Block." },
  brandflowbrand: { name: "Brandflow Brand", cost: 1, type: "skill", rarity: "uncommon", icon: "🔖", target: "enemy",
              burn: 3, burnU: 5, brandflow: true, brandflowBurnPer: 2,
              text: "Apply {n} Burn." },
  brandflowstep:  { name: "Brandflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🔖", target: "self",
              draw: 1, brandflow: true, brandflowDrawAt: 3, brandflowEnergyAt: 6,
              text: "Draw 1 card." },
  brandflowsweep: { name: "Brandflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🔖", target: "all",
              dmg: 5, dmgU: 7, brandflow: true, brandflowDmgPer: 2, brandflowFan: true,
              text: "Deal {d} damage to ALL enemies." },
  brandflowheart: { name: "Brandflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              brandflow: true, brandflowPower: 1,
              text: "Whenever you play a Brandflow talisman while 9 or more Burn has been applied this combat, draw 1 card and gain 4 Block." },
  // ---- overflow talismans: the
  //      damage already poured
  //      past a spirit's last HP
  //      is a weapon. Overflow
  //      steps read the true
  //      excess written in
  //      damageEnemy this
  //      combat — one step per
  //      6 overkill, counted up
  //      to 8. Ember Spill
  //      already throws half the
  //      excess at the weakest
  //      spirit; Overflow cashes
  //      the pouring itself, so
  //      finishing a wounded
  //      spirit with a huge
  //      talisman is a plan, not
  //      a waste. A blow the
  //      Block swallows, an exact
  //      kill and a blow that
  //      merely wounds pour
  //      nothing — only what
  //      lands past the last HP
  //      counts. Overflow Sweep
  //      pours the excess out
  //      for Block and spends
  //      none of it.
  overflowblade: { name: "Overflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🫗", target: "enemy",
              dmg: 6, dmgU: 9, overflow: true, overflowDmgPer: 1,
              text: "Deal {d} damage." },
  overflowward:  { name: "Overflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🫗", target: "self",
              blk: 6, blkU: 9, overflow: true, overflowBlkPer: 1,
              text: "Gain {b} Block." },
  overflowvenom: { name: "Overflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🫗", target: "enemy",
              poison: 3, poisonU: 5, overflow: true, overflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  overflowstep:  { name: "Overflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🫗", target: "self",
              draw: 1, overflow: true, overflowDrawAt: 3, overflowEnergyAt: 6,
              text: "Draw 1 card." },
  overflowsweep: { name: "Overflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🫗", target: "all",
              dmg: 5, dmgU: 7, overflow: true, overflowDmgPer: 2, overflowPour: true,
              text: "Deal {d} damage to ALL enemies." },
  overflowheart: { name: "Overflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              overflow: true, overflowPower: 1,
              text: "Whenever you play an Overflow talisman while 18 or more overkill damage has been poured this combat, draw 1 card and gain 4 Block." },
  // ---- diceflow talismans: a
  //      spirit forced to change
  //      its mind is a weapon.
  //      Diceflow steps read the
  //      true count of spirits
  //      whose intent the Fate
  //      Dice actually changed
  //      this combat — three
  //      steps per changed mind,
  //      counted up to 8. The
  //      dice roll once, so when
  //      you shake them is the
  //      decision: early over a
  //      full room, or held for
  //      the blow you cannot
  //      take. A spirit that
  //      keeps its intent, a
  //      staggered spirit and a
  //      banished one change no
  //      mind. Diceflow Sweep
  //      gathers the changed
  //      minds for Block and
  //      unrolls nothing.
  diceblade: { name: "Diceflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🎲", target: "enemy",
              dmg: 6, dmgU: 9, diceflow: true, diceflowDmgPer: 1,
              text: "Deal {d} damage." },
  diceward:  { name: "Diceflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🎲", target: "self",
              blk: 6, blkU: 9, diceflow: true, diceflowBlkPer: 1,
              text: "Gain {b} Block." },
  dicevenom: { name: "Diceflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🎲", target: "enemy",
              poison: 3, poisonU: 5, diceflow: true, diceflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  dicestep:  { name: "Diceflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🎲", target: "self",
              draw: 1, diceflow: true, diceflowDrawAt: 3, diceflowEnergyAt: 6,
              text: "Draw 1 card." },
  dicesweep: { name: "Diceflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🎲", target: "all",
              dmg: 5, dmgU: 7, diceflow: true, diceflowDmgPer: 2, diceflowGather: true,
              text: "Deal {d} damage to ALL enemies." },
  diceheart: { name: "Diceflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              diceflow: true, diceflowPower: 1,
              text: "Whenever you play a Diceflow talisman while 2 or more spirits have changed their minds to the Fate Dice this combat, draw 1 card and gain 4 Block." },
  // ---- jarflow talismans: a
  //      bottled spirit is a
  //      weapon. Jarflow steps
  //      read the true count of
  //      spirits captured into a
  //      soul jar this combat —
  //      four steps per capture,
  //      counted up to 8. A soul
  //      carried in from an
  //      earlier fight, a banished
  //      spirit and a paper
  //      offering bottle nothing;
  //      releasing or binding a
  //      jar never shrinks the
  //      ledger. Wear a spirit
  //      down and bottle it
  //      instead of finishing it,
  //      then strike behind the
  //      glass. Jarflow Sweep
  //      raises the jars for
  //      Block and uncorks none.
  jarblade: { name: "Jarflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🫙", target: "enemy",
              dmg: 6, dmgU: 9, jarflow: true, jarflowDmgPer: 1,
              text: "Deal {d} damage." },
  jarward:  { name: "Jarflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🫙", target: "self",
              blk: 6, blkU: 9, jarflow: true, jarflowBlkPer: 1,
              text: "Gain {b} Block." },
  jarvenom: { name: "Jarflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🫙", target: "enemy",
              poison: 3, poisonU: 5, jarflow: true, jarflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  jarstep:  { name: "Jarflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🫙", target: "self",
              draw: 1, jarflow: true, jarflowDrawAt: 4, jarflowEnergyAt: 8,
              text: "Draw 1 card." },
  jarsweep: { name: "Jarflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🫙", target: "all",
              dmg: 5, dmgU: 7, jarflow: true, jarflowDmgPer: 2, jarflowRaise: true,
              text: "Deal {d} damage to ALL enemies." },
  jarheart: { name: "Jarflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              jarflow: true, jarflowPower: 1,
              text: "Whenever you play a Jarflow talisman while 1 or more spirits have been captured into a soul jar this combat, draw 1 card and gain 4 Block." },
  // ---- dartflow talismans: a
  //      dart already thrown is
  //      a weapon. Dartflow steps
  //      read the true count of
  //      Paper Darts thrown this
  //      combat — two steps per
  //      throw, counted up to 8.
  //      Folding a dart throws
  //      nothing, a dart riding
  //      unthrown in hand is the
  //      Quiver's business, and a
  //      dart discarded or
  //      scattered at end of turn
  //      was never thrown. Throw
  //      early, then strike in
  //      the paper storm. Dartflow
  //      Sweep gathers the thrown
  //      darts for Block and
  //      recalls none.
  dartblade: { name: "Dartflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🎯", target: "enemy",
              dmg: 6, dmgU: 9, dartflow: true, dartflowDmgPer: 1,
              text: "Deal {d} damage." },
  dartward:  { name: "Dartflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🎯", target: "self",
              blk: 6, blkU: 9, dartflow: true, dartflowBlkPer: 1,
              text: "Gain {b} Block." },
  dartvenom: { name: "Dartflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🎯", target: "enemy",
              poison: 3, poisonU: 5, dartflow: true, dartflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  dartstep:  { name: "Dartflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🎯", target: "self",
              draw: 1, dartflow: true, dartflowDrawAt: 4, dartflowEnergyAt: 8,
              text: "Draw 1 card." },
  dartsweep: { name: "Dartflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🎯", target: "all",
              dmg: 5, dmgU: 7, dartflow: true, dartflowDmgPer: 2, dartflowGather: true,
              text: "Deal {d} damage to ALL enemies." },
  dartheart: { name: "Dartflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              dartflow: true, dartflowPower: 1,
              text: "Whenever you play a Dartflow talisman while 2 or more Paper Darts have been thrown this combat, draw 1 card and gain 4 Block." },
  // ---- releaseflow talismans:
  //      a soul set free is a
  //      weapon. Releaseflow
  //      steps read the true
  //      count of bottled souls
  //      released this combat —
  //      four steps per release,
  //      counted up to 8. A soul
  //      still riding in its
  //      jar, a soul bound to
  //      serve and a spirit
  //      merely captured free
  //      nothing. Uncork early,
  //      then strike behind the
  //      departing soul.
  //      Releaseflow Sweep waves
  //      the freed souls on for
  //      Block and corks none.
  releaseblade: { name: "Releaseflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🕊️", target: "enemy",
              dmg: 6, dmgU: 9, releaseflow: true, releaseflowDmgPer: 1,
              text: "Deal {d} damage." },
  releaseward:  { name: "Releaseflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🕊️", target: "self",
              blk: 6, blkU: 9, releaseflow: true, releaseflowBlkPer: 1,
              text: "Gain {b} Block." },
  releasevenom: { name: "Releaseflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🕊️", target: "enemy",
              poison: 3, poisonU: 5, releaseflow: true, releaseflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  releasestep:  { name: "Releaseflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🕊️", target: "self",
              draw: 1, releaseflow: true, releaseflowDrawAt: 4, releaseflowEnergyAt: 8,
              text: "Draw 1 card." },
  releasesweep: { name: "Releaseflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🕊️", target: "all",
              dmg: 5, dmgU: 7, releaseflow: true, releaseflowDmgPer: 2, releaseflowWave: true,
              text: "Deal {d} damage to ALL enemies." },
  releaseheart: { name: "Releaseflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              releaseflow: true, releaseflowPower: 1,
              text: "Whenever you play a Releaseflow talisman while 1 or more bottled souls have been released this combat, draw 1 card and gain 4 Block." },
  // ---- bindflow talismans:
  //      a soul bound to serve
  //      is a weapon. Bindflow
  //      steps read the true
  //      count of bottled souls
  //      bound as servants this
  //      combat — eight steps
  //      per binding, counted
  //      up to 8 (one servant
  //      stands at a time). A
  //      soul still riding in
  //      its jar, a soul set
  //      free and a spirit
  //      merely captured bind
  //      nothing. Chain the
  //      soul early, then strike
  //      beside your servant.
  //      Bindflow Sweep takes
  //      the chain's weight for
  //      Block and unbinds none.
  bindblade: { name: "Bindflow Blade", cost: 1, type: "attack", rarity: "common", icon: "⛓️", target: "enemy",
              dmg: 6, dmgU: 9, bindflow: true, bindflowDmgPer: 1,
              text: "Deal {d} damage." },
  bindward:  { name: "Bindflow Ward", cost: 1, type: "skill", rarity: "common", icon: "⛓️", target: "self",
              blk: 6, blkU: 9, bindflow: true, bindflowBlkPer: 1,
              text: "Gain {b} Block." },
  bindvenom: { name: "Bindflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "⛓️", target: "enemy",
              poison: 3, poisonU: 5, bindflow: true, bindflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  bindstep:  { name: "Bindflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "⛓️", target: "self",
              draw: 1, bindflow: true, bindflowDrawAt: 4, bindflowEnergyAt: 8,
              text: "Draw 1 card." },
  bindsweep: { name: "Bindflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "⛓️", target: "all",
              dmg: 5, dmgU: 7, bindflow: true, bindflowDmgPer: 2, bindflowChain: true,
              text: "Deal {d} damage to ALL enemies." },
  bindheart: { name: "Bindflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              bindflow: true, bindflowPower: 1,
              text: "Whenever you play a Bindflow talisman while 1 or more bottled souls have been bound to serve this combat, draw 1 card and gain 4 Block." },
  // ---- offeringflow talismans:
  //      paper money burned for
  //      a departing spirit is
  //      a weapon. Offeringflow
  //      steps read the gold
  //      truly paid in a Paper
  //      Offering this combat —
  //      one step per 5 gold,
  //      counted up to 8, so a
  //      dearer spirit buys a
  //      stronger smoke. Gold
  //      merely held, gold
  //      staked on the wager and
  //      gold spent in a shop
  //      burn no offering. Bribe
  //      the expensive one away,
  //      then strike the rest
  //      through the smoke.
  //      Offeringflow Sweep
  //      breathes the ash and
  //      recalls no departed.
  offerblade: { name: "Offeringflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🧧", target: "enemy",
              dmg: 6, dmgU: 9, offeringflow: true, offeringflowDmgPer: 1,
              text: "Deal {d} damage." },
  offerward:  { name: "Offeringflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🧧", target: "self",
              blk: 6, blkU: 9, offeringflow: true, offeringflowBlkPer: 1,
              text: "Gain {b} Block." },
  offervenom: { name: "Offeringflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🧧", target: "enemy",
              poison: 3, poisonU: 5, offeringflow: true, offeringflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  offerstep:  { name: "Offeringflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🧧", target: "self",
              draw: 1, offeringflow: true, offeringflowDrawAt: 4, offeringflowEnergyAt: 8,
              text: "Draw 1 card." },
  offersweep: { name: "Offeringflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🧧", target: "all",
              dmg: 5, dmgU: 7, offeringflow: true, offeringflowDmgPer: 2, offeringflowAsh: true,
              text: "Deal {d} damage to ALL enemies." },
  offerheart: { name: "Offeringflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              offeringflow: true, offeringflowPower: 1,
              text: "Whenever you play an Offeringflow talisman while 20 or more gold has been burned in a Paper Offering this combat, draw 1 card and gain 4 Block." },
  // ---- wagerflow talismans:
  //      gold staked on your
  //      own tempo is a weapon.
  //      Wagerflow steps read
  //      the payout the tower
  //      promised when the
  //      Lantern Wager was laid
  //      this combat — one step
  //      per 10 gold promised,
  //      counted up to 8, so
  //      betting on a fresh room
  //      buys a stronger nerve
  //      than betting on a
  //      nearly-dead one. Gold
  //      merely held, gold
  //      burned in an offering
  //      and gold spent in a
  //      shop stake no wager.
  //      Lay the bet early,
  //      then strike inside the
  //      window it bought.
  //      Wagerflow Sweep rides
  //      the odds and settles
  //      no bet.
  wagerblade: { name: "Wagerflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🎰", target: "enemy",
              dmg: 6, dmgU: 9, wagerflow: true, wagerflowDmgPer: 1,
              text: "Deal {d} damage." },
  wagerward:  { name: "Wagerflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🎰", target: "self",
              blk: 6, blkU: 9, wagerflow: true, wagerflowBlkPer: 1,
              text: "Gain {b} Block." },
  wagervenom: { name: "Wagerflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🎰", target: "enemy",
              poison: 3, poisonU: 5, wagerflow: true, wagerflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  wagerstep:  { name: "Wagerflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🎰", target: "self",
              draw: 1, wagerflow: true, wagerflowDrawAt: 3, wagerflowEnergyAt: 6,
              text: "Draw 1 card." },
  wagersweep: { name: "Wagerflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🎰", target: "all",
              dmg: 5, dmgU: 7, wagerflow: true, wagerflowDmgPer: 2, wagerflowOdds: true,
              text: "Deal {d} damage to ALL enemies." },
  wagerheart: { name: "Wagerflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              wagerflow: true, wagerflowPower: 1,
              text: "Whenever you play a Wagerflow talisman while the tower has promised 40 or more gold on this combat's Lantern Wager, draw 1 card and gain 4 Block." },
  // ---- pinflow talismans:
  //      every spirit the lantern
  //      light is truly pinned
  //      onto this combat feeds
  //      them, 3 Pinflow steps
  //      per pin, up to 8. A
  //      mark merely standing,
  //      re-clicking the lit
  //      spirit and a locked
  //      same-turn move pin
  //      nothing. Spotlight
  //      reads how long the
  //      mark has rested;
  //      Pinflow reads the
  //      pinning itself and
  //      never shrinks when
  //      the light moves on.
  //      Pinflow Sweep gathers
  //      the light and moves
  //      no mark.
  pinblade: { name: "Pinflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🔆", target: "enemy",
              dmg: 6, dmgU: 9, pinflow: true, pinflowDmgPer: 1,
              text: "Deal {d} damage." },
  pinward:  { name: "Pinflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🔆", target: "self",
              blk: 6, blkU: 9, pinflow: true, pinflowBlkPer: 1,
              text: "Gain {b} Block." },
  pinvenom: { name: "Pinflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🔆", target: "enemy",
              poison: 3, poisonU: 5, pinflow: true, pinflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  pinstep:  { name: "Pinflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🔆", target: "self",
              draw: 1, pinflow: true, pinflowDrawAt: 3, pinflowEnergyAt: 6,
              text: "Draw 1 card." },
  pinsweep: { name: "Pinflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🔆", target: "all",
              dmg: 5, dmgU: 7, pinflow: true, pinflowDmgPer: 2, pinflowGather: true,
              text: "Deal {d} damage to ALL enemies." },
  pinheart: { name: "Pinflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              pinflow: true, pinflowPower: 1,
              text: "Whenever you play a Pinflow talisman after the lantern light has been pinned onto 2 or more spirits this combat, draw 1 card and gain 4 Block." },
  // ---- kneelflow talismans:
  //      every spirit truly
  //      brought to its knees
  //      this combat feeds
  //      them, 4 Kneelflow
  //      steps per stagger, up
  //      to 8. Wearing poise
  //      down without breaking
  //      it, a killing blow and
  //      a spirit already
  //      kneeling kneel
  //      nothing. Topple reads
  //      the wobble before the
  //      stagger, Reeling the
  //      spirits kneeling now;
  //      Kneelflow reads the
  //      kneeling itself and
  //      never shrinks when
  //      they rise. Kneelflow
  //      Sweep stands over
  //      them and sets no
  //      spirit upright.
  kneeblade: { name: "Kneelflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🧎", target: "enemy",
              dmg: 6, dmgU: 9, kneelflow: true, kneelflowDmgPer: 1,
              text: "Deal {d} damage." },
  kneeward:  { name: "Kneelflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🧎", target: "self",
              blk: 6, blkU: 9, kneelflow: true, kneelflowBlkPer: 1,
              text: "Gain {b} Block." },
  kneevenom: { name: "Kneelflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🧎", target: "enemy",
              poison: 3, poisonU: 5, kneelflow: true, kneelflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  kneestep:  { name: "Kneelflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🧎", target: "self",
              draw: 1, kneelflow: true, kneelflowDrawAt: 4, kneelflowEnergyAt: 8,
              text: "Draw 1 card." },
  kneesweep: { name: "Kneelflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🧎", target: "all",
              dmg: 5, dmgU: 7, kneelflow: true, kneelflowDmgPer: 2, kneelflowStand: true,
              text: "Deal {d} damage to ALL enemies." },
  kneeheart: { name: "Kneelflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              kneelflow: true, kneelflowPower: 1,
              text: "Whenever you play a Kneelflow talisman after 1 or more spirits have been brought to their knees this combat, draw 1 card and gain 4 Block." },
  // ---- shuffleflow talismans:
  //      every true reshuffle
  //      of the discard pile
  //      back into the draw
  //      pile this combat feeds
  //      them, 4 Shuffleflow
  //      steps per reshuffle,
  //      up to 8. The opening
  //      shuffle, a Second Deal
  //      mulligan and drawing
  //      without emptying the
  //      pile reshuffle
  //      nothing. Well reads
  //      the talismans still
  //      waiting and shrinks as
  //      you draw; Shuffleflow
  //      reads the cycle
  //      itself and never
  //      shrinks. Shuffleflow
  //      Sweep rides the cycle
  //      and shuffles nothing.
  shufblade: { name: "Shuffleflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🔀", target: "enemy",
              dmg: 6, dmgU: 9, shuffleflow: true, shuffleflowDmgPer: 1,
              text: "Deal {d} damage." },
  shufward:  { name: "Shuffleflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🔀", target: "self",
              blk: 6, blkU: 9, shuffleflow: true, shuffleflowBlkPer: 1,
              text: "Gain {b} Block." },
  shufvenom: { name: "Shuffleflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🔀", target: "enemy",
              poison: 3, poisonU: 5, shuffleflow: true, shuffleflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  shufstep:  { name: "Shuffleflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🔀", target: "self",
              draw: 1, shuffleflow: true, shuffleflowDrawAt: 4, shuffleflowEnergyAt: 8,
              text: "Draw 1 card." },
  shufsweep: { name: "Shuffleflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🔀", target: "all",
              dmg: 5, dmgU: 7, shuffleflow: true, shuffleflowDmgPer: 2, shuffleflowRide: true,
              text: "Deal {d} damage to ALL enemies." },
  shufheart: { name: "Shuffleflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              shuffleflow: true, shuffleflowPower: 1,
              text: "Whenever you play a Shuffleflow talisman after your discard pile has reshuffled 1 or more times this combat, draw 1 card and gain 4 Block." },
  // ---- summonflow talismans:
  //      every paper servant
  //      truly folded into the
  //      fight this combat
  //      feeds them, 3
  //      Summonflow steps per
  //      folding, up to 8. The
  //      household already
  //      standing when the
  //      fight opens, a bound
  //      soul and a servant
  //      merely acting fold
  //      nothing. Household
  //      reads the power
  //      standing beside you;
  //      Servantflow reads the
  //      blows it lands;
  //      Summonflow reads the
  //      folding itself and
  //      never shrinks.
  //      Summonflow Sweep bows
  //      to the household and
  //      folds nothing.
  summblade: { name: "Summonflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🎎", target: "enemy",
              dmg: 6, dmgU: 9, summonflow: true, summonflowDmgPer: 1,
              text: "Deal {d} damage." },
  summward:  { name: "Summonflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🎎", target: "self",
              blk: 6, blkU: 9, summonflow: true, summonflowBlkPer: 1,
              text: "Gain {b} Block." },
  summvenom: { name: "Summonflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🎎", target: "enemy",
              poison: 3, poisonU: 5, summonflow: true, summonflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  summstep:  { name: "Summonflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🎎", target: "self",
              draw: 1, summonflow: true, summonflowDrawAt: 3, summonflowEnergyAt: 6,
              text: "Draw 1 card." },
  summsweep: { name: "Summonflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🎎", target: "all",
              dmg: 5, dmgU: 7, summonflow: true, summonflowDmgPer: 2, summonflowBow: true,
              text: "Deal {d} damage to ALL enemies." },
  summheart: { name: "Summonflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              summonflow: true, summonflowPower: 1,
              text: "Whenever you play a Summonflow talisman after 2 or more paper servants have been folded into the fight this combat, draw 1 card and gain 4 Block." },
  // ---- mirrorflow talismans:
  //      every Ephemeral copy
  //      truly mirrored into
  //      your hand this combat
  //      feeds them, 3
  //      Mirrorflow steps per
  //      mirroring, up to 8. A
  //      copy already standing
  //      in hand, a copy played
  //      and a mirror that finds
  //      nothing to reflect
  //      mirror nothing.
  //      Glassbound reads the
  //      copies still unplayed;
  //      Reflected Edge and
  //      Shard Storm read copies
  //      played; Mirrorflow
  //      reads the mirroring
  //      itself and never
  //      shrinks. Mirrorflow
  //      Sweep steps through
  //      the glass and mirrors
  //      nothing.
  mirrblade: { name: "Mirrorflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🪩", target: "enemy",
              dmg: 6, dmgU: 9, mirrorflow: true, mirrorflowDmgPer: 1,
              text: "Deal {d} damage." },
  mirrward:  { name: "Mirrorflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🪩", target: "self",
              blk: 6, blkU: 9, mirrorflow: true, mirrorflowBlkPer: 1,
              text: "Gain {b} Block." },
  mirrvenom: { name: "Mirrorflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🪩", target: "enemy",
              poison: 3, poisonU: 5, mirrorflow: true, mirrorflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  mirrstep:  { name: "Mirrorflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🪩", target: "self",
              draw: 1, mirrorflow: true, mirrorflowDrawAt: 3, mirrorflowEnergyAt: 6,
              text: "Draw 1 card." },
  mirrsweep: { name: "Mirrorflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🪩", target: "all",
              dmg: 5, dmgU: 7, mirrorflow: true, mirrorflowDmgPer: 2, mirrorflowGlass: true,
              text: "Deal {d} damage to ALL enemies." },
  mirrheart: { name: "Mirrorflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              mirrorflow: true, mirrorflowPower: 1,
              text: "Whenever you play a Mirrorflow talisman after 2 or more Ephemeral copies have been mirrored into your hand this combat, draw 1 card and gain 4 Block." },
  // ---- crownflow talismans:
  //      every crowned victory
  //      this run — elite,
  //      Gate Warden, secret
  //      guardian, mimic or
  //      fallen echo — feeds
  //      them, 3 Crownflow
  //      steps per crown, up
  //      to 8. Ordinary rooms,
  //      a crowned fight still
  //      unwon and trials or
  //      the gauntlet crown
  //      nothing. Tally reads
  //      every spirit banished
  //      this run; Crownflow
  //      reads only the crowns
  //      and never shrinks, so
  //      hunting elites arms
  //      the rest of the climb.
  //      Crownflow Sweep wears
  //      the crowns and crowns
  //      nothing.
  crownblade: { name: "Crownflow Blade", cost: 1, type: "attack", rarity: "common", icon: "👑", target: "enemy",
              dmg: 6, dmgU: 9, crownflow: true, crownflowDmgPer: 1,
              text: "Deal {d} damage." },
  crownward:  { name: "Crownflow Ward", cost: 1, type: "skill", rarity: "common", icon: "👑", target: "self",
              blk: 6, blkU: 9, crownflow: true, crownflowBlkPer: 1,
              text: "Gain {b} Block." },
  crownvenom: { name: "Crownflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "👑", target: "enemy",
              poison: 3, poisonU: 5, crownflow: true, crownflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  crownstep:  { name: "Crownflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "👑", target: "self",
              draw: 1, crownflow: true, crownflowDrawAt: 3, crownflowEnergyAt: 6,
              text: "Draw 1 card." },
  crownsweep: { name: "Crownflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "👑", target: "all",
              dmg: 5, dmgU: 7, crownflow: true, crownflowDmgPer: 2, crownflowWear: true,
              text: "Deal {d} damage to ALL enemies." },
  crownheart: { name: "Crownflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              crownflow: true, crownflowPower: 1,
              text: "Whenever you play a Crownflow talisman after 2 or more crowned victories this run, draw 1 card and gain 4 Block." },
  // ---- roadflow talismans:
  //      every room truly
  //      entered this run
  //      feeds them, 1
  //      Roadflow step per 2
  //      rooms walked, up to
  //      8. Altitude reads the
  //      floor you stand on;
  //      Roadflow reads the
  //      road behind you and
  //      never shrinks, so the
  //      secret stair's leap —
  //      three floors gained,
  //      rooms never entered —
  //      is a true trade, and
  //      trials or the
  //      gauntlet walk
  //      nothing. Roadflow
  //      Sweep walks the road
  //      home and enters
  //      nothing.
  roadblade: { name: "Roadflow Blade", cost: 1, type: "attack", rarity: "common", icon: "👣", target: "enemy",
              dmg: 6, dmgU: 9, roadflow: true, roadflowDmgPer: 1,
              text: "Deal {d} damage." },
  roadward:  { name: "Roadflow Ward", cost: 1, type: "skill", rarity: "common", icon: "👣", target: "self",
              blk: 6, blkU: 9, roadflow: true, roadflowBlkPer: 1,
              text: "Gain {b} Block." },
  roadvenom: { name: "Roadflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "👣", target: "enemy",
              poison: 3, poisonU: 5, roadflow: true, roadflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  roadstep:  { name: "Roadflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "👣", target: "self",
              draw: 1, roadflow: true, roadflowDrawAt: 3, roadflowEnergyAt: 6,
              text: "Draw 1 card." },
  roadsweep: { name: "Roadflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "👣", target: "all",
              dmg: 5, dmgU: 7, roadflow: true, roadflowDmgPer: 2, roadflowWalk: true,
              text: "Deal {d} damage to ALL enemies." },
  roadheart: { name: "Roadflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              roadflow: true, roadflowPower: 1,
              text: "Whenever you play a Roadflow talisman after entering 12 or more rooms this run, draw 1 card and gain 4 Block." },
  // ---- relicflow talismans:
  //      every relic truly
  //      gained this run
  //      feeds them, 2
  //      Relicflow steps per
  //      relic taken, up to
  //      8. Cabinet reads the
  //      relics standing on
  //      the shelf and fusion
  //      honestly shrinks
  //      it; Relicflow reads
  //      the taking itself
  //      and never shrinks,
  //      so a skipped relic
  //      taken for gold and
  //      a shelf still bare
  //      feed nothing, and
  //      trials or the
  //      gauntlet take
  //      nothing. Relicflow
  //      Sweep bows to the
  //      shelf and gains
  //      nothing.
  relblade: { name: "Relicflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🏺", target: "enemy",
              dmg: 6, dmgU: 9, relicflow: true, relicflowDmgPer: 1,
              text: "Deal {d} damage." },
  relward:  { name: "Relicflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🏺", target: "self",
              blk: 6, blkU: 9, relicflow: true, relicflowBlkPer: 1,
              text: "Gain {b} Block." },
  relvenom: { name: "Relicflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🏺", target: "enemy",
              poison: 3, poisonU: 5, relicflow: true, relicflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  relstep:  { name: "Relicflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🏺", target: "self",
              draw: 1, relicflow: true, relicflowDrawAt: 3, relicflowEnergyAt: 6,
              text: "Draw 1 card." },
  relsweep: { name: "Relicflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🏺", target: "all",
              dmg: 5, dmgU: 7, relicflow: true, relicflowDmgPer: 2, relicflowBow: true,
              text: "Deal {d} damage to ALL enemies." },
  relheart: { name: "Relicflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              relicflow: true, relicflowPower: 1,
              text: "Whenever you play a Relicflow talisman after gaining 2 or more relics this run, draw 1 card and gain 4 Block." },
  // ---- brewflow talismans:
  //      every Grand Elixir
  //      truly brewed this run
  //      feeds them, 4
  //      Brewflow steps per
  //      brew, up to 8.
  //      Apothecary reads the
  //      bottles standing on
  //      the belt and brewing
  //      honestly shrinks it;
  //      Quaff reads bottles
  //      drunk; Brewflow reads
  //      the brewing itself
  //      and never shrinks,
  //      so a cold still and
  //      bottles merely held
  //      feed nothing, and
  //      trials or the
  //      gauntlet seal the
  //      still. Brewflow
  //      Sweep sips the steam
  //      and brews nothing.
  brewblade: { name: "Brewflow Blade", cost: 1, type: "attack", rarity: "common", icon: "⚗️", target: "enemy",
              dmg: 6, dmgU: 9, brewflow: true, brewflowDmgPer: 1,
              text: "Deal {d} damage." },
  brewward:  { name: "Brewflow Ward", cost: 1, type: "skill", rarity: "common", icon: "⚗️", target: "self",
              blk: 6, blkU: 9, brewflow: true, brewflowBlkPer: 1,
              text: "Gain {b} Block." },
  brewvenom: { name: "Brewflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "⚗️", target: "enemy",
              poison: 3, poisonU: 5, brewflow: true, brewflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  brewstep:  { name: "Brewflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "⚗️", target: "self",
              draw: 1, brewflow: true, brewflowDrawAt: 4, brewflowEnergyAt: 8,
              text: "Draw 1 card." },
  brewsweep: { name: "Brewflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "⚗️", target: "all",
              dmg: 5, dmgU: 7, brewflow: true, brewflowDmgPer: 2, brewflowSip: true,
              text: "Deal {d} damage to ALL enemies." },
  brewheart: { name: "Brewflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              brewflow: true, brewflowPower: 1,
              text: "Whenever you play a Brewflow talisman after brewing 1 or more Grand Elixirs this run, draw 1 card and gain 4 Block." },
  // ---- weldflow talismans:
  //      a seam welded is a
  //      weapon. Their second
  //      line grows with every
  //      pair of relics truly
  //      soldered together this
  //      run — 4 Weldflow steps
  //      per weld, up to 8.
  //      Relics merely carried
  //      or newly gained weld
  //      nothing, Cabinet reads
  //      the standing shelf and
  //      welding honestly
  //      shrinks it, Relicflow
  //      reads the gaining, and
  //      Weldflow reads the
  //      welding itself and
  //      never shrinks, so an
  //      unwelded shelf feeds
  //      nothing. Weldflow
  //      Sweep leans on the seam
  //      and welds nothing.
  weldblade: { name: "Weldflow Blade", cost: 1, type: "attack", rarity: "common", icon: "⚒️", target: "enemy",
              dmg: 6, dmgU: 9, weldflow: true, weldflowDmgPer: 1,
              text: "Deal {d} damage." },
  weldward:  { name: "Weldflow Ward", cost: 1, type: "skill", rarity: "common", icon: "⚒️", target: "self",
              blk: 6, blkU: 9, weldflow: true, weldflowBlkPer: 1,
              text: "Gain {b} Block." },
  weldvenom: { name: "Weldflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "⚒️", target: "enemy",
              poison: 3, poisonU: 5, weldflow: true, weldflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  weldstep:  { name: "Weldflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "⚒️", target: "self",
              draw: 1, weldflow: true, weldflowDrawAt: 4, weldflowEnergyAt: 8,
              text: "Draw 1 card." },
  weldsweep: { name: "Weldflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "⚒️", target: "all",
              dmg: 5, dmgU: 7, weldflow: true, weldflowDmgPer: 2, weldflowLean: true,
              text: "Deal {d} damage to ALL enemies." },
  weldheart: { name: "Weldflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              weldflow: true, weldflowPower: 1,
              text: "Whenever you play a Weldflow talisman after welding 1 or more relic pairs this run, draw 1 card and gain 4 Block." },
  // ---- inkflow talismans:
  //      your own hand is a
  //      weapon. Their second
  //      line grows with every
  //      talisman truly
  //      inscribed by you and
  //      folded into the deck
  //      this run — 4 Inkflow
  //      steps per inscription,
  //      up to 8. A talisman
  //      merely drafted,
  //      bought or carried in
  //      as an Ancestral Echo
  //      was never written by
  //      you and writes
  //      nothing; Craft reads
  //      the upgraded talismans
  //      standing in the deck,
  //      Inkflow reads the
  //      writing itself and
  //      never shrinks, even
  //      if the inscribed
  //      talisman is later
  //      purged, so a blank
  //      page feeds nothing.
  //      Inkflow Sweep reads
  //      the page back and
  //      inscribes nothing.
  inkblade: { name: "Inkflow Blade", cost: 1, type: "attack", rarity: "common", icon: "✍️", target: "enemy",
              dmg: 6, dmgU: 9, inkflow: true, inkflowDmgPer: 1,
              text: "Deal {d} damage." },
  inkward:  { name: "Inkflow Ward", cost: 1, type: "skill", rarity: "common", icon: "✍️", target: "self",
              blk: 6, blkU: 9, inkflow: true, inkflowBlkPer: 1,
              text: "Gain {b} Block." },
  inkvenom: { name: "Inkflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "✍️", target: "enemy",
              poison: 3, poisonU: 5, inkflow: true, inkflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  inkstep:  { name: "Inkflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "✍️", target: "self",
              draw: 1, inkflow: true, inkflowDrawAt: 4, inkflowEnergyAt: 8,
              text: "Draw 1 card." },
  inksweep: { name: "Inkflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "✍️", target: "all",
              dmg: 5, dmgU: 7, inkflow: true, inkflowDmgPer: 2, inkflowRead: true,
              text: "Deal {d} damage to ALL enemies." },
  inkheart: { name: "Inkflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              inkflow: true, inkflowPower: 1,
              text: "Whenever you play an Inkflow talisman after inscribing 1 or more talismans this run, draw 1 card and gain 4 Block." },
  // ---- fuseflow talismans:
  //      two burned, one born.
  //      Their second line
  //      grows with every pair
  //      truly burned together
  //      in the brazier this
  //      run — 4 Fuseflow steps
  //      per fusion, up to 8.
  //      Choosing the first or
  //      second talisman, or
  //      backing out, burns
  //      nothing; a rare merely
  //      drafted or bought was
  //      never fused by you.
  //      Lean reads the deck
  //      standing small,
  //      Fuseflow reads the
  //      burning itself and
  //      never shrinks, even if
  //      the fused talisman is
  //      later purged, so a
  //      cold brazier feeds
  //      nothing. Fuseflow
  //      Sweep stands in the
  //      ash and fuses nothing.
  fuseblade: { name: "Fuseflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🌀", target: "enemy",
              dmg: 6, dmgU: 9, fuseflow: true, fuseflowDmgPer: 1,
              text: "Deal {d} damage." },
  fuseward:  { name: "Fuseflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🌀", target: "self",
              blk: 6, blkU: 9, fuseflow: true, fuseflowBlkPer: 1,
              text: "Gain {b} Block." },
  fusevenom: { name: "Fuseflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🌀", target: "enemy",
              poison: 3, poisonU: 5, fuseflow: true, fuseflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  fusestep:  { name: "Fuseflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🌀", target: "self",
              draw: 1, fuseflow: true, fuseflowDrawAt: 4, fuseflowEnergyAt: 8,
              text: "Draw 1 card." },
  fusesweep: { name: "Fuseflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🌀", target: "all",
              dmg: 5, dmgU: 7, fuseflow: true, fuseflowDmgPer: 2, fuseflowAsh: true,
              text: "Deal {d} damage to ALL enemies." },
  fuseheart: { name: "Fuseflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              fuseflow: true, fuseflowPower: 1,
              text: "Whenever you play a Fuseflow talisman after fusing 1 or more pairs this run, draw 1 card and gain 4 Block." },
  // ---- enchflow talismans:
  //      a seal pressed is a
  //      weapon. Their second
  //      line grows with every
  //      talisman truly sealed
  //      by your own hand at a
  //      rest site this run —
  //      4 Enchflow steps per
  //      sealing, up to 8.
  //      Choosing which
  //      talisman to seal, or
  //      reading the three
  //      runes and walking
  //      away, seals nothing;
  //      a talisman that
  //      arrives pre-enchanted
  //      from a draft or the
  //      Shard Forge was never
  //      sealed by you. Craft
  //      reads the upgraded
  //      talismans standing in
  //      the deck; Enchflow
  //      reads the sealing
  //      itself and never
  //      shrinks, even if the
  //      sealed talisman is
  //      later purged, so an
  //      unpressed seal feeds
  //      nothing. Enchflow
  //      Sweep touches the
  //      seals and seals
  //      nothing.
  enchblade: { name: "Enchflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🔮", target: "enemy",
              dmg: 6, dmgU: 9, enchflow: true, enchflowDmgPer: 1,
              text: "Deal {d} damage." },
  enchward:  { name: "Enchflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🔮", target: "self",
              blk: 6, blkU: 9, enchflow: true, enchflowBlkPer: 1,
              text: "Gain {b} Block." },
  enchvenom: { name: "Enchflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🔮", target: "enemy",
              poison: 3, poisonU: 5, enchflow: true, enchflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  enchstep:  { name: "Enchflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🔮", target: "self",
              draw: 1, enchflow: true, enchflowDrawAt: 4, enchflowEnergyAt: 8,
              text: "Draw 1 card." },
  enchsweep: { name: "Enchflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🔮", target: "all",
              dmg: 5, dmgU: 7, enchflow: true, enchflowDmgPer: 2, enchflowTouch: true,
              text: "Deal {d} damage to ALL enemies." },
  enchheart: { name: "Enchflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              enchflow: true, enchflowPower: 1,
              text: "Whenever you play an Enchflow talisman after sealing 1 or more talismans this run, draw 1 card and gain 4 Block." },
  // ---- branchflow talismans:
  //      a fork chosen is a
  //      weapon. Their second
  //      line grows with every
  //      talisman truly forked
  //      at the smith's brazier
  //      this run — 4
  //      Branchflow steps per
  //      forking, up to 8.
  //      Reading the two
  //      futures and walking
  //      away forks nothing; a
  //      talisman that arrives
  //      already forked was
  //      never forked by you.
  //      Craft reads the
  //      upgraded talismans
  //      standing in the deck;
  //      Branchflow reads the
  //      forking itself and
  //      never shrinks, even if
  //      the forked talisman is
  //      later purged, so an
  //      unforked road feeds
  //      nothing. Branchflow
  //      Sweep walks both
  //      roads and forks
  //      nothing.
  forkblade: { name: "Branchflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🌿", target: "enemy",
              dmg: 6, dmgU: 9, branchflow: true, branchflowDmgPer: 1,
              text: "Deal {d} damage." },
  forkward:  { name: "Branchflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🌿", target: "self",
              blk: 6, blkU: 9, branchflow: true, branchflowBlkPer: 1,
              text: "Gain {b} Block." },
  forkvenom: { name: "Branchflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🌿", target: "enemy",
              poison: 3, poisonU: 5, branchflow: true, branchflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  forkstep:  { name: "Branchflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🌿", target: "self",
              draw: 1, branchflow: true, branchflowDrawAt: 4, branchflowEnergyAt: 8,
              text: "Draw 1 card." },
  forksweep: { name: "Branchflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🌿", target: "all",
              dmg: 5, dmgU: 7, branchflow: true, branchflowDmgPer: 2, branchflowWalk: true,
              text: "Deal {d} damage to ALL enemies." },
  forkheart: { name: "Branchflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              branchflow: true, branchflowPower: 1,
              text: "Whenever you play a Branchflow talisman after forking 1 or more talismans this run, draw 1 card and gain 4 Block." },
  // ---- forgeflow talismans:
  //      shards melted are a
  //      weapon. Their second
  //      line grows with every
  //      talisman truly forged
  //      from Soul Shards at
  //      the Shard Forge this
  //      run — 4 Forgeflow
  //      steps per forging, up
  //      to 8. Opening the
  //      forge and backing out
  //      keeps every shard and
  //      forges nothing; a
  //      talisman that arrives
  //      already forged was
  //      never forged by you.
  //      Shardborn reads the
  //      shards still carried;
  //      Forgeflow reads the
  //      forging itself and
  //      never shrinks, even if
  //      the forged talisman is
  //      later purged, so a
  //      cold forge feeds
  //      nothing. Forgeflow
  //      Sweep strikes the
  //      anvil and forges
  //      nothing.
  anvilblade: { name: "Forgeflow Blade", cost: 1, type: "attack", rarity: "common", icon: "💎", target: "enemy",
              dmg: 6, dmgU: 9, forgeflow: true, forgeflowDmgPer: 1,
              text: "Deal {d} damage." },
  anvilward:  { name: "Forgeflow Ward", cost: 1, type: "skill", rarity: "common", icon: "💎", target: "self",
              blk: 6, blkU: 9, forgeflow: true, forgeflowBlkPer: 1,
              text: "Gain {b} Block." },
  anvilvenom: { name: "Forgeflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "💎", target: "enemy",
              poison: 3, poisonU: 5, forgeflow: true, forgeflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  anvilstep:  { name: "Forgeflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "💎", target: "self",
              draw: 1, forgeflow: true, forgeflowDrawAt: 4, forgeflowEnergyAt: 8,
              text: "Draw 1 card." },
  anvilsweep: { name: "Forgeflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "💎", target: "all",
              dmg: 5, dmgU: 7, forgeflow: true, forgeflowDmgPer: 2, forgeflowStrike: true,
              text: "Deal {d} damage to ALL enemies." },
  anvilheart: { name: "Forgeflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              forgeflow: true, forgeflowPower: 1,
              text: "Whenever you play a Forgeflow talisman after forging 1 or more talismans this run, draw 1 card and gain 4 Block." },
  // ---- purgeflow talismans:
  //      dead weight cut is a
  //      weapon. Their second
  //      line grows with every
  //      talisman deliberately
  //      purged from the deck
  //      this run — at the Paper
  //      Shop, burned at the
  //      Blood Altar, or a curse
  //      fed to its flame — 4
  //      Purgeflow steps per
  //      purge, up to 8. Selling
  //      to the Peddler is a
  //      sale, not a purge;
  //      fusing burns two to
  //      birth one and belongs
  //      to Fuseflow; a card
  //      taken by chance was
  //      never cut by your hand.
  //      Lean reads the deck
  //      standing small;
  //      Purgeflow reads the
  //      cutting itself and
  //      never shrinks, even as
  //      the deck grows again,
  //      so an unpurged deck
  //      feeds nothing.
  //      Purgeflow Sweep washes
  //      clean and purges
  //      nothing.
  purgeblade: { name: "Purgeflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🫧", target: "enemy",
              dmg: 6, dmgU: 9, purgeflow: true, purgeflowDmgPer: 1,
              text: "Deal {d} damage." },
  purgeward:  { name: "Purgeflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🫧", target: "self",
              blk: 6, blkU: 9, purgeflow: true, purgeflowBlkPer: 1,
              text: "Gain {b} Block." },
  purgevenom: { name: "Purgeflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🫧", target: "enemy",
              poison: 3, poisonU: 5, purgeflow: true, purgeflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  purgestep:  { name: "Purgeflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🫧", target: "self",
              draw: 1, purgeflow: true, purgeflowDrawAt: 4, purgeflowEnergyAt: 8,
              text: "Draw 1 card." },
  purgesweep: { name: "Purgeflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🫧", target: "all",
              dmg: 5, dmgU: 7, purgeflow: true, purgeflowDmgPer: 2, purgeflowWash: true,
              text: "Deal {d} damage to ALL enemies." },
  purgeheart: { name: "Purgeflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              purgeflow: true, purgeflowPower: 1,
              text: "Whenever you play a Purgeflow talisman after purging 1 or more talismans this run, draw 1 card and gain 4 Block." },
  // ---- sellflow talismans:
  //      a talisman sold is a
  //      weapon. Their second
  //      line grows with every
  //      talisman truly sold to
  //      the Wandering Peddler
  //      this run — 4 Sellflow
  //      steps per sale, up to
  //      8. Purging is a cut,
  //      not a sale, and belongs
  //      to Purgeflow; buying
  //      from his blanket spends
  //      gold the other way;
  //      opening the sell picker
  //      and walking away sells
  //      nothing. Purse reads
  //      the gold standing in
  //      hand; Sellflow reads
  //      the selling itself and
  //      never shrinks, even
  //      after the coins are
  //      spent again, so an
  //      unsold blanket feeds
  //      nothing. Sellflow Sweep
  //      counts the coins and
  //      sells nothing.
  sellblade: { name: "Sellflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🧳", target: "enemy",
              dmg: 6, dmgU: 9, sellflow: true, sellflowDmgPer: 1,
              text: "Deal {d} damage." },
  sellward:  { name: "Sellflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🧳", target: "self",
              blk: 6, blkU: 9, sellflow: true, sellflowBlkPer: 1,
              text: "Gain {b} Block." },
  sellvenom: { name: "Sellflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🧳", target: "enemy",
              poison: 3, poisonU: 5, sellflow: true, sellflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  sellstep:  { name: "Sellflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🧳", target: "self",
              draw: 1, sellflow: true, sellflowDrawAt: 4, sellflowEnergyAt: 8,
              text: "Draw 1 card." },
  sellsweep: { name: "Sellflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🧳", target: "all",
              dmg: 5, dmgU: 7, sellflow: true, sellflowDmgPer: 2, sellflowCount: true,
              text: "Deal {d} damage to ALL enemies." },
  sellheart: { name: "Sellflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              sellflow: true, sellflowPower: 1,
              text: "Whenever you play a Sellflow talisman after selling 1 or more talismans this run, draw 1 card and gain 4 Block." },
  // ---- restflow talismans:
  //      a rest taken is a
  //      weapon. Their second
  //      line grows with every
  //      rest truly taken at a
  //      rest site this run —
  //      4 Restflow steps per
  //      rest, up to 8. Smithing,
  //      fusing, enchanting,
  //      forging, inscribing and
  //      welding spend the same
  //      brazier on work, not
  //      rest; a potion, an
  //      event or a combat heal
  //      mends without resting;
  //      and the Keeper's Heart
  //      forbids the rest
  //      outright. Mending reads
  //      HP closed in combat,
  //      Last Stand reads the
  //      HP still missing;
  //      Restflow reads the
  //      resting itself and
  //      never shrinks, even
  //      after the next wound
  //      opens, so an unrested
  //      climb feeds nothing.
  //      Restflow Sweep banks
  //      the quiet and rests
  //      nothing.
  restblade: { name: "Restflow Blade", cost: 1, type: "attack", rarity: "common", icon: "😴", target: "enemy",
              dmg: 6, dmgU: 9, restflow: true, restflowDmgPer: 1,
              text: "Deal {d} damage." },
  restward:  { name: "Restflow Ward", cost: 1, type: "skill", rarity: "common", icon: "😴", target: "self",
              blk: 6, blkU: 9, restflow: true, restflowBlkPer: 1,
              text: "Gain {b} Block." },
  restvenom: { name: "Restflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "😴", target: "enemy",
              poison: 3, poisonU: 5, restflow: true, restflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  reststep:  { name: "Restflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "😴", target: "self",
              draw: 1, restflow: true, restflowDrawAt: 4, restflowEnergyAt: 8,
              text: "Draw 1 card." },
  restsweep: { name: "Restflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "😴", target: "all",
              dmg: 5, dmgU: 7, restflow: true, restflowDmgPer: 2, restflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  restheart: { name: "Restflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              restflow: true, restflowPower: 1,
              text: "Whenever you play a Restflow talisman after resting 1 or more times this run, draw 1 card and gain 4 Block." },
  // ---- haggleflow talismans:
  //      a discount won is a
  //      weapon. Their second
  //      line grows with every
  //      haggle truly won at a
  //      Paper Shop this run —
  //      4 Haggleflow steps per
  //      smile with too many
  //      teeth, up to 8. A
  //      haggle that gives
  //      offence, a second plea
  //      the keeper will not
  //      hear, buying, renting,
  //      restocking and credit
  //      all spend gold the
  //      other way and win no
  //      discount. Purse reads
  //      the gold still held,
  //      Sellflow reads the
  //      talisman sold;
  //      Haggleflow reads the
  //      winning itself and
  //      never shrinks, even
  //      after the savings are
  //      spent, so an
  //      unhaggled shelf feeds
  //      nothing. Haggleflow
  //      Sweep pockets the
  //      difference and
  //      haggles nothing.
  haggleblade: { name: "Haggleflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🗣️", target: "enemy",
              dmg: 6, dmgU: 9, haggleflow: true, haggleflowDmgPer: 1,
              text: "Deal {d} damage." },
  haggleward:  { name: "Haggleflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🗣️", target: "self",
              blk: 6, blkU: 9, haggleflow: true, haggleflowBlkPer: 1,
              text: "Gain {b} Block." },
  hagglevenom: { name: "Haggleflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🗣️", target: "enemy",
              poison: 3, poisonU: 5, haggleflow: true, haggleflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  hagglestep:  { name: "Haggleflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🗣️", target: "self",
              draw: 1, haggleflow: true, haggleflowDrawAt: 4, haggleflowEnergyAt: 8,
              text: "Draw 1 card." },
  hagglesweep: { name: "Haggleflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🗣️", target: "all",
              dmg: 5, dmgU: 7, haggleflow: true, haggleflowDmgPer: 2, haggleflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  haggleheart: { name: "Haggleflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              haggleflow: true, haggleflowPower: 1,
              text: "Whenever you play a Haggleflow talisman after winning 1 or more haggles this run, draw 1 card and gain 4 Block." },
  // ---- leaseflow talismans:
  //      a lease signed is a
  //      weapon. Their second
  //      line grows with every
  //      talisman truly rented
  //      from a Paper Shop this
  //      run — 4 Leaseflow steps
  //      per key handed over, up
  //      to 8. Buying outright,
  //      buying a lease out,
  //      handing one back and a
  //      shelf merely browsed
  //      sign nothing. Purse
  //      reads the gold still
  //      held, Haggleflow reads
  //      the discount won;
  //      Leaseflow reads the
  //      renting itself and
  //      never shrinks, even
  //      after the paper goes
  //      back, so an unleased
  //      shelf feeds nothing.
  //      Leaseflow Sweep counts
  //      the keys and rents
  //      nothing.
  leaseblade: { name: "Leaseflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🔑", target: "enemy",
              dmg: 6, dmgU: 9, leaseflow: true, leaseflowDmgPer: 1,
              text: "Deal {d} damage." },
  leaseward:  { name: "Leaseflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🔑", target: "self",
              blk: 6, blkU: 9, leaseflow: true, leaseflowBlkPer: 1,
              text: "Gain {b} Block." },
  leasevenom: { name: "Leaseflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🔑", target: "enemy",
              poison: 3, poisonU: 5, leaseflow: true, leaseflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  leasestep:  { name: "Leaseflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🔑", target: "self",
              draw: 1, leaseflow: true, leaseflowDrawAt: 4, leaseflowEnergyAt: 8,
              text: "Draw 1 card." },
  leasesweep: { name: "Leaseflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🔑", target: "all",
              dmg: 5, dmgU: 7, leaseflow: true, leaseflowDmgPer: 2, leaseflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  leaseheart: { name: "Leaseflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              leaseflow: true, leaseflowPower: 1,
              text: "Whenever you play a Leaseflow talisman after renting 1 or more talismans this run, draw 1 card and gain 4 Block." },
  // ---- buyflow talismans:
  //      paper bought outright
  //      is a weapon. Their
  //      second line grows with
  //      every talisman truly
  //      bought off a Paper
  //      Shop shelf this run —
  //      4 Buyflow steps per
  //      receipt, up to 8.
  //      Renting, buying a
  //      lease out, the
  //      peddler's blanket,
  //      relics, potions and
  //      drafted rewards sign
  //      no receipt. Purse
  //      reads the gold still
  //      held, Leaseflow reads
  //      the renting; Buyflow
  //      reads the buying
  //      itself and never
  //      shrinks, even after
  //      the paper is purged,
  //      so an unbought shelf
  //      feeds nothing.
  //      Buyflow Sweep counts
  //      the receipts and
  //      buys nothing.
  buyblade: { name: "Buyflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🧾", target: "enemy",
              dmg: 6, dmgU: 9, buyflow: true, buyflowDmgPer: 1,
              text: "Deal {d} damage." },
  buyward:  { name: "Buyflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🧾", target: "self",
              blk: 6, blkU: 9, buyflow: true, buyflowBlkPer: 1,
              text: "Gain {b} Block." },
  buyvenom: { name: "Buyflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🧾", target: "enemy",
              poison: 3, poisonU: 5, buyflow: true, buyflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  buystep:  { name: "Buyflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🧾", target: "self",
              draw: 1, buyflow: true, buyflowDrawAt: 4, buyflowEnergyAt: 8,
              text: "Draw 1 card." },
  buysweep: { name: "Buyflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🧾", target: "all",
              dmg: 5, dmgU: 7, buyflow: true, buyflowDmgPer: 2, buyflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  buyheart: { name: "Buyflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              buyflow: true, buyflowPower: 1,
              text: "Whenever you play a Buyflow talisman after buying 1 or more talismans outright this run, draw 1 card and gain 4 Block." },
  // ---- draftflow talismans:
  //      a talisman drafted
  //      is a weapon. Their
  //      second line grows with
  //      every talisman truly
  //      drafted into the deck
  //      from a victory reward
  //      this run — 2 Draftflow
  //      steps per pick, up
  //      to 8. Skipping the
  //      reward, casing a card
  //      in the sideboard,
  //      buying, renting and
  //      relic drafts pick
  //      nothing. Lean reads
  //      the small deck still
  //      standing, Buyflow the
  //      buying; Draftflow
  //      reads the drafting
  //      itself and never
  //      shrinks, even after
  //      the paper is purged,
  //      so an undrafted reward
  //      feeds nothing.
  //      Draftflow Sweep fans
  //      the picks and drafts
  //      nothing.
  draftblade: { name: "Draftflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🎴", target: "enemy",
              dmg: 6, dmgU: 9, draftflow: true, draftflowDmgPer: 1,
              text: "Deal {d} damage." },
  draftward:  { name: "Draftflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🎴", target: "self",
              blk: 6, blkU: 9, draftflow: true, draftflowBlkPer: 1,
              text: "Gain {b} Block." },
  draftvenom: { name: "Draftflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🎴", target: "enemy",
              poison: 3, poisonU: 5, draftflow: true, draftflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  draftstep:  { name: "Draftflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🎴", target: "self",
              draw: 1, draftflow: true, draftflowDrawAt: 4, draftflowEnergyAt: 8,
              text: "Draw 1 card." },
  draftsweep: { name: "Draftflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🎴", target: "all",
              dmg: 5, dmgU: 7, draftflow: true, draftflowDmgPer: 2, draftflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  draftheart: { name: "Draftflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              draftflow: true, draftflowPower: 1,
              text: "Whenever you play a Draftflow talisman after drafting 2 or more talismans this run, draw 1 card and gain 4 Block." },
  // ---- skipflow talismans:
  //      a reward refused
  //      is a weapon. Their
  //      second line grows with
  //      every victory-reward
  //      draft truly skipped
  //      this run — 2 Skipflow
  //      steps per refusal, up
  //      to 8. Drafting a card,
  //      casing one in the
  //      sideboard, skipping a
  //      relic for gold and
  //      walking away from
  //      other choices refuse
  //      nothing here. Lean
  //      reads the small deck
  //      still standing and
  //      Draftflow the picks
  //      taken; Skipflow reads
  //      the refusal itself and
  //      never shrinks, even
  //      after later drafts
  //      fill the deck, so an
  //      unskipped reward feeds
  //      nothing. Skipflow
  //      Sweep walks past the
  //      refused paper and
  //      skips nothing.
  skipblade: { name: "Skipflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🚶", target: "enemy",
              dmg: 6, dmgU: 9, skipflow: true, skipflowDmgPer: 1,
              text: "Deal {d} damage." },
  skipward:  { name: "Skipflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🚶", target: "self",
              blk: 6, blkU: 9, skipflow: true, skipflowBlkPer: 1,
              text: "Gain {b} Block." },
  skipvenom: { name: "Skipflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🚶", target: "enemy",
              poison: 3, poisonU: 5, skipflow: true, skipflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  skipstep:  { name: "Skipflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🚶", target: "self",
              draw: 1, skipflow: true, skipflowDrawAt: 4, skipflowEnergyAt: 8,
              text: "Draw 1 card." },
  skipsweep: { name: "Skipflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🚶", target: "all",
              dmg: 5, dmgU: 7, skipflow: true, skipflowDmgPer: 2, skipflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  skipheart: { name: "Skipflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              skipflow: true, skipflowPower: 1,
              text: "Whenever you play a Skipflow talisman after skipping 2 or more victory-reward drafts this run, draw 1 card and gain 4 Block." },
  // ---- caseflow talismans:
  //      an answer set aside
  //      is a weapon. Their
  //      second line grows with
  //      every talisman truly
  //      cased in the sideboard
  //      this run — 3 Caseflow
  //      steps per casing, up
  //      to 8. Drafting a card,
  //      skipping the reward,
  //      swapping the case on
  //      the map and a case
  //      already full case
  //      nothing here. Cased
  //      reads the talismans
  //      still riding in the
  //      case and shrinks when
  //      one swaps back;
  //      Caseflow reads the
  //      casing itself and
  //      never shrinks, even
  //      after the case stands
  //      empty, so an unopened
  //      case feeds nothing.
  //      Caseflow Sweep closes
  //      the lid and cases
  //      nothing.
  caseblade: { name: "Caseflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🧳", target: "enemy",
              dmg: 6, dmgU: 9, caseflow: true, caseflowDmgPer: 1,
              text: "Deal {d} damage." },
  caseward:  { name: "Caseflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🧳", target: "self",
              blk: 6, blkU: 9, caseflow: true, caseflowBlkPer: 1,
              text: "Gain {b} Block." },
  casevenom: { name: "Caseflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🧳", target: "enemy",
              poison: 3, poisonU: 5, caseflow: true, caseflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  casestep:  { name: "Caseflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🧳", target: "self",
              draw: 1, caseflow: true, caseflowDrawAt: 4, caseflowEnergyAt: 8,
              text: "Draw 1 card." },
  casesweep: { name: "Caseflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🧳", target: "all",
              dmg: 5, dmgU: 7, caseflow: true, caseflowDmgPer: 2, caseflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  caseheart: { name: "Caseflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              caseflow: true, caseflowPower: 1,
              text: "Whenever you play a Caseflow talisman after casing 2 or more talismans this run, draw 1 card and gain 4 Block." },
  // ---- swapflow talismans:
  //      the answer traded in
  //      is a weapon. Their
  //      second line grows with
  //      every sideboard swap
  //      truly made on the map
  //      this run — 3 Swapflow
  //      steps per swap, up
  //      to 8. Casing a card,
  //      drafting, skipping and
  //      a swap refused (same
  //      floor twice, a rented
  //      deck card, combat,
  //      trials) swap nothing
  //      here. Cased reads the
  //      talismans still riding
  //      in the case; Caseflow
  //      reads the casing;
  //      Swapflow reads the
  //      trading itself and
  //      never shrinks, even
  //      after the case stands
  //      empty, so an unswapped
  //      case feeds nothing.
  //      Swapflow Sweep trades
  //      places and swaps
  //      nothing.
  swapblade: { name: "Swapflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🔁", target: "enemy",
              dmg: 6, dmgU: 9, swapflow: true, swapflowDmgPer: 1,
              text: "Deal {d} damage." },
  swapward:  { name: "Swapflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🔁", target: "self",
              blk: 6, blkU: 9, swapflow: true, swapflowBlkPer: 1,
              text: "Gain {b} Block." },
  swapvenom: { name: "Swapflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🔁", target: "enemy",
              poison: 3, poisonU: 5, swapflow: true, swapflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  swapstep:  { name: "Swapflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🔁", target: "self",
              draw: 1, swapflow: true, swapflowDrawAt: 4, swapflowEnergyAt: 8,
              text: "Draw 1 card." },
  swapsweep: { name: "Swapflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🔁", target: "all",
              dmg: 5, dmgU: 7, swapflow: true, swapflowDmgPer: 2, swapflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  swapheart: { name: "Swapflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              swapflow: true, swapflowPower: 1,
              text: "Whenever you play a Swapflow talisman after swapping the sideboard 2 or more times this run, draw 1 card and gain 4 Block." },
  // ---- refuseflow talismans:
  //      the relic refused is
  //      a weapon. Their second
  //      line grows with every
  //      relic draft truly
  //      skipped for its 40
  //      gold this run — 4
  //      Refuseflow steps per
  //      refusal, up to 8.
  //      Claiming a relic,
  //      skipping a card draft
  //      and refusing the boss
  //      hoard refuse nothing
  //      here. Cabinet reads
  //      the relics standing
  //      on the shelf;
  //      Relicflow reads the
  //      taking; Refuseflow
  //      reads the refusing
  //      itself and never
  //      shrinks, even after
  //      the gold is spent, so
  //      an unrefused draft
  //      feeds nothing.
  //      Refuseflow Sweep
  //      weighs the refusal
  //      and refuses nothing.
  refblade: { name: "Refuseflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🙅", target: "enemy",
              dmg: 6, dmgU: 9, refuseflow: true, refuseflowDmgPer: 1,
              text: "Deal {d} damage." },
  refward:  { name: "Refuseflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🙅", target: "self",
              blk: 6, blkU: 9, refuseflow: true, refuseflowBlkPer: 1,
              text: "Gain {b} Block." },
  refvenom: { name: "Refuseflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🙅", target: "enemy",
              poison: 3, poisonU: 5, refuseflow: true, refuseflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  refstep:  { name: "Refuseflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🙅", target: "self",
              draw: 1, refuseflow: true, refuseflowDrawAt: 4, refuseflowEnergyAt: 8,
              text: "Draw 1 card." },
  refsweep: { name: "Refuseflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🙅", target: "all",
              dmg: 5, dmgU: 7, refuseflow: true, refuseflowDmgPer: 2, refuseflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  refheart: { name: "Refuseflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              refuseflow: true, refuseflowPower: 1,
              text: "Whenever you play a Refuseflow talisman after refusing 1 or more relic drafts this run, draw 1 card and gain 4 Block." },
  // ---- chestflow talismans:
  //      the box opened is a
  //      weapon. Their second
  //      line grows with every
  //      treasure box truly
  //      opened this run — 4
  //      Chestflow steps per
  //      box, up to 8, quiet
  //      or breathing alike.
  //      Leaving a box sealed,
  //      claiming the relic
  //      inside and skipping
  //      that draft open
  //      nothing here.
  //      Relicflow reads the
  //      taking; Refuseflow
  //      reads the refusing;
  //      Chestflow reads the
  //      opening itself and
  //      never shrinks, even
  //      after the hoard is
  //      spent, so a sealed
  //      box feeds nothing.
  //      Chestflow Sweep
  //      rattles the empty box
  //      and opens nothing.
  chestblade: { name: "Chestflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🎁", target: "enemy",
              dmg: 6, dmgU: 9, chestflow: true, chestflowDmgPer: 1,
              text: "Deal {d} damage." },
  chestward:  { name: "Chestflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🎁", target: "self",
              blk: 6, blkU: 9, chestflow: true, chestflowBlkPer: 1,
              text: "Gain {b} Block." },
  chestvenom: { name: "Chestflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🎁", target: "enemy",
              poison: 3, poisonU: 5, chestflow: true, chestflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  cheststep:  { name: "Chestflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🎁", target: "self",
              draw: 1, chestflow: true, chestflowDrawAt: 4, chestflowEnergyAt: 8,
              text: "Draw 1 card." },
  chestsweep: { name: "Chestflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🎁", target: "all",
              dmg: 5, dmgU: 7, chestflow: true, chestflowDmgPer: 2, chestflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  chestheart: { name: "Chestflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              chestflow: true, chestflowPower: 1,
              text: "Whenever you play a Chestflow talisman after opening 1 or more treasure boxes this run, draw 1 card and gain 4 Block." },
  // ---- pactflow talismans:
  //      the contract signed is
  //      a weapon. Their second
  //      line grows with every
  //      Soul Pact truly signed
  //      this run — 4 Pactflow
  //      steps per pact, up to
  //      8, and two pacts are
  //      all the tower allows.
  //      Refusing the contract,
  //      signing a Tower Decree
  //      and a pact merely
  //      standing on the climb
  //      sign nothing here.
  //      Decree reads the laws
  //      standing; Pactflow
  //      reads the signing
  //      itself and never
  //      shrinks, so an
  //      unsigned soul feeds
  //      nothing. Pactflow
  //      Sweep reads the fine
  //      print and signs
  //      nothing.
  pactblade: { name: "Pactflow Blade", cost: 1, type: "attack", rarity: "common", icon: "📜", target: "enemy",
              dmg: 6, dmgU: 9, pactflow: true, pactflowDmgPer: 1,
              text: "Deal {d} damage." },
  pactward:  { name: "Pactflow Ward", cost: 1, type: "skill", rarity: "common", icon: "📜", target: "self",
              blk: 6, blkU: 9, pactflow: true, pactflowBlkPer: 1,
              text: "Gain {b} Block." },
  pactvenom: { name: "Pactflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "📜", target: "enemy",
              poison: 3, poisonU: 5, pactflow: true, pactflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  pactstep:  { name: "Pactflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "📜", target: "self",
              draw: 1, pactflow: true, pactflowDrawAt: 4, pactflowEnergyAt: 8,
              text: "Draw 1 card." },
  pactsweep: { name: "Pactflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "📜", target: "all",
              dmg: 5, dmgU: 7, pactflow: true, pactflowDmgPer: 2, pactflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  pactheart: { name: "Pactflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              pactflow: true, pactflowPower: 1,
              text: "Whenever you play a Pactflow talisman after signing 1 or more Soul Pacts this run, draw 1 card and gain 4 Block." },
  // ---- edictflow talismans:
  //      the law proclaimed is
  //      a weapon. Their second
  //      line grows with every
  //      Tower Decree truly
  //      proclaimed this run —
  //      4 Edictflow steps per
  //      decree, up to 8, and
  //      the tower posts only
  //      two boards a climb.
  //      Signing a Soul Pact,
  //      refusing the contract
  //      and a decree merely
  //      standing on the climb
  //      proclaim nothing here.
  //      Decree reads the laws
  //      standing; Edictflow
  //      reads the proclaiming
  //      itself and never
  //      shrinks, so an
  //      unposted stair feeds
  //      nothing. Edictflow
  //      Sweep proclaims the
  //      law aloud and posts
  //      no board.
  edictblade: { name: "Edictflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🏛️", target: "enemy",
              dmg: 6, dmgU: 9, edictflow: true, edictflowDmgPer: 1,
              text: "Deal {d} damage." },
  edictward:  { name: "Edictflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🏛️", target: "self",
              blk: 6, blkU: 9, edictflow: true, edictflowBlkPer: 1,
              text: "Gain {b} Block." },
  edictvenom: { name: "Edictflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🏛️", target: "enemy",
              poison: 3, poisonU: 5, edictflow: true, edictflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  edictstep:  { name: "Edictflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🏛️", target: "self",
              draw: 1, edictflow: true, edictflowDrawAt: 4, edictflowEnergyAt: 8,
              text: "Draw 1 card." },
  edictsweep: { name: "Edictflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🏛️", target: "all",
              dmg: 5, dmgU: 7, edictflow: true, edictflowDmgPer: 2, edictflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  edictheart: { name: "Edictflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              edictflow: true, edictflowPower: 1,
              text: "Whenever you play an Edictflow talisman after proclaiming 1 or more Tower Decrees this run, draw 1 card and gain 4 Block." },
  // ---- storyflow talismans:
  //      the tale told is a
  //      weapon. Their second
  //      line grows with every
  //      story-arc chapter choice
  //      truly made this run —
  //      2 Storyflow steps per
  //      choice, up to 8, and
  //      three tales keep nine
  //      chapters between them.
  //      One-off event choices,
  //      signing a pact and a
  //      tale merely standing
  //      part-told tell nothing
  //      here. Storyflow reads
  //      the choosing itself and
  //      never shrinks, so an
  //      untold tale feeds
  //      nothing. Storyflow
  //      Sweep tells the tale
  //      aloud and advances no
  //      chapter.
  storyblade: { name: "Storyflow Blade", cost: 1, type: "attack", rarity: "common", icon: "📖", target: "enemy",
              dmg: 6, dmgU: 9, storyflow: true, storyflowDmgPer: 1,
              text: "Deal {d} damage." },
  storyward:  { name: "Storyflow Ward", cost: 1, type: "skill", rarity: "common", icon: "📖", target: "self",
              blk: 6, blkU: 9, storyflow: true, storyflowBlkPer: 1,
              text: "Gain {b} Block." },
  storyvenom: { name: "Storyflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "📖", target: "enemy",
              poison: 3, poisonU: 5, storyflow: true, storyflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  storystep:  { name: "Storyflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "📖", target: "self",
              draw: 1, storyflow: true, storyflowDrawAt: 4, storyflowEnergyAt: 8,
              text: "Draw 1 card." },
  storysweep: { name: "Storyflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "📖", target: "all",
              dmg: 5, dmgU: 7, storyflow: true, storyflowDmgPer: 2, storyflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  storyheart: { name: "Storyflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              storyflow: true, storyflowPower: 1,
              text: "Whenever you play a Storyflow talisman after making 2 or more story choices this run, draw 1 card and gain 4 Block." },
  // ---- eventflow talismans:
  //      the strange bargain
  //      struck is a weapon.
  //      Their second line
  //      grows with every
  //      one-off event choice
  //      truly made this run —
  //      2 Eventflow steps per
  //      choice, up to 8.
  //      Story-arc chapters,
  //      signing a pact, bidding
  //      at auction and an event
  //      merely standing
  //      unanswered bargain
  //      nothing here.
  //      Eventflow reads the
  //      answering itself and
  //      never shrinks, so an
  //      unanswered room feeds
  //      nothing. Eventflow
  //      Sweep walks the road
  //      not taken and answers
  //      no event.
  eventblade: { name: "Eventflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🧭", target: "enemy",
              dmg: 6, dmgU: 9, eventflow: true, eventflowDmgPer: 1,
              text: "Deal {d} damage." },
  eventward:  { name: "Eventflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🧭", target: "self",
              blk: 6, blkU: 9, eventflow: true, eventflowBlkPer: 1,
              text: "Gain {b} Block." },
  eventvenom: { name: "Eventflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🧭", target: "enemy",
              poison: 3, poisonU: 5, eventflow: true, eventflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  eventstep:  { name: "Eventflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🧭", target: "self",
              draw: 1, eventflow: true, eventflowDrawAt: 4, eventflowEnergyAt: 8,
              text: "Draw 1 card." },
  eventsweep: { name: "Eventflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🧭", target: "all",
              dmg: 5, dmgU: 7, eventflow: true, eventflowDmgPer: 2, eventflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  eventheart: { name: "Eventflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              eventflow: true, eventflowPower: 1,
              text: "Whenever you play an Eventflow talisman after answering 2 or more one-off events this run, draw 1 card and gain 4 Block." },
  // ---- auctionflow talismans:
  //      the paddle raised is
  //      a weapon. Their second
  //      line grows with every
  //      bid truly raised at
  //      the Ghost Auction this
  //      run — 2 Auctionflow
  //      steps per bid, up to
  //      8, bluffs included.
  //      The rival's answers,
  //      folding, winning the
  //      lot and gold merely
  //      held bid nothing here.
  //      Auctionflow reads the
  //      bidding itself and
  //      never shrinks, so a
  //      silent paddle feeds
  //      nothing. Auctionflow
  //      Sweep hears the gavel
  //      and drops no hammer.
  auctionblade: { name: "Auctionflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🔨", target: "enemy",
              dmg: 6, dmgU: 9, auctionflow: true, auctionflowDmgPer: 1,
              text: "Deal {d} damage." },
  auctionward:  { name: "Auctionflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🔨", target: "self",
              blk: 6, blkU: 9, auctionflow: true, auctionflowBlkPer: 1,
              text: "Gain {b} Block." },
  auctionvenom: { name: "Auctionflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🔨", target: "enemy",
              poison: 3, poisonU: 5, auctionflow: true, auctionflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  auctionstep:  { name: "Auctionflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🔨", target: "self",
              draw: 1, auctionflow: true, auctionflowDrawAt: 4, auctionflowEnergyAt: 8,
              text: "Draw 1 card." },
  auctionsweep: { name: "Auctionflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🔨", target: "all",
              dmg: 5, dmgU: 7, auctionflow: true, auctionflowDmgPer: 2, auctionflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  auctionheart: { name: "Auctionflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              auctionflow: true, auctionflowPower: 1,
              text: "Whenever you play an Auctionflow talisman after raising 2 or more bids at the Ghost Auction this run, draw 1 card and gain 4 Block." },
  // ---- creditflow talismans:
  //      the name signed in
  //      the ledger is a weapon.
  //      Their second line grows
  //      with every gold of debt
  //      truly written when
  //      Paper Credit covers a
  //      shortfall this run —
  //      1 Creditflow step per
  //      25 debt written, up
  //      to 8. Cash sales,
  //      arming credit without
  //      borrowing, repaying
  //      and interest write
  //      nothing here.
  //      Debtbound reads the
  //      debt still standing
  //      and shrinks as it is
  //      repaid; Creditflow
  //      reads the borrowing
  //      itself and never
  //      shrinks, so an
  //      unsigned ledger feeds
  //      nothing. Creditflow
  //      Sweep reads the ledger
  //      and borrows nothing.
  creditblade: { name: "Creditflow Blade", cost: 1, type: "attack", rarity: "common", icon: "📜", target: "enemy",
              dmg: 6, dmgU: 9, creditflow: true, creditflowDmgPer: 1,
              text: "Deal {d} damage." },
  creditward:  { name: "Creditflow Ward", cost: 1, type: "skill", rarity: "common", icon: "📜", target: "self",
              blk: 6, blkU: 9, creditflow: true, creditflowBlkPer: 1,
              text: "Gain {b} Block." },
  creditvenom: { name: "Creditflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "📜", target: "enemy",
              poison: 3, poisonU: 5, creditflow: true, creditflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  creditstep:  { name: "Creditflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "📜", target: "self",
              draw: 1, creditflow: true, creditflowDrawAt: 4, creditflowEnergyAt: 8,
              text: "Draw 1 card." },
  creditsweep: { name: "Creditflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "📜", target: "all",
              dmg: 5, dmgU: 7, creditflow: true, creditflowDmgPer: 2, creditflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  creditheart: { name: "Creditflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              creditflow: true, creditflowPower: 1,
              text: "Whenever you play a Creditflow talisman after writing 50 or more debt on Paper Credit this run, draw 1 card and gain 4 Block." },
  // ---- restockflow talismans:
  //      the shelf turned over
  //      is a weapon. Their
  //      second line grows with
  //      every Paper Shop shelf
  //      truly restocked this
  //      run — 3 Restockflow
  //      steps per restock, up
  //      to 8. Browsing, buying,
  //      renting, haggling and
  //      a restock refused for
  //      want of gold turn
  //      nothing here. Purse
  //      reads the gold still
  //      held and shrinks as it
  //      is spent; Restockflow
  //      reads the turning
  //      itself and never
  //      shrinks, so an
  //      unturned shelf feeds
  //      nothing. Restockflow
  //      Sweep shuffles the
  //      shelf and restocks
  //      nothing.
  stockblade: { name: "Restockflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🔄", target: "enemy",
              dmg: 6, dmgU: 9, restockflow: true, restockflowDmgPer: 1,
              text: "Deal {d} damage." },
  stockward:  { name: "Restockflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🔄", target: "self",
              blk: 6, blkU: 9, restockflow: true, restockflowBlkPer: 1,
              text: "Gain {b} Block." },
  stockvenom: { name: "Restockflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🔄", target: "enemy",
              poison: 3, poisonU: 5, restockflow: true, restockflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  stockstep:  { name: "Restockflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🔄", target: "self",
              draw: 1, restockflow: true, restockflowDrawAt: 4, restockflowEnergyAt: 8,
              text: "Draw 1 card." },
  stocksweep: { name: "Restockflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🔄", target: "all",
              dmg: 5, dmgU: 7, restockflow: true, restockflowDmgPer: 2, restockflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  stockheart: { name: "Restockflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              restockflow: true, restockflowPower: 1,
              text: "Whenever you play a Restockflow talisman after restocking a Paper Shop shelf 2 or more times this run, draw 1 card and gain 4 Block." },
  // ---- bountyflow talismans:
  //      the condition met is
  //      a weapon. Their second
  //      line grows with every
  //      Bounty Board condition
  //      truly claimed at
  //      victory this run — 2
  //      Bountyflow steps per
  //      claim, up to 8. A
  //      bounty merely posted,
  //      a condition that
  //      slipped away, the
  //      wanted poster and the
  //      nemesis bounty claim
  //      nothing here. Purse
  //      reads the gold still
  //      held and shrinks as it
  //      is spent; Bountyflow
  //      reads the claiming
  //      itself and never
  //      shrinks, so an
  //      unclaimed board feeds
  //      nothing. Bountyflow
  //      Sweep tears the poster
  //      down and claims
  //      nothing.
  claimblade: { name: "Bountyflow Blade", cost: 1, type: "attack", rarity: "common", icon: "📜", target: "enemy",
              dmg: 6, dmgU: 9, bountyflow: true, bountyflowDmgPer: 1,
              text: "Deal {d} damage." },
  claimward:  { name: "Bountyflow Ward", cost: 1, type: "skill", rarity: "common", icon: "📜", target: "self",
              blk: 6, blkU: 9, bountyflow: true, bountyflowBlkPer: 1,
              text: "Gain {b} Block." },
  claimvenom: { name: "Bountyflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "📜", target: "enemy",
              poison: 3, poisonU: 5, bountyflow: true, bountyflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  claimstep:  { name: "Bountyflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "📜", target: "self",
              draw: 1, bountyflow: true, bountyflowDrawAt: 4, bountyflowEnergyAt: 8,
              text: "Draw 1 card." },
  claimsweep: { name: "Bountyflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "📜", target: "all",
              dmg: 5, dmgU: 7, bountyflow: true, bountyflowDmgPer: 2, bountyflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  claimheart: { name: "Bountyflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              bountyflow: true, bountyflowPower: 1,
              text: "Whenever you play a Bountyflow talisman after claiming 2 or more Bounty Board conditions this run, draw 1 card and gain 4 Block." },
  // ---- markflow talismans:
  //      the room rewritten is
  //      a weapon. Their second
  //      line grows with every
  //      future room truly
  //      rewritten by the
  //      Lantern Mark this run —
  //      8 Markflow steps per
  //      rewrite, up to 8, one
  //      Mark an act. Arming
  //      the Mark, keeping it,
  //      a rewrite refused and
  //      a room merely standing
  //      ahead rewrite nothing
  //      here. Roadflow reads
  //      the rooms walked;
  //      Markflow reads the
  //      rewriting itself and
  //      never shrinks, so an
  //      unspent Mark feeds
  //      nothing. Markflow
  //      Sweep reads the new
  //      road and rewrites
  //      nothing.
  markblade: { name: "Markflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🏮", target: "enemy",
              dmg: 6, dmgU: 9, markflow: true, markflowDmgPer: 1,
              text: "Deal {d} damage." },
  markward:  { name: "Markflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🏮", target: "self",
              blk: 6, blkU: 9, markflow: true, markflowBlkPer: 1,
              text: "Gain {b} Block." },
  markvenom: { name: "Markflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🏮", target: "enemy",
              poison: 3, poisonU: 5, markflow: true, markflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  markstep:  { name: "Markflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🏮", target: "self",
              draw: 1, markflow: true, markflowDrawAt: 4, markflowEnergyAt: 8,
              text: "Draw 1 card." },
  marksweep: { name: "Markflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🏮", target: "all",
              dmg: 5, dmgU: 7, markflow: true, markflowDmgPer: 2, markflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  markheart: { name: "Markflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              markflow: true, markflowPower: 1,
              text: "Whenever you play a Markflow talisman after rewriting 1 or more rooms with the Lantern Mark this run, draw 1 card and gain 4 Block." },
  // ---- nemesisflow talismans:
  //      the grudge settled is
  //      a weapon. Their second
  //      line grows with every
  //      Nemesis level truly
  //      settled this run —
  //      banished or bottled
  //      after it escaped and
  //      came back stronger —
  //      4 Nemesisflow steps per
  //      level settled, up to 8.
  //      A spirit merely fleeing,
  //      a Nemesis merely standing
  //      returned, and an ordinary
  //      banish or bottle settle
  //      nothing here. Crownflow
  //      reads crowned victories;
  //      Nemesisflow reads the
  //      settling itself and
  //      never shrinks, so an
  //      unsettled grudge feeds
  //      nothing. Nemesisflow
  //      Sweep rests on the
  //      settled grudge and
  //      settles nothing.
  grudgeblade: { name: "Nemesisflow Blade", cost: 1, type: "attack", rarity: "common", icon: "👻", target: "enemy",
              dmg: 6, dmgU: 9, nemesisflow: true, nemesisflowDmgPer: 1,
              text: "Deal {d} damage." },
  grudgeward:  { name: "Nemesisflow Ward", cost: 1, type: "skill", rarity: "common", icon: "👻", target: "self",
              blk: 6, blkU: 9, nemesisflow: true, nemesisflowBlkPer: 1,
              text: "Gain {b} Block." },
  grudgevenom: { name: "Nemesisflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "👻", target: "enemy",
              poison: 3, poisonU: 5, nemesisflow: true, nemesisflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  grudgestep:  { name: "Nemesisflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "👻", target: "self",
              draw: 1, nemesisflow: true, nemesisflowDrawAt: 4, nemesisflowEnergyAt: 8,
              text: "Draw 1 card." },
  grudgesweep: { name: "Nemesisflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "👻", target: "all",
              dmg: 5, dmgU: 7, nemesisflow: true, nemesisflowDmgPer: 2, nemesisflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  grudgeheart: { name: "Nemesisflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              nemesisflow: true, nemesisflowPower: 1,
              text: "Whenever you play a Nemesisflow talisman after settling 1 or more Nemesis levels this run, draw 1 card and gain 4 Block." },
  // ---- wantedflow talismans:
  //      the poster claimed is
  //      a weapon. Their second
  //      line grows with every
  //      wanted poster truly
  //      claimed this run — the
  //      tower pins one poster
  //      on one elite room per
  //      act, and banishing
  //      that room pays the
  //      bounty over elite
  //      spoils — 8 Wantedflow
  //      steps per poster
  //      claimed, up to 8. A
  //      poster merely pinned,
  //      an ordinary elite
  //      victory, a Bounty
  //      Board condition and
  //      the nemesis bounty
  //      claim nothing here.
  //      Bountyflow reads the
  //      conditions claimed;
  //      Wantedflow reads the
  //      poster itself and
  //      never shrinks, so an
  //      unclaimed poster feeds
  //      nothing. Wantedflow
  //      Sweep tears the poster
  //      off the wall and
  //      claims nothing.
  posterblade: { name: "Wantedflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🎯", target: "enemy",
              dmg: 6, dmgU: 9, wantedflow: true, wantedflowDmgPer: 1,
              text: "Deal {d} damage." },
  posterward:  { name: "Wantedflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🎯", target: "self",
              blk: 6, blkU: 9, wantedflow: true, wantedflowBlkPer: 1,
              text: "Gain {b} Block." },
  postervenom: { name: "Wantedflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🎯", target: "enemy",
              poison: 3, poisonU: 5, wantedflow: true, wantedflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  posterstep:  { name: "Wantedflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🎯", target: "self",
              draw: 1, wantedflow: true, wantedflowDrawAt: 4, wantedflowEnergyAt: 8,
              text: "Draw 1 card." },
  postersweep: { name: "Wantedflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🎯", target: "all",
              dmg: 5, dmgU: 7, wantedflow: true, wantedflowDmgPer: 2, wantedflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  posterheart: { name: "Wantedflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              wantedflow: true, wantedflowPower: 1,
              text: "Whenever you play a Wantedflow talisman after claiming 1 or more wanted posters this run, draw 1 card and gain 4 Block." },
  // ---- questflow talismans:
  //      the errand finished is
  //      a weapon. Their second
  //      line grows with every
  //      Hero's Errand stage
  //      truly completed this
  //      run — each climber
  //      carries a private
  //      errand in the verb
  //      their deck already
  //      speaks, two stages,
  //      rewards paid the
  //      moment a stage closes
  //      — 4 Questflow steps
  //      per stage completed,
  //      up to 8. Progress
  //      merely standing short
  //      of the target, a stage
  //      merely standing
  //      complete from before
  //      and frozen trials
  //      complete nothing here.
  //      Questflow reads the
  //      closing itself and
  //      never shrinks, so an
  //      unfinished errand
  //      feeds nothing.
  //      Questflow Sweep ticks
  //      the errand off and
  //      advances nothing.
  questblade: { name: "Questflow Blade", cost: 1, type: "attack", rarity: "common", icon: "📋", target: "enemy",
              dmg: 6, dmgU: 9, questflow: true, questflowDmgPer: 1,
              text: "Deal {d} damage." },
  questward:  { name: "Questflow Ward", cost: 1, type: "skill", rarity: "common", icon: "📋", target: "self",
              blk: 6, blkU: 9, questflow: true, questflowBlkPer: 1,
              text: "Gain {b} Block." },
  questvenom: { name: "Questflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "📋", target: "enemy",
              poison: 3, poisonU: 5, questflow: true, questflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  queststep:  { name: "Questflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "📋", target: "self",
              draw: 1, questflow: true, questflowDrawAt: 4, questflowEnergyAt: 8,
              text: "Draw 1 card." },
  questsweep: { name: "Questflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "📋", target: "all",
              dmg: 5, dmgU: 7, questflow: true, questflowDmgPer: 2, questflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  questheart: { name: "Questflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              questflow: true, questflowPower: 1,
              text: "Whenever you play a Questflow talisman after completing 1 or more Hero's Errand stages this run, draw 1 card and gain 4 Block." },
  // ---- blanketflow talismans:
  //      paper bought off the
  //      road is a weapon.
  //      Their second line
  //      grows with every
  //      talisman truly bought
  //      off the Wandering
  //      Peddler's blanket this
  //      run — 4 Blanketflow
  //      steps per blanket
  //      purchase, up to 8.
  //      Selling to him, buying
  //      off a Paper Shop
  //      shelf, renting and
  //      gold merely standing
  //      in hand buy nothing
  //      here. Blanketflow
  //      reads the road
  //      purchase itself and
  //      never shrinks, so an
  //      unrolled blanket feeds
  //      nothing. Blanketflow
  //      Sweep shakes the
  //      blanket out and buys
  //      nothing.
  blanketblade: { name: "Blanketflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🧺", target: "enemy",
              dmg: 6, dmgU: 9, blanketflow: true, blanketflowDmgPer: 1,
              text: "Deal {d} damage." },
  blanketward:  { name: "Blanketflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🧺", target: "self",
              blk: 6, blkU: 9, blanketflow: true, blanketflowBlkPer: 1,
              text: "Gain {b} Block." },
  blanketvenom: { name: "Blanketflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🧺", target: "enemy",
              poison: 3, poisonU: 5, blanketflow: true, blanketflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  blanketstep:  { name: "Blanketflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🧺", target: "self",
              draw: 1, blanketflow: true, blanketflowDrawAt: 4, blanketflowEnergyAt: 8,
              text: "Draw 1 card." },
  blanketsweep: { name: "Blanketflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🧺", target: "all",
              dmg: 5, dmgU: 7, blanketflow: true, blanketflowDmgPer: 2, blanketflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  blanketheart: { name: "Blanketflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              blanketflow: true, blanketflowPower: 1,
              text: "Whenever you play a Blanketflow talisman after buying 1 or more talismans off the Wandering Peddler's blanket this run, draw 1 card and gain 4 Block." },
  // ---- stairflow talismans:
  //      the leap taken is a
  //      weapon. Their second
  //      line grows with every
  //      Secret Stair truly
  //      leapt this run — the
  //      guardian banished and
  //      the stair delivering
  //      you three floors up —
  //      8 Stairflow steps per
  //      leap, up to 8. Taking
  //      the ordinary road, a
  //      guardian fight still
  //      unwon and floors
  //      merely standing above
  //      leap nothing here.
  //      Stairflow reads the
  //      leap itself and never
  //      shrinks, so an
  //      unleapt stair feeds
  //      nothing. Stairflow
  //      Sweep stands on the
  //      landing and leaps
  //      nowhere.
  stairblade: { name: "Stairflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🪜", target: "enemy",
              dmg: 6, dmgU: 9, stairflow: true, stairflowDmgPer: 1,
              text: "Deal {d} damage." },
  stairward:  { name: "Stairflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🪜", target: "self",
              blk: 6, blkU: 9, stairflow: true, stairflowBlkPer: 1,
              text: "Gain {b} Block." },
  stairvenom: { name: "Stairflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🪜", target: "enemy",
              poison: 3, poisonU: 5, stairflow: true, stairflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  stairstep:  { name: "Stairflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🪜", target: "self",
              draw: 1, stairflow: true, stairflowDrawAt: 4, stairflowEnergyAt: 8,
              text: "Draw 1 card." },
  stairsweep: { name: "Stairflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🪜", target: "all",
              dmg: 5, dmgU: 7, stairflow: true, stairflowDmgPer: 2, stairflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  stairheart: { name: "Stairflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              stairflow: true, stairflowPower: 1,
              text: "Whenever you play a Stairflow talisman after leaping 1 or more Secret Stairs this run, draw 1 card and gain 4 Block." },
  // ---- altarflow talismans:
  //      the sacrifice made is
  //      a weapon. Their second
  //      line grows with every
  //      sacrifice truly made
  //      at the Blood Altar
  //      this run — blood
  //      offered, a talisman
  //      burned or a curse fed
  //      to the flame — 4
  //      Altarflow steps per
  //      sacrifice, up to 8.
  //      Walking away whole,
  //      a price merely read
  //      on the stone and HP
  //      merely missing offer
  //      nothing here.
  //      Altarflow reads the
  //      offering itself and
  //      never shrinks, so an
  //      unbloodied basin
  //      feeds nothing.
  //      Altarflow Sweep
  //      kneels at the basin
  //      and offers nothing.
  altarblade: { name: "Altarflow Blade", cost: 1, type: "attack", rarity: "common", icon: "⛩️", target: "enemy",
              dmg: 6, dmgU: 9, altarflow: true, altarflowDmgPer: 1,
              text: "Deal {d} damage." },
  altarward:  { name: "Altarflow Ward", cost: 1, type: "skill", rarity: "common", icon: "⛩️", target: "self",
              blk: 6, blkU: 9, altarflow: true, altarflowBlkPer: 1,
              text: "Gain {b} Block." },
  altarvenom: { name: "Altarflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "⛩️", target: "enemy",
              poison: 3, poisonU: 5, altarflow: true, altarflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  altarstep:  { name: "Altarflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "⛩️", target: "self",
              draw: 1, altarflow: true, altarflowDrawAt: 4, altarflowEnergyAt: 8,
              text: "Draw 1 card." },
  altarsweep: { name: "Altarflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "⛩️", target: "all",
              dmg: 5, dmgU: 7, altarflow: true, altarflowDmgPer: 2, altarflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  altarheart: { name: "Altarflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              altarflow: true, altarflowPower: 1,
              text: "Whenever you play an Altarflow talisman after making 1 or more sacrifices at the Blood Altar this run, draw 1 card and gain 4 Block." },
  // ---- echoflow talismans:
  //      the echo answered is
  //      a weapon. Their second
  //      line grows with every
  //      Fallen Echo truly
  //      answered this run —
  //      dueled and banished,
  //      or sat with and heard
  //      to its last lesson —
  //      4 Echoflow steps per
  //      answer, up to 8.
  //      Leaving it in the
  //      dark, an echo merely
  //      standing in the room
  //      and a duel still unwon
  //      answer nothing here.
  //      Crownflow reads the
  //      crowned victory;
  //      Echoflow reads the
  //      answering itself and
  //      never shrinks, so an
  //      unanswered echo feeds
  //      nothing. Echoflow
  //      Sweep answers in kind
  //      and hears no lesson.
  echoblade: { name: "Echoflow Blade", cost: 1, type: "attack", rarity: "common", icon: "👻", target: "enemy",
              dmg: 6, dmgU: 9, echoflow: true, echoflowDmgPer: 1,
              text: "Deal {d} damage." },
  echoward:  { name: "Echoflow Ward", cost: 1, type: "skill", rarity: "common", icon: "👻", target: "self",
              blk: 6, blkU: 9, echoflow: true, echoflowBlkPer: 1,
              text: "Gain {b} Block." },
  echovenom: { name: "Echoflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "👻", target: "enemy",
              poison: 3, poisonU: 5, echoflow: true, echoflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  echostep:  { name: "Echoflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "👻", target: "self",
              draw: 1, echoflow: true, echoflowDrawAt: 4, echoflowEnergyAt: 8,
              text: "Draw 1 card." },
  echosweep: { name: "Echoflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "👻", target: "all",
              dmg: 5, dmgU: 7, echoflow: true, echoflowDmgPer: 2, echoflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  echoheart: { name: "Echoflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              echoflow: true, echoflowPower: 1,
              text: "Whenever you play an Echoflow talisman after answering 1 or more Fallen Echoes this run, draw 1 card and gain 4 Block." },
  // ---- vowflow talismans:
  //      the promise kept is
  //      a weapon. Their second
  //      line grows with every
  //      vow talisman truly
  //      fulfilled this run —
  //      4 Vowflow steps per
  //      promise kept, up to 8.
  //      A vow merely riding in
  //      the deck, progress
  //      standing short of its
  //      goal, a vow paused in
  //      the sideboard case and
  //      a mirror copy carrying
  //      no vow keep nothing
  //      here. The reward pays
  //      and the talisman burns
  //      away, but Vowflow reads
  //      the keeping itself and
  //      never shrinks, so an
  //      unkept promise feeds
  //      nothing. Vowflow Sweep
  //      stands on the kept word
  //      and promises nothing.
  vowblade: { name: "Vowflow Blade", cost: 1, type: "attack", rarity: "common", icon: "📜", target: "enemy",
              dmg: 6, dmgU: 9, vowflow: true, vowflowDmgPer: 1,
              text: "Deal {d} damage." },
  vowward:  { name: "Vowflow Ward", cost: 1, type: "skill", rarity: "common", icon: "📜", target: "self",
              blk: 6, blkU: 9, vowflow: true, vowflowBlkPer: 1,
              text: "Gain {b} Block." },
  vowvenom2: { name: "Vowflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "📜", target: "enemy",
              poison: 3, poisonU: 5, vowflow: true, vowflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  vowstep:  { name: "Vowflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "📜", target: "self",
              draw: 1, vowflow: true, vowflowDrawAt: 4, vowflowEnergyAt: 8,
              text: "Draw 1 card." },
  vowsweep: { name: "Vowflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "📜", target: "all",
              dmg: 5, dmgU: 7, vowflow: true, vowflowDmgPer: 2, vowflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  vowheart: { name: "Vowflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              vowflow: true, vowflowPower: 1,
              text: "Whenever you play a Vowflow talisman after fulfilling 1 or more vows this run, draw 1 card and gain 4 Block." },
  // ---- evoflow talismans:
  //      the form chosen is
  //      a weapon. Their second
  //      line grows with every
  //      talisman truly evolved
  //      this run — 4 Evoflow
  //      steps per form chosen,
  //      up to 8. Mastery kills
  //      standing at tier II, a
  //      form deferred to the
  //      next tier, an evolved
  //      talisman merely carried
  //      in from an earlier
  //      climb and a mirror copy
  //      of an evolved talisman
  //      choose nothing here.
  //      Evoflow reads the
  //      choosing itself and
  //      never shrinks, so an
  //      unchosen form feeds
  //      nothing. Evoflow Sweep
  //      sheds its old skin and
  //      evolves nothing.
  evoblade: { name: "Evoflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🧬", target: "enemy",
              dmg: 6, dmgU: 9, evoflow: true, evoflowDmgPer: 1,
              text: "Deal {d} damage." },
  evoward:  { name: "Evoflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🧬", target: "self",
              blk: 6, blkU: 9, evoflow: true, evoflowBlkPer: 1,
              text: "Gain {b} Block." },
  evovenom: { name: "Evoflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🧬", target: "enemy",
              poison: 3, poisonU: 5, evoflow: true, evoflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  evostep:  { name: "Evoflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🧬", target: "self",
              draw: 1, evoflow: true, evoflowDrawAt: 4, evoflowEnergyAt: 8,
              text: "Draw 1 card." },
  evosweep: { name: "Evoflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🧬", target: "all",
              dmg: 5, dmgU: 7, evoflow: true, evoflowDmgPer: 2, evoflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  evoheart: { name: "Evoflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              evoflow: true, evoflowPower: 1,
              text: "Whenever you play an Evoflow talisman after evolving 1 or more talismans this run, draw 1 card and gain 4 Block." },
  // ---- dealflow talismans:
  //      the second deal is
  //      a weapon. Their second
  //      line grows with every
  //      talisman truly shuffled
  //      back by the Second Deal
  //      this combat — 1 Dealflow
  //      step per talisman sent
  //      back, up to 8. Keeping
  //      the first hand, Paper
  //      Darts kept in hand, a
  //      sealed fate that forbids
  //      the redeal and every
  //      later draw deal nothing
  //      here. Dealflow reads the
  //      refusal itself and never
  //      shrinks this combat, so
  //      a kept first hand feeds
  //      nothing. Dealflow Sweep
  //      fans the fresh hand and
  //      redeals nothing.
  dealblade: { name: "Dealflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🂠", target: "enemy",
              dmg: 6, dmgU: 9, dealflow: true, dealflowDmgPer: 1,
              text: "Deal {d} damage." },
  dealward:  { name: "Dealflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🂠", target: "self",
              blk: 6, blkU: 9, dealflow: true, dealflowBlkPer: 1,
              text: "Gain {b} Block." },
  dealvenom: { name: "Dealflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🂠", target: "enemy",
              poison: 3, poisonU: 5, dealflow: true, dealflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  dealstep:  { name: "Dealflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🂠", target: "self",
              draw: 1, dealflow: true, dealflowDrawAt: 4, dealflowEnergyAt: 8,
              text: "Draw 1 card." },
  dealsweep: { name: "Dealflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🂠", target: "all",
              dmg: 5, dmgU: 7, dealflow: true, dealflowDmgPer: 2, dealflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  dealheart: { name: "Dealflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              dealflow: true, dealflowPower: 1,
              text: "Whenever you play a Dealflow talisman after shuffling back 4 or more talismans with the Second Deal this combat, draw 1 card and gain 4 Block." },
  // ---- bankflow talismans:
  //      the ember saved is
  //      a weapon. Their second
  //      line grows with every
  //      ember truly banked by
  //      the Ember Bank this
  //      combat — 4 Bankflow
  //      steps per ember saved,
  //      up to 8. Energy merely
  //      held in the orb, a turn
  //      ended with 0–1 Energy
  //      and the payout ember
  //      lighting this turn bank
  //      nothing here. Bankflow
  //      reads the saving itself
  //      and never shrinks this
  //      combat, so spending the
  //      payout feeds nothing.
  //      Bankflow Sweep draws on
  //      the savings and banks
  //      nothing.
  bankblade: { name: "Bankflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🪔", target: "enemy",
              dmg: 6, dmgU: 9, bankflow: true, bankflowDmgPer: 1,
              text: "Deal {d} damage." },
  bankward:  { name: "Bankflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🪔", target: "self",
              blk: 6, blkU: 9, bankflow: true, bankflowBlkPer: 1,
              text: "Gain {b} Block." },
  bankvenom: { name: "Bankflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🪔", target: "enemy",
              poison: 3, poisonU: 5, bankflow: true, bankflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  bankstep:  { name: "Bankflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🪔", target: "self",
              draw: 1, bankflow: true, bankflowDrawAt: 4, bankflowEnergyAt: 8,
              text: "Draw 1 card." },
  banksweep: { name: "Bankflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🪔", target: "all",
              dmg: 5, dmgU: 7, bankflow: true, bankflowDmgPer: 2, bankflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  bankheart: { name: "Bankflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              bankflow: true, bankflowPower: 1,
              text: "Whenever you play a Bankflow talisman after banking 1 or more embers with the Ember Bank this combat, draw 1 card and gain 4 Block." },
  // ---- earnflow talismans:
  //      the gold earned is
  //      a weapon. Their second
  //      line grows with every
  //      coin of spoils truly
  //      earned this run — 1
  //      Earnflow step per 40
  //      gold taken through the
  //      spoils door, up to 8.
  //      Gold merely held, gold
  //      borrowed on paper
  //      credit and gold handed
  //      over a counter earn
  //      nothing here. Earnflow
  //      reads the earning
  //      itself and never
  //      shrinks this run, so
  //      spending every coin
  //      feeds nothing back.
  //      Earnflow Sweep counts
  //      the takings and earns
  //      nothing.
  earnblade: { name: "Earnflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🪙", target: "enemy",
              dmg: 6, dmgU: 9, earnflow: true, earnflowDmgPer: 1,
              text: "Deal {d} damage." },
  earnward:  { name: "Earnflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🪙", target: "self",
              blk: 6, blkU: 9, earnflow: true, earnflowBlkPer: 1,
              text: "Gain {b} Block." },
  earnvenom: { name: "Earnflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🪙", target: "enemy",
              poison: 3, poisonU: 5, earnflow: true, earnflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  earnstep:  { name: "Earnflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🪙", target: "self",
              draw: 1, earnflow: true, earnflowDrawAt: 4, earnflowEnergyAt: 8,
              text: "Draw 1 card." },
  earnsweep: { name: "Earnflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🪙", target: "all",
              dmg: 5, dmgU: 7, earnflow: true, earnflowDmgPer: 2, earnflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  earnheart: { name: "Earnflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              earnflow: true, earnflowPower: 1,
              text: "Whenever you play an Earnflow talisman after earning 160 or more gold in spoils this run, draw 1 card and gain 4 Block." },
  // ---- spendflow talismans:
  //      the gold spent is a
  //      weapon. Their second
  //      line grows with every
  //      coin of cash truly
  //      handed over a Paper
  //      Shop counter this run
  //      — 1 Spendflow step per
  //      40 gold paid in cash,
  //      up to 8. Gold merely
  //      held, gold earned in
  //      spoils and the borrowed
  //      share of a credit sale
  //      spend nothing here:
  //      only cash that leaves
  //      the purse at the
  //      counter writes it.
  //      Purse reads the gold
  //      still carried and
  //      shrinks as it is spent,
  //      Earnflow reads the
  //      earning, Spendflow
  //      reads the spending
  //      itself and never
  //      shrinks this run, so
  //      refilling the purse
  //      feeds nothing back.
  //      Spendflow Sweep turns
  //      out the empty purse
  //      and spends nothing.
  spendblade: { name: "Spendflow Blade", cost: 1, type: "attack", rarity: "common", icon: "💸", target: "enemy",
              dmg: 6, dmgU: 9, spendflow: true, spendflowDmgPer: 1,
              text: "Deal {d} damage." },
  spendward:  { name: "Spendflow Ward", cost: 1, type: "skill", rarity: "common", icon: "💸", target: "self",
              blk: 6, blkU: 9, spendflow: true, spendflowBlkPer: 1,
              text: "Gain {b} Block." },
  spendvenom: { name: "Spendflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "💸", target: "enemy",
              poison: 3, poisonU: 5, spendflow: true, spendflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  spendstep:  { name: "Spendflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "💸", target: "self",
              draw: 1, spendflow: true, spendflowDrawAt: 4, spendflowEnergyAt: 8,
              text: "Draw 1 card." },
  spendsweep: { name: "Spendflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "💸", target: "all",
              dmg: 5, dmgU: 7, spendflow: true, spendflowDmgPer: 2, spendflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  spendheart: { name: "Spendflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              spendflow: true, spendflowPower: 1,
              text: "Whenever you play a Spendflow talisman after spending 160 or more gold in cash at Paper Shop counters this run, draw 1 card and gain 4 Block." },
  // ---- repayflow talismans:
  //      the debt repaid is a
  //      weapon. Their second
  //      line grows with every
  //      gold of Paper Credit
  //      truly repaid this run
  //      — 1 Repayflow step per
  //      25 gold repaid, up to
  //      8. Only gold that truly
  //      clears the ledger
  //      writes it: repaid from
  //      the purse at a shop, or
  //      seized from spoils.
  //      Borrowing, interest and
  //      the Collector's struck
  //      share repay nothing
  //      here. Debtbound reads
  //      the debt still owed and
  //      shrinks as it clears,
  //      Creditflow reads the
  //      borrowing, Repayflow
  //      reads the repayment
  //      itself and never
  //      shrinks this run, so
  //      borrowing again feeds
  //      nothing back. Repayflow
  //      Sweep stamps the
  //      receipt and repays
  //      nothing.
  repayblade: { name: "Repayflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🧾", target: "enemy",
              dmg: 6, dmgU: 9, repayflow: true, repayflowDmgPer: 1,
              text: "Deal {d} damage." },
  repayward:  { name: "Repayflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🧾", target: "self",
              blk: 6, blkU: 9, repayflow: true, repayflowBlkPer: 1,
              text: "Gain {b} Block." },
  repayvenom: { name: "Repayflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🧾", target: "enemy",
              poison: 3, poisonU: 5, repayflow: true, repayflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  repaystep:  { name: "Repayflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🧾", target: "self",
              draw: 1, repayflow: true, repayflowDrawAt: 4, repayflowEnergyAt: 8,
              text: "Draw 1 card." },
  repaysweep: { name: "Repayflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🧾", target: "all",
              dmg: 5, dmgU: 7, repayflow: true, repayflowDmgPer: 2, repayflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  repayheart: { name: "Repayflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              repayflow: true, repayflowPower: 1,
              text: "Whenever you play a Repayflow talisman after repaying 100 or more gold of Paper Credit debt this run, draw 1 card and gain 4 Block." },
  // ---- fusefire talismans:
  //      the fuse already fired
  //      is a weapon. Their
  //      second line grows with
  //      every fuse talisman
  //      that has truly fired
  //      this combat — 4
  //      Fusefire steps per
  //      detonation, up to 8.
  //      Only a fuse whose
  //      countdown runs out in
  //      fireFuses writes it:
  //      lighting a fuse, a fuse
  //      still ticking and a
  //      Venomflame detonation
  //      fire nothing here.
  //      Litwick reads the
  //      fuses still lit and
  //      shrinks as they fire,
  //      Fusefire reads the
  //      firing itself and
  //      never shrinks this
  //      combat. Fusefire Sweep
  //      rides the aftershock
  //      and fires nothing.
  bangblade: { name: "Fusefire Blade", cost: 1, type: "attack", rarity: "common", icon: "🎇", target: "enemy",
              dmg: 6, dmgU: 9, fusefire: true, fusefireDmgPer: 1,
              text: "Deal {d} damage." },
  bangward:  { name: "Fusefire Ward", cost: 1, type: "skill", rarity: "common", icon: "🎇", target: "self",
              blk: 6, blkU: 9, fusefire: true, fusefireBlkPer: 1,
              text: "Gain {b} Block." },
  bangvenom: { name: "Fusefire Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🎇", target: "enemy",
              poison: 3, poisonU: 5, fusefire: true, fusefirePoisonPer: 2,
              text: "Apply {n} Poison." },
  bangstep:  { name: "Fusefire Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🎇", target: "self",
              draw: 1, fusefire: true, fusefireDrawAt: 4, fusefireEnergyAt: 8,
              text: "Draw 1 card." },
  bangsweep: { name: "Fusefire Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🎇", target: "all",
              dmg: 5, dmgU: 7, fusefire: true, fusefireDmgPer: 2, fusefireBank: true,
              text: "Deal {d} damage to ALL enemies." },
  bangheart: { name: "Fusefire Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              fusefire: true, fusefirePower: 1,
              text: "Whenever you play a Fusefire talisman after 1 or more fuses have fired this combat, draw 1 card and gain 4 Block." },
  // ---- shardflow talismans:
  //      the shards already taken
  //      are a weapon. Their second
  //      line grows with every Soul
  //      Shard truly left by a
  //      banished or bottled spirit
  //      this run — 1 Shardflow step
  //      per shard taken, up to 8.
  //      Only gainShards writes it:
  //      shards merely carried,
  //      shards handed over by an
  //      event and shards spent at
  //      the forge take nothing
  //      here. Soul Shard talismans
  //      read the shards still held
  //      and shrink as they forge,
  //      Shardflow reads the taking
  //      itself and never shrinks
  //      this run. Shardflow Sweep
  //      counts the shards and
  //      takes nothing.
  gemblade: { name: "Shardflow Blade", cost: 1, type: "attack", rarity: "common", icon: "💎", target: "enemy",
              dmg: 6, dmgU: 9, shardflow: true, shardflowDmgPer: 1,
              text: "Deal {d} damage." },
  gemward:  { name: "Shardflow Ward", cost: 1, type: "skill", rarity: "common", icon: "💎", target: "self",
              blk: 6, blkU: 9, shardflow: true, shardflowBlkPer: 1,
              text: "Gain {b} Block." },
  gemvenom: { name: "Shardflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "💎", target: "enemy",
              poison: 3, poisonU: 5, shardflow: true, shardflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  gemstep:  { name: "Shardflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "💎", target: "self",
              draw: 1, shardflow: true, shardflowDrawAt: 4, shardflowEnergyAt: 8,
              text: "Draw 1 card." },
  gemsweep: { name: "Shardflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "💎", target: "all",
              dmg: 5, dmgU: 7, shardflow: true, shardflowDmgPer: 2, shardflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  gemheart: { name: "Shardflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              shardflow: true, shardflowPower: 1,
              text: "Whenever you play a Shardflow talisman after taking 4 or more Soul Shards from banished or bottled spirits this run, draw 1 card and gain 4 Block." },
  // ---- oilgain talismans: the oil already poured in is a weapon.
  //      Their second line grows with every bottle of Lantern Oil
  //      truly gained this run — 2 Oilgain steps per bottle, up to 8.
  //      Only gainOil writes it, and only the share that truly lands:
  //      oil merely held, oil burned on arts and oil that spills off
  //      a full reserve gain nothing here. Brimful reads the reserve
  //      still riding and dims as it burns, Oilflow reads the burning;
  //      Oilgain reads the pouring itself and never shrinks this run.
  //      Oilgain Sweep raises the flask and pours nothing.
  flaskblade: { name: "Oilgain Blade", cost: 1, type: "attack", rarity: "common", icon: "🪔", target: "enemy",
              dmg: 6, dmgU: 9, oilgain: true, oilgainDmgPer: 1,
              text: "Deal {d} damage." },
  flaskward:  { name: "Oilgain Ward", cost: 1, type: "skill", rarity: "common", icon: "🪔", target: "self",
              blk: 6, blkU: 9, oilgain: true, oilgainBlkPer: 1,
              text: "Gain {b} Block." },
  flaskvenom: { name: "Oilgain Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🪔", target: "enemy",
              poison: 3, poisonU: 5, oilgain: true, oilgainPoisonPer: 2,
              text: "Apply {n} Poison." },
  flaskstep:  { name: "Oilgain Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🪔", target: "self",
              draw: 1, oilgain: true, oilgainDrawAt: 4, oilgainEnergyAt: 8,
              text: "Draw 1 card." },
  flasksweep: { name: "Oilgain Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🪔", target: "all",
              dmg: 5, dmgU: 7, oilgain: true, oilgainDmgPer: 2, oilgainBank: true,
              text: "Deal {d} damage to ALL enemies." },
  flaskheart: { name: "Oilgain Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              oilgain: true, oilgainPower: 1,
              text: "Whenever you play an Oilgain talisman after gaining 2 or more bottles of Lantern Oil this run, draw 1 card and gain 4 Block." },
  // ---- vialgain talismans: the elixir already belted is a weapon.
  //      Their second line grows with every elixir truly gained
  //      into the belt this run — 2 Vialgain steps per bottle, up
  //      to 8. Only gainPotion writes it, and only when the bottle
  //      truly lands: an elixir sold off a full belt, elixirs
  //      merely riding, brewing two into a Grand and drinking
  //      them gain nothing here. Apothecary reads the belt still
  //      riding and dims as it empties, Quaff reads the drinking,
  //      Brewflow reads the brewing; Vialgain reads the belting
  //      itself and never shrinks this run. Vialgain Sweep raises
  //      the belt and belts nothing.
  vialblade: { name: "Vialgain Blade", cost: 1, type: "attack", rarity: "common", icon: "🧪", target: "enemy",
              dmg: 6, dmgU: 9, vialgain: true, vialgainDmgPer: 1,
              text: "Deal {d} damage." },
  vialward:  { name: "Vialgain Ward", cost: 1, type: "skill", rarity: "common", icon: "🧪", target: "self",
              blk: 6, blkU: 9, vialgain: true, vialgainBlkPer: 1,
              text: "Gain {b} Block." },
  vialvenom: { name: "Vialgain Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🧪", target: "enemy",
              poison: 3, poisonU: 5, vialgain: true, vialgainPoisonPer: 2,
              text: "Apply {n} Poison." },
  vialstep:  { name: "Vialgain Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🧪", target: "self",
              draw: 1, vialgain: true, vialgainDrawAt: 4, vialgainEnergyAt: 8,
              text: "Draw 1 card." },
  vialsweep: { name: "Vialgain Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🧪", target: "all",
              dmg: 5, dmgU: 7, vialgain: true, vialgainDmgPer: 2, vialgainBank: true,
              text: "Deal {d} damage to ALL enemies." },
  vialheart: { name: "Vialgain Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              vialgain: true, vialgainPower: 1,
              text: "Whenever you play a Vialgain talisman after gaining 2 or more elixirs into your belt this run, draw 1 card and gain 4 Block." },
  // ---- buyoutflow talismans: the lease already bought out is
  //      a weapon. Their second line grows with every rented
  //      talisman truly bought out at a Paper Shop this run —
  //      4 Buyoutflow steps per deed, up to 8. Only
  //      buyoutRentals writes it, and only when the price truly
  //      lands: renting the paper, buying outright off the
  //      shelf, handing a lease back at expiry and a buyout the
  //      purse cannot cover deed nothing here. Leaseflow reads
  //      the signing, Buyflow reads the outright receipt;
  //      Buyoutflow reads the committing itself and never
  //      shrinks this run. Buyoutflow Sweep tears the lease
  //      and buys nothing out.
  deedblade: { name: "Buyoutflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🔑", target: "enemy",
              dmg: 6, dmgU: 9, buyoutflow: true, buyoutflowDmgPer: 1,
              text: "Deal {d} damage." },
  deedward:  { name: "Buyoutflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🔑", target: "self",
              blk: 6, blkU: 9, buyoutflow: true, buyoutflowBlkPer: 1,
              text: "Gain {b} Block." },
  deedvenom: { name: "Buyoutflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🔑", target: "enemy",
              poison: 3, poisonU: 5, buyoutflow: true, buyoutflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  deedstep:  { name: "Buyoutflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🔑", target: "self",
              draw: 1, buyoutflow: true, buyoutflowDrawAt: 4, buyoutflowEnergyAt: 8,
              text: "Draw 1 card." },
  deedsweep: { name: "Buyoutflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🔑", target: "all",
              dmg: 5, dmgU: 7, buyoutflow: true, buyoutflowDmgPer: 2, buyoutflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  deedheart: { name: "Buyoutflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              buyoutflow: true, buyoutflowPower: 1,
              text: "Whenever you play a Buyoutflow talisman after buying out 1 or more rented talismans this run, draw 1 card and gain 4 Block." },
  // ---- gateflow talismans: the race gate already won is
  //      a weapon. Their second line grows with every
  //      race gate truly beaten to this run — 3 Gateflow
  //      steps per gate won, up to 8. Only raceOnEnter
  //      writes it, and only when you reach a gate
  //      before the rival: leading the rival, a gate the
  //      rival claimed first and a speedrun split gate
  //      nothing here. Pace reads the lead still standing
  //      and shrinks as the rival climbs; Gateflow reads
  //      the winning itself and never shrinks this run.
  //      Gateflow Sweep plants the flag and wins no gate.
  gateblade: { name: "Gateflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🏁", target: "enemy",
              dmg: 6, dmgU: 9, gateflow: true, gateflowDmgPer: 1,
              text: "Deal {d} damage." },
  gateward:  { name: "Gateflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🏁", target: "self",
              blk: 6, blkU: 9, gateflow: true, gateflowBlkPer: 1,
              text: "Gain {b} Block." },
  gatevenom: { name: "Gateflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🏁", target: "enemy",
              poison: 3, poisonU: 5, gateflow: true, gateflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  gatestep:  { name: "Gateflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🏁", target: "self",
              draw: 1, gateflow: true, gateflowDrawAt: 3, gateflowEnergyAt: 6,
              text: "Draw 1 card." },
  gatesweep: { name: "Gateflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🏁", target: "all",
              dmg: 5, dmgU: 7, gateflow: true, gateflowDmgPer: 2, gateflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  gateheart: { name: "Gateflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              gateflow: true, gateflowPower: 1,
              text: "Whenever you play a Gateflow talisman after winning 1 or more race gates this run, draw 1 card and gain 4 Block." },
  // ---- riteflow talismans: the Trinity Rite already
  //      completed is a weapon. Their second line grows
  //      with every rite truly completed this run — 4
  //      Riteflow steps per rite completed, up to 8.
  //      Only lightRite writes it, and only when the
  //      third distinct type closes the rite: lighting
  //      one or two types, repeating a lit type and a
  //      rite merely standing two-thirds lit complete
  //      nothing here. Chorus reads the voices sung this
  //      combat and Harmony the schools; Riteflow reads
  //      the completing itself and never shrinks this
  //      run. Riteflow Sweep rings the three bells and
  //      completes no rite.
  riteblade: { name: "Riteflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🪔", target: "enemy",
              dmg: 6, dmgU: 9, riteflow: true, riteflowDmgPer: 1,
              text: "Deal {d} damage." },
  riteward:  { name: "Riteflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🪔", target: "self",
              blk: 6, blkU: 9, riteflow: true, riteflowBlkPer: 1,
              text: "Gain {b} Block." },
  ritevenom: { name: "Riteflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🪔", target: "enemy",
              poison: 3, poisonU: 5, riteflow: true, riteflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  ritestep:  { name: "Riteflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🪔", target: "self",
              draw: 1, riteflow: true, riteflowDrawAt: 4, riteflowEnergyAt: 8,
              text: "Draw 1 card." },
  ritesweep: { name: "Riteflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🪔", target: "all",
              dmg: 5, dmgU: 7, riteflow: true, riteflowDmgPer: 2, riteflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  riteheart: { name: "Riteflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              riteflow: true, riteflowPower: 1,
              text: "Whenever you play a Riteflow talisman after completing 1 or more Trinity Rites this run, draw 1 card and gain 4 Block." },
  // ---- tollflow talismans: the Midnight Toll already
  //      endured is a weapon. Their second line grows
  //      with every toll truly rung over you this run
  //      — 2 Tollflow steps per toll endured, up to 8.
  //      Only applyMidnightToll writes it: turns merely
  //      survived before the bell, Strength standing on
  //      spirits and a toll merely warned of toll
  //      nothing here. Patience reads the turns and
  //      Tyrant their Strength; Tollflow reads the
  //      enduring itself. Tollflow Sweep stands under
  //      the bell and rings no toll.
  tollblade: { name: "Tollflow Blade", cost: 1, type: "attack", rarity: "common", icon: "⏳", target: "enemy",
              dmg: 6, dmgU: 9, tollflow: true, tollflowDmgPer: 1,
              text: "Deal {d} damage." },
  tollward:  { name: "Tollflow Ward", cost: 1, type: "skill", rarity: "common", icon: "⏳", target: "self",
              blk: 6, blkU: 9, tollflow: true, tollflowBlkPer: 1,
              text: "Gain {b} Block." },
  tollvenom: { name: "Tollflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "⏳", target: "enemy",
              poison: 3, poisonU: 5, tollflow: true, tollflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  tollstep:  { name: "Tollflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "⏳", target: "self",
              draw: 1, tollflow: true, tollflowDrawAt: 4, tollflowEnergyAt: 8,
              text: "Draw 1 card." },
  tollsweep: { name: "Tollflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "⏳", target: "all",
              dmg: 5, dmgU: 7, tollflow: true, tollflowDmgPer: 2, tollflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  tollheart: { name: "Tollflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              tollflow: true, tollflowPower: 1,
              text: "Whenever you play a Tollflow talisman after enduring 2 or more Midnight Tolls this run, draw 1 card and gain 4 Block." },
  // ---- chainflow talismans: the Echo Chain already
  //      rung is a weapon. Their second line grows
  //      with every chain truly rung this run
  //      — 4 Chainflow steps per chain rung, up to 8.
  //      Only ringEcho writes it: one or two of a type
  //      standing, a chain broken by another type and
  //      the Trinity Rite completed chain nothing here.
  //      Riteflow reads variety completed; Chainflow
  //      reads sameness rung. Chainflow Sweep answers
  //      the bell and rings no chain.
  chainblade: { name: "Chainflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🔔", target: "enemy",
              dmg: 6, dmgU: 9, chainflow: true, chainflowDmgPer: 1,
              text: "Deal {d} damage." },
  chainward:  { name: "Chainflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🔔", target: "self",
              blk: 6, blkU: 9, chainflow: true, chainflowBlkPer: 1,
              text: "Gain {b} Block." },
  chainvenom: { name: "Chainflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🔔", target: "enemy",
              poison: 3, poisonU: 5, chainflow: true, chainflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  chainstep:  { name: "Chainflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🔔", target: "self",
              draw: 1, chainflow: true, chainflowDrawAt: 4, chainflowEnergyAt: 8,
              text: "Draw 1 card." },
  chainsweep: { name: "Chainflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🔔", target: "all",
              dmg: 5, dmgU: 7, chainflow: true, chainflowDmgPer: 2, chainflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  chainheart: { name: "Chainflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              chainflow: true, chainflowPower: 1,
              text: "Whenever you play a Chainflow talisman after ringing 1 or more Echo Chains this run, draw 1 card and gain 4 Block." },
  // ---- bondflow talismans: the Twin Bond already
  //      sung is a weapon. Their second line grows
  //      with every red thread truly sung this run
  //      — 4 Bondflow steps per bond sung, up to 8.
  //      Only checkBond writes it, and only when both
  //      halves truly sing in one turn: one half
  //      standing alone, a partner merely in hand
  //      and a bond already fired this turn sing
  //      nothing here. Bondflow Sweep pulls the
  //      thread taut and sings no bond.
  threadblade: { name: "Bondflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🧵", target: "enemy",
              dmg: 6, dmgU: 9, bondflow: true, bondflowDmgPer: 1,
              text: "Deal {d} damage." },
  threadward:  { name: "Bondflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🧵", target: "self",
              blk: 6, blkU: 9, bondflow: true, bondflowBlkPer: 1,
              text: "Gain {b} Block." },
  threadvenom: { name: "Bondflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🧵", target: "enemy",
              poison: 3, poisonU: 5, bondflow: true, bondflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  threadstep:  { name: "Bondflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🧵", target: "self",
              draw: 1, bondflow: true, bondflowDrawAt: 4, bondflowEnergyAt: 8,
              text: "Draw 1 card." },
  threadsweep: { name: "Bondflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🧵", target: "all",
              dmg: 5, dmgU: 7, bondflow: true, bondflowDmgPer: 2, bondflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  threadheart: { name: "Bondflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              bondflow: true, bondflowPower: 1,
              text: "Whenever you play a Bondflow talisman after singing 1 or more Twin Bonds this run, draw 1 card and gain 4 Block." },
  // ---- phaseflow talismans: the boss phase already
  //      turned is a weapon. Their second line grows
  //      with every boss phase truly turned this run
  //      — 4 Phaseflow steps per phase turned, up to 8.
  //      Only bossPhaseCheck writes it, and only when
  //      a Gate Warden or Lantern Keeper truly crosses
  //      into a new phase: a boss merely standing
  //      enraged, an ordinary spirit below half and a
  //      threshold not yet crossed turn nothing here.
  //      Phaseflow Sweep stands in the turned light
  //      and turns no phase.
  phaseblade: { name: "Phaseflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🌑", target: "enemy",
              dmg: 6, dmgU: 9, phaseflow: true, phaseflowDmgPer: 1,
              text: "Deal {d} damage." },
  phaseward:  { name: "Phaseflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🌑", target: "self",
              blk: 6, blkU: 9, phaseflow: true, phaseflowBlkPer: 1,
              text: "Gain {b} Block." },
  phasevenom: { name: "Phaseflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🌑", target: "enemy",
              poison: 3, poisonU: 5, phaseflow: true, phaseflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  phasestep:  { name: "Phaseflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🌑", target: "self",
              draw: 1, phaseflow: true, phaseflowDrawAt: 4, phaseflowEnergyAt: 8,
              text: "Draw 1 card." },
  phasesweep: { name: "Phaseflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🌑", target: "all",
              dmg: 5, dmgU: 7, phaseflow: true, phaseflowDmgPer: 2, phaseflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  phaseheart: { name: "Phaseflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              phaseflow: true, phaseflowPower: 1,
              text: "Whenever you play a Phaseflow talisman after turning 1 or more boss phases this run, draw 1 card and gain 4 Block." },
  // ---- trickflow talismans: the trick already
  //      suffered is a weapon. Their second line
  //      grows with every spirit trick truly landed
  //      on you this run — 3 Trickflow steps per
  //      trick suffered, up to 8. Only the enemy
  //      trick branch writes it, and only when the
  //      trick truly lands: gold actually stolen, a
  //      curse actually sown, an ally actually
  //      mended, the lantern actually dimmed or
  //      charge actually drunk. A trick merely
  //      telegraphed, a schemer merely whispering
  //      and a trick that takes nothing suffer
  //      nothing here. Trickflow Sweep pockets the
  //      lesson and suffers no trick.
  trickblade: { name: "Trickflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🎭", target: "enemy",
              dmg: 6, dmgU: 9, trickflow: true, trickflowDmgPer: 1,
              text: "Deal {d} damage." },
  trickward:  { name: "Trickflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🎭", target: "self",
              blk: 6, blkU: 9, trickflow: true, trickflowBlkPer: 1,
              text: "Gain {b} Block." },
  trickvenom: { name: "Trickflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🎭", target: "enemy",
              poison: 3, poisonU: 5, trickflow: true, trickflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  trickstep:  { name: "Trickflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🎭", target: "self",
              draw: 1, trickflow: true, trickflowDrawAt: 3, trickflowEnergyAt: 6,
              text: "Draw 1 card." },
  tricksweep: { name: "Trickflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🎭", target: "all",
              dmg: 5, dmgU: 7, trickflow: true, trickflowDmgPer: 2, trickflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  trickheart: { name: "Trickflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              trickflow: true, trickflowPower: 1,
              text: "Whenever you play a Trickflow talisman after suffering 2 or more spirit tricks this run, draw 1 card and gain 4 Block." },
  // ---- splitflow talismans: the seam already
  //      torn is a weapon. Their second line
  //      grows with every Paper Twin truly torn
  //      in two this run — 4 Splitflow steps per
  //      tearing, up to 8. Only splitTwin writes
  //      it, and only when the seam truly tears:
  //      a Twin merely standing, a Twin bottled
  //      whole, a Torn Twin banished and a room
  //      too crowded to tear tear nothing here.
  //      Throng reads the crowd still standing;
  //      Splitflow reads the tearing itself.
  //      Splitflow Sweep stands on the seam and
  //      tears no paper.
  tearblade: { name: "Splitflow Blade", cost: 1, type: "attack", rarity: "common", icon: "✂️", target: "enemy",
              dmg: 6, dmgU: 9, splitflow: true, splitflowDmgPer: 1,
              text: "Deal {d} damage." },
  tearward:  { name: "Splitflow Ward", cost: 1, type: "skill", rarity: "common", icon: "✂️", target: "self",
              blk: 6, blkU: 9, splitflow: true, splitflowBlkPer: 1,
              text: "Gain {b} Block." },
  tearvenom: { name: "Splitflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "✂️", target: "enemy",
              poison: 3, poisonU: 5, splitflow: true, splitflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  tearstep:  { name: "Splitflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "✂️", target: "self",
              draw: 1, splitflow: true, splitflowDrawAt: 4, splitflowEnergyAt: 8,
              text: "Draw 1 card." },
  tearsweep: { name: "Splitflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "✂️", target: "all",
              dmg: 5, dmgU: 7, splitflow: true, splitflowDmgPer: 2, splitflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  tearheart: { name: "Splitflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              splitflow: true, splitflowPower: 1,
              text: "Whenever you play a Splitflow talisman after tearing 1 or more Paper Twins in two this run, draw 1 card and gain 4 Block." },
  // ---- mimicflow talismans: the teeth already
  //      shown are a weapon. Their second line
  //      grows with every Treasure Mimic truly
  //      unmasked this run — 8 Mimicflow steps
  //      per unmasking, up to 8. Only opening a
  //      breathing box writes it: a box left
  //      sealed, a quiet box, a mimic merely
  //      standing in the room and a mimic
  //      banished unmask nothing here.
  //      Chestflow reads boxes opened, Crownflow
  //      reads the crowned victory; Mimicflow
  //      reads the unmasking itself.
  //      Mimicflow Sweep grins back and
  //      unmasks nothing.
  mimicblade: { name: "Mimicflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🎁", target: "enemy",
              dmg: 6, dmgU: 9, mimicflow: true, mimicflowDmgPer: 1,
              text: "Deal {d} damage." },
  mimicward:  { name: "Mimicflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🎁", target: "self",
              blk: 6, blkU: 9, mimicflow: true, mimicflowBlkPer: 1,
              text: "Gain {b} Block." },
  mimicvenom: { name: "Mimicflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🎁", target: "enemy",
              poison: 3, poisonU: 5, mimicflow: true, mimicflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  mimicstep:  { name: "Mimicflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🎁", target: "self",
              draw: 1, mimicflow: true, mimicflowDrawAt: 4, mimicflowEnergyAt: 8,
              text: "Draw 1 card." },
  mimicsweep: { name: "Mimicflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🎁", target: "all",
              dmg: 5, dmgU: 7, mimicflow: true, mimicflowDmgPer: 2, mimicflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  mimicheart: { name: "Mimicflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              mimicflow: true, mimicflowPower: 1,
              text: "Whenever you play a Mimicflow talisman after unmasking 1 or more Treasure Mimics this run, draw 1 card and gain 4 Block." },
  // ---- collectorflow talismans: the debt
  //      struck off is a weapon. Their second
  //      line grows with the gold of debt the
  //      Debt Collector truly struck from the
  //      ledger this run — 1 Collectorflow step
  //      per 25 gold struck, up to 8. Only
  //      banishing or bottling the Collector
  //      writes it: debt merely owed, the
  //      Collector merely standing, borrowing,
  //      interest and honest repayment strike
  //      nothing here. Debtbound reads the debt
  //      still owed, Repayflow reads repayment;
  //      Collectorflow reads the striking.
  //      Collectorflow Sweep closes the book
  //      and strikes nothing.
  clerkblade: { name: "Collectorflow Blade", cost: 1, type: "attack", rarity: "common", icon: "⚖️", target: "enemy",
              dmg: 6, dmgU: 9, collectorflow: true, collectorflowDmgPer: 1,
              text: "Deal {d} damage." },
  clerkward:  { name: "Collectorflow Ward", cost: 1, type: "skill", rarity: "common", icon: "⚖️", target: "self",
              blk: 6, blkU: 9, collectorflow: true, collectorflowBlkPer: 1,
              text: "Gain {b} Block." },
  clerkvenom: { name: "Collectorflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "⚖️", target: "enemy",
              poison: 3, poisonU: 5, collectorflow: true, collectorflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  clerkstep:  { name: "Collectorflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "⚖️", target: "self",
              draw: 1, collectorflow: true, collectorflowDrawAt: 4, collectorflowEnergyAt: 8,
              text: "Draw 1 card." },
  clerksweep: { name: "Collectorflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "⚖️", target: "all",
              dmg: 5, dmgU: 7, collectorflow: true, collectorflowDmgPer: 2, collectorflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  clerkheart: { name: "Collectorflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              collectorflow: true, collectorflowPower: 1,
              text: "Whenever you play a Collectorflow talisman after the Debt Collector has struck 100 or more gold of debt from your ledger this run, draw 1 card and gain 4 Block." },
  // ---- gradeflow talismans: the report
  //      card is a weapon. Their second line
  //      grows with the S and A battle grades
  //      truly earned this run — 2 Gradeflow
  //      steps per grade, up to 8. Only the
  //      graded victory writes it: a B, C or D
  //      win, a flawless streak merely standing
  //      and a grade merely hoped for earn
  //      nothing here. Flawless reads the
  //      streak still standing; Gradeflow reads
  //      the grades themselves. Gradeflow Sweep
  //      holds up the report card and grades
  //      nothing.
  meritblade: { name: "Gradeflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🌟", target: "enemy",
              dmg: 6, dmgU: 9, gradeflow: true, gradeflowDmgPer: 1,
              text: "Deal {d} damage." },
  meritward:  { name: "Gradeflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🌟", target: "self",
              blk: 6, blkU: 9, gradeflow: true, gradeflowBlkPer: 1,
              text: "Gain {b} Block." },
  meritvenom: { name: "Gradeflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🌟", target: "enemy",
              poison: 3, poisonU: 5, gradeflow: true, gradeflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  meritstep:  { name: "Gradeflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🌟", target: "self",
              draw: 1, gradeflow: true, gradeflowDrawAt: 4, gradeflowEnergyAt: 8,
              text: "Draw 1 card." },
  meritsweep: { name: "Gradeflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🌟", target: "all",
              dmg: 5, dmgU: 7, gradeflow: true, gradeflowDmgPer: 2, gradeflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  meritheart: { name: "Gradeflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              gradeflow: true, gradeflowPower: 1,
              text: "Whenever you play a Gradeflow talisman after earning 2 or more S or A battle grades this run, draw 1 card and gain 4 Block." },
  // ---- victoryflow talismans: the banner
  //      already raised is a weapon. Their
  //      second line grows with the battles
  //      truly won this run — 1 Victoryflow
  //      step per victory, up to 8. Only
  //      combatVictory writes it, and every
  //      victory counts, S or D, ordinary or
  //      crowned: spirits merely banished
  //      mid-fight, a flawless streak merely
  //      standing and a grade merely hoped
  //      for win nothing here. Tally reads
  //      the banished, Crownflow the crowned,
  //      Gradeflow the grades; Victoryflow
  //      reads the winning itself. Victoryflow
  //      Sweep raises the banner and wins
  //      nothing.
  triumphblade: { name: "Victoryflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🏆", target: "enemy",
              dmg: 6, dmgU: 9, victoryflow: true, victoryflowDmgPer: 1,
              text: "Deal {d} damage." },
  triumphward:  { name: "Victoryflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🏆", target: "self",
              blk: 6, blkU: 9, victoryflow: true, victoryflowBlkPer: 1,
              text: "Gain {b} Block." },
  triumphvenom: { name: "Victoryflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🏆", target: "enemy",
              poison: 3, poisonU: 5, victoryflow: true, victoryflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  triumphstep:  { name: "Victoryflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🏆", target: "self",
              draw: 1, victoryflow: true, victoryflowDrawAt: 4, victoryflowEnergyAt: 8,
              text: "Draw 1 card." },
  triumphsweep: { name: "Victoryflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🏆", target: "all",
              dmg: 5, dmgU: 7, victoryflow: true, victoryflowDmgPer: 2, victoryflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  triumphheart: { name: "Victoryflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              victoryflow: true, victoryflowPower: 1,
              text: "Whenever you play a Victoryflow talisman after winning 4 or more battles this run, draw 1 card and gain 4 Block." },
  // ---- comboflow talismans: the flare
  //      already struck is a weapon. Their
  //      second line grows with the combo
  //      flares truly struck this run — 2
  //      Comboflow steps per flare, up to
  //      8. Only an Attack talisman landing
  //      as every fourth talisman of the
  //      turn writes it, when the +4 combo
  //      bonus truly rides its damage: a
  //      combo merely standing at three, a
  //      Skill or Power landing fourth and
  //      a flare merely hoped for strike
  //      nothing here. Crescendo reads the
  //      talismans already played this turn,
  //      Chorus the distinct voices sung;
  //      Comboflow reads the flare itself.
  //      Comboflow Sweep rides the
  //      aftershock and strikes no flare.
  stormblade: { name: "Comboflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🎴", target: "enemy",
              dmg: 6, dmgU: 9, comboflow: true, comboflowDmgPer: 1,
              text: "Deal {d} damage." },
  stormward:  { name: "Comboflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🎴", target: "self",
              blk: 6, blkU: 9, comboflow: true, comboflowBlkPer: 1,
              text: "Gain {b} Block." },
  stormvenom: { name: "Comboflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🎴", target: "enemy",
              poison: 3, poisonU: 5, comboflow: true, comboflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  stormstep:  { name: "Comboflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🎴", target: "self",
              draw: 1, comboflow: true, comboflowDrawAt: 4, comboflowEnergyAt: 8,
              text: "Draw 1 card." },
  stormsweep: { name: "Comboflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🎴", target: "all",
              dmg: 5, dmgU: 7, comboflow: true, comboflowDmgPer: 2, comboflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  stormheart: { name: "Comboflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              comboflow: true, comboflowPower: 1,
              text: "Whenever you play a Comboflow talisman after striking 2 or more combo flares this run, draw 1 card and gain 4 Block." },
  // ---- baneflow talismans: the weakness
  //      already struck is a weapon. Their
  //      second line grows with the bane
  //      strikes truly landed this run — 2
  //      Baneflow steps per spirit struck
  //      through its bane, up to 8. Only an
  //      Attack whose school truly matches
  //      the spirit's bane, with the +50%
  //      truly riding its damage, writes it,
  //      once per spirit per play: a bane
  //      merely shown, a wrong-school hit
  //      and a Skill or Power aimed at the
  //      weakness strike nothing here. The
  //      bane chip reads the weakness
  //      standing; Baneflow reads the
  //      striking itself. Baneflow Sweep
  //      rests on the marked weakness and
  //      strikes no bane of its own ledger
  //      line beyond the hits it lands.
  huntblade: { name: "Baneflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🎯", target: "enemy",
              dmg: 6, dmgU: 9, baneflow: true, baneflowDmgPer: 1,
              text: "Deal {d} damage." },
  huntward:  { name: "Baneflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🎯", target: "self",
              blk: 6, blkU: 9, baneflow: true, baneflowBlkPer: 1,
              text: "Gain {b} Block." },
  huntvenom: { name: "Baneflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🎯", target: "enemy",
              poison: 3, poisonU: 5, baneflow: true, baneflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  huntstep:  { name: "Baneflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🎯", target: "self",
              draw: 1, baneflow: true, baneflowDrawAt: 4, baneflowEnergyAt: 8,
              text: "Draw 1 card." },
  huntsweep: { name: "Baneflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🎯", target: "all",
              dmg: 5, dmgU: 7, baneflow: true, baneflowDmgPer: 2, baneflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  huntheart: { name: "Baneflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              baneflow: true, baneflowPower: 1,
              text: "Whenever you play a Baneflow talisman after striking 2 or more spirits through their bane this run, draw 1 card and gain 4 Block." },
  // ---- rareflow talismans: the rarity
  //      already played is a weapon. Their
  //      second line grows with the rare
  //      talismans truly played this run —
  //      2 Rareflow steps per rare, up to 8.
  //      Only a rare talisman truly played
  //      writes it: a rare merely drafted,
  //      bought, cased or standing in hand
  //      or deck, a common or uncommon play
  //      and an ephemeral mirror copy of a
  //      rare write nothing here. The rarity
  //      gem reads the paper standing;
  //      Rareflow reads the playing itself.
  //      Rareflow Sweep and Heart are rare
  //      themselves, so they feed the next
  //      talisman, never themselves.
  rareblade: { name: "Rareflow Blade", cost: 1, type: "attack", rarity: "common", icon: "💠", target: "enemy",
              dmg: 6, dmgU: 9, rareflow: true, rareflowDmgPer: 1,
              text: "Deal {d} damage." },
  rareward:  { name: "Rareflow Ward", cost: 1, type: "skill", rarity: "common", icon: "💠", target: "self",
              blk: 6, blkU: 9, rareflow: true, rareflowBlkPer: 1,
              text: "Gain {b} Block." },
  rarevenom: { name: "Rareflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "💠", target: "enemy",
              poison: 3, poisonU: 5, rareflow: true, rareflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  rarestep:  { name: "Rareflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "💠", target: "self",
              draw: 1, rareflow: true, rareflowDrawAt: 4, rareflowEnergyAt: 8,
              text: "Draw 1 card." },
  raresweep: { name: "Rareflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "💠", target: "all",
              dmg: 5, dmgU: 7, rareflow: true, rareflowDmgPer: 2, rareflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  rareheart: { name: "Rareflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              rareflow: true, rareflowPower: 1,
              text: "Whenever you play a Rareflow talisman after playing 2 or more rare talismans this run, draw 1 card and gain 4 Block." },
  // ---- temperflow talismans: the temper
  //      already struck is a weapon. Their
  //      second line grows with the upgraded
  //      talismans truly played this run —
  //      2 Temperflow steps per upgraded
  //      talisman, up to 8. Only an upgraded
  //      talisman truly played writes it:
  //      an upgraded talisman merely standing
  //      in hand, deck or sideboard, an
  //      unupgraded play and an ephemeral
  //      mirror copy of upgraded paper write
  //      nothing here. Craft reads the
  //      upgrades standing; Temperflow reads
  //      the striking itself. An upgraded
  //      Temperflow Sweep or Heart feeds
  //      the next talisman, never itself.
  temperblade: { name: "Temperflow Blade", cost: 1, type: "attack", rarity: "common", icon: "⚒️", target: "enemy",
              dmg: 6, dmgU: 9, temperflow: true, temperflowDmgPer: 1,
              text: "Deal {d} damage." },
  temperward:  { name: "Temperflow Ward", cost: 1, type: "skill", rarity: "common", icon: "⚒️", target: "self",
              blk: 6, blkU: 9, temperflow: true, temperflowBlkPer: 1,
              text: "Gain {b} Block." },
  tempervenom: { name: "Temperflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "⚒️", target: "enemy",
              poison: 3, poisonU: 5, temperflow: true, temperflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  temperstep:  { name: "Temperflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "⚒️", target: "self",
              draw: 1, temperflow: true, temperflowDrawAt: 4, temperflowEnergyAt: 8,
              text: "Draw 1 card." },
  tempersweep: { name: "Temperflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "⚒️", target: "all",
              dmg: 5, dmgU: 7, temperflow: true, temperflowDmgPer: 2, temperflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  temperheart: { name: "Temperflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              temperflow: true, temperflowPower: 1,
              text: "Whenever you play a Temperflow talisman after playing 2 or more upgraded talismans this run, draw 1 card and gain 4 Block." },
  // ---- foilflow talismans: the gold leaf
  //      already played is a weapon. Their
  //      second line grows with the foil
  //      talismans truly played this run —
  //      2 Foilflow steps per foil talisman,
  //      up to 8. Only a foil talisman truly
  //      played writes it: foil paper merely
  //      standing in hand, deck or sideboard,
  //      a matte play and an ephemeral mirror
  //      copy of foil paper write nothing
  //      here. Gleam reads the foil standing;
  //      Foilflow reads the playing itself.
  //      A foil Foilflow Sweep or Heart feeds
  //      the next talisman, never itself.
  foilblade: { name: "Foilflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🌟", target: "enemy",
              dmg: 6, dmgU: 9, foilflow: true, foilflowDmgPer: 1,
              text: "Deal {d} damage." },
  foilward:  { name: "Foilflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🌟", target: "self",
              blk: 6, blkU: 9, foilflow: true, foilflowBlkPer: 1,
              text: "Gain {b} Block." },
  foilvenom: { name: "Foilflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🌟", target: "enemy",
              poison: 3, poisonU: 5, foilflow: true, foilflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  foilstep:  { name: "Foilflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🌟", target: "self",
              draw: 1, foilflow: true, foilflowDrawAt: 4, foilflowEnergyAt: 8,
              text: "Draw 1 card." },
  foilsweep: { name: "Foilflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🌟", target: "all",
              dmg: 5, dmgU: 7, foilflow: true, foilflowDmgPer: 2, foilflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  foilheart: { name: "Foilflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              foilflow: true, foilflowPower: 1,
              text: "Whenever you play a Foilflow talisman after playing 2 or more foil talismans this run, draw 1 card and gain 4 Block." },
  // ---- runeflow talismans: the seal
  //      already played is a weapon. Their
  //      second line grows with the
  //      enchanted talismans truly played
  //      this run — 2 Runeflow steps per
  //      enchanted talisman, up to 8. Only
  //      an enchanted talisman truly played
  //      writes it: enchanted paper merely
  //      standing in hand, deck or
  //      sideboard, an unenchanted play and
  //      an ephemeral mirror copy of
  //      enchanted paper write nothing
  //      here. Enchflow reads the sealing
  //      by your own hand; Runeflow reads
  //      the playing itself, however the
  //      seal arrived. An enchanted
  //      Runeflow Sweep or Heart feeds the
  //      next talisman, never itself.
  runeblade: { name: "Runeflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🔮", target: "enemy",
              dmg: 6, dmgU: 9, runeflow: true, runeflowDmgPer: 1,
              text: "Deal {d} damage." },
  runeward:  { name: "Runeflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🔮", target: "self",
              blk: 6, blkU: 9, runeflow: true, runeflowBlkPer: 1,
              text: "Gain {b} Block." },
  runetoxin: { name: "Runeflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🔮", target: "enemy",
              poison: 3, poisonU: 5, runeflow: true, runeflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  runestep:  { name: "Runeflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🔮", target: "self",
              draw: 1, runeflow: true, runeflowDrawAt: 4, runeflowEnergyAt: 8,
              text: "Draw 1 card." },
  runesweep: { name: "Runeflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🔮", target: "all",
              dmg: 5, dmgU: 7, runeflow: true, runeflowDmgPer: 2, runeflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  runeheart: { name: "Runeflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              runeflow: true, runeflowPower: 1,
              text: "Whenever you play a Runeflow talisman after playing 2 or more enchanted talismans this run, draw 1 card and gain 4 Block." },
  // ---- pathflow talismans: the road
  //      already walked is a weapon.
  //      Their second line grows with
  //      the branched talismans truly
  //      played this run — 2 Pathflow
  //      steps per branched talisman,
  //      up to 8. Only a branched
  //      talisman truly played writes
  //      it: branched paper merely
  //      standing in hand, deck or
  //      sideboard, an unbranched play
  //      and an ephemeral mirror copy
  //      of branched paper write
  //      nothing here. Branchflow reads
  //      the forking by your own hand;
  //      Pathflow reads the walking
  //      itself, whichever road was
  //      taken. A branched Pathflow
  //      Sweep or Heart feeds the next
  //      talisman, never itself.
  pathblade: { name: "Pathflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🛤️", target: "enemy",
              dmg: 6, dmgU: 9, pathflow: true, pathflowDmgPer: 1,
              text: "Deal {d} damage." },
  pathward:  { name: "Pathflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🛤️", target: "self",
              blk: 6, blkU: 9, pathflow: true, pathflowBlkPer: 1,
              text: "Gain {b} Block." },
  pathtoxin: { name: "Pathflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🛤️", target: "enemy",
              poison: 3, poisonU: 5, pathflow: true, pathflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  pathstep:  { name: "Pathflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🛤️", target: "self",
              draw: 1, pathflow: true, pathflowDrawAt: 4, pathflowEnergyAt: 8,
              text: "Draw 1 card." },
  pathsweep: { name: "Pathflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🛤️", target: "all",
              dmg: 5, dmgU: 7, pathflow: true, pathflowDmgPer: 2, pathflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  pathheart: { name: "Pathflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              pathflow: true, pathflowPower: 1,
              text: "Whenever you play a Pathflow talisman after playing 2 or more branched talismans this run, draw 1 card and gain 4 Block." },
  // Apexflow: the evolved form
  // already played is a weapon.
  // Six talismans whose Apexflow
  // line grows with the evolved
  // talismans truly played this
  // run — 2 Apexflow steps per
  // evolved talisman, counted up
  // to 8. Only an evolved talisman
  // truly played writes the
  // ledger: evolved paper merely
  // standing in hand, deck or
  // sideboard, an unevolved play
  // and an ephemeral mirror copy
  // of evolved paper write nothing
  // here. Evoflow reads the
  // evolving by your own hand;
  // Apexflow reads the playing
  // itself, whichever form was
  // taken. An evolved Apexflow
  // Sweep or Heart feeds the next
  // talisman, never itself.
  apexblade: { name: "Apexflow Blade", cost: 1, type: "attack", rarity: "common", icon: "⛰️", target: "enemy",
              dmg: 6, dmgU: 9, apexflow: true, apexflowDmgPer: 1,
              text: "Deal {d} damage." },
  apexward:  { name: "Apexflow Ward", cost: 1, type: "skill", rarity: "common", icon: "⛰️", target: "self",
              blk: 6, blkU: 9, apexflow: true, apexflowBlkPer: 1,
              text: "Gain {b} Block." },
  apextoxin: { name: "Apexflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "⛰️", target: "enemy",
              poison: 3, poisonU: 5, apexflow: true, apexflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  apexstep:  { name: "Apexflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "⛰️", target: "self",
              draw: 1, apexflow: true, apexflowDrawAt: 4, apexflowEnergyAt: 8,
              text: "Draw 1 card." },
  apexsweep: { name: "Apexflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "⛰️", target: "all",
              dmg: 5, dmgU: 7, apexflow: true, apexflowDmgPer: 2, apexflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  apexheart: { name: "Apexflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              apexflow: true, apexflowPower: 1,
              text: "Whenever you play an Apexflow talisman after playing 2 or more evolved talismans this run, draw 1 card and gain 4 Block." },
  // Flipflow: the turned face
  // already played is a weapon.
  // Six talismans whose Flipflow
  // line grows with the back faces
  // of two-faced talismans truly
  // played this run — 2 Flipflow
  // steps per back face, counted
  // up to 8. Only a back face
  // truly played writes the
  // ledger: a back face merely
  // standing in hand, deck or
  // sideboard, a front-face play
  // and an ephemeral mirror copy
  // of a back face write nothing
  // here. The two-faced talisman
  // reads the turning; Flipflow
  // reads the turned face played
  // itself. A Flipflow Sweep or
  // Heart feeds the next
  // talisman, never itself.
  flipblade: { name: "Flipflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🪙", target: "enemy",
              dmg: 6, dmgU: 9, flipflow: true, flipflowDmgPer: 1,
              text: "Deal {d} damage." },
  flipward:  { name: "Flipflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🪙", target: "self",
              blk: 6, blkU: 9, flipflow: true, flipflowBlkPer: 1,
              text: "Gain {b} Block." },
  fliptoxin: { name: "Flipflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🪙", target: "enemy",
              poison: 3, poisonU: 5, flipflow: true, flipflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  flipstep:  { name: "Flipflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🪙", target: "self",
              draw: 1, flipflow: true, flipflowDrawAt: 4, flipflowEnergyAt: 8,
              text: "Draw 1 card." },
  flipsweep: { name: "Flipflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🪙", target: "all",
              dmg: 5, dmgU: 7, flipflow: true, flipflowDmgPer: 2, flipflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  flipheart: { name: "Flipflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              flipflow: true, flipflowPower: 1,
              text: "Whenever you play a Flipflow talisman after playing 2 or more back faces of two-faced talismans this run, draw 1 card and gain 4 Block." },
  // ---- Scriptflow: the inscribed
  // talisman already played is a
  // weapon. Inkflow reads the
  // writing; Scriptflow reads the
  // authored paper played itself.
  // A Scriptflow Sweep or Heart
  // feeds the next talisman,
  // never itself. ----
  scriptblade: { name: "Scriptflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🖋️", target: "enemy",
              dmg: 6, dmgU: 9, scriptflow: true, scriptflowDmgPer: 1,
              text: "Deal {d} damage." },
  scriptward:  { name: "Scriptflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🖋️", target: "self",
              blk: 6, blkU: 9, scriptflow: true, scriptflowBlkPer: 1,
              text: "Gain {b} Block." },
  scripttoxin: { name: "Scriptflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🖋️", target: "enemy",
              poison: 3, poisonU: 5, scriptflow: true, scriptflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  scriptstep:  { name: "Scriptflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🖋️", target: "self",
              draw: 1, scriptflow: true, scriptflowDrawAt: 4, scriptflowEnergyAt: 8,
              text: "Draw 1 card." },
  scriptsweep: { name: "Scriptflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🖋️", target: "all",
              dmg: 5, dmgU: 7, scriptflow: true, scriptflowDmgPer: 2, scriptflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  scriptheart: { name: "Scriptflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              scriptflow: true, scriptflowPower: 1,
              text: "Whenever you play a Scriptflow talisman after playing 2 or more inscribed talismans this run, draw 1 card and gain 4 Block." },
  // ---- Oathflow: the vow talisman
  // already played is a weapon.
  // Vowflow reads the keeping;
  // Oathflow reads the sworn
  // paper played itself. An
  // Oathflow Sweep or Heart feeds
  // the next talisman, never
  // itself. ----
  oathblade: { name: "Oathflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🤞", target: "enemy",
              dmg: 6, dmgU: 9, oathflow: true, oathflowDmgPer: 1,
              text: "Deal {d} damage." },
  oathward:  { name: "Oathflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🤞", target: "self",
              blk: 6, blkU: 9, oathflow: true, oathflowBlkPer: 1,
              text: "Gain {b} Block." },
  oathtoxin: { name: "Oathflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🤞", target: "enemy",
              poison: 3, poisonU: 5, oathflow: true, oathflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  oathstep:  { name: "Oathflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🤞", target: "self",
              draw: 1, oathflow: true, oathflowDrawAt: 4, oathflowEnergyAt: 8,
              text: "Draw 1 card." },
  oathsweep: { name: "Oathflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🤞", target: "all",
              dmg: 5, dmgU: 7, oathflow: true, oathflowDmgPer: 2, oathflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  oathheart: { name: "Oathflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              oathflow: true, oathflowPower: 1,
              text: "Whenever you play an Oathflow talisman after playing 2 or more vow talismans this run, draw 1 card and gain 4 Block." },
  // ---- Rentflow: the rented
  // talisman already played is a
  // weapon. Leaseflow reads the
  // signing; Rentflow reads the
  // borrowed paper played itself.
  // A Rentflow Sweep or Heart
  // feeds the next talisman,
  // never itself. ----
  rentblade: { name: "Rentflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🧾", target: "enemy",
              dmg: 6, dmgU: 9, rentflow: true, rentflowDmgPer: 1,
              text: "Deal {d} damage." },
  rentward:  { name: "Rentflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🧾", target: "self",
              blk: 6, blkU: 9, rentflow: true, rentflowBlkPer: 1,
              text: "Gain {b} Block." },
  renttoxin: { name: "Rentflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🧾", target: "enemy",
              poison: 3, poisonU: 5, rentflow: true, rentflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  rentstep:  { name: "Rentflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🧾", target: "self",
              draw: 1, rentflow: true, rentflowDrawAt: 4, rentflowEnergyAt: 8,
              text: "Draw 1 card." },
  rentsweep: { name: "Rentflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🧾", target: "all",
              dmg: 5, dmgU: 7, rentflow: true, rentflowDmgPer: 2, rentflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  rentheart: { name: "Rentflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              rentflow: true, rentflowPower: 1,
              text: "Whenever you play a Rentflow talisman after playing 2 or more rented talismans this run, draw 1 card and gain 4 Block." },
  // ---- Vetflow: the veteran
  // talisman already played is a
  // weapon. Seasoned reads the
  // mastery tiers standing;
  // Vetflow reads the inscribed
  // paper played itself. A
  // Vetflow Sweep or Heart feeds
  // the next talisman, never
  // itself. ----
  vetblade: { name: "Vetflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🎖️", target: "enemy",
              dmg: 6, dmgU: 9, vetflow: true, vetflowDmgPer: 1,
              text: "Deal {d} damage." },
  vetward:  { name: "Vetflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🎖️", target: "self",
              blk: 6, blkU: 9, vetflow: true, vetflowBlkPer: 1,
              text: "Gain {b} Block." },
  vettoxin: { name: "Vetflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🎖️", target: "enemy",
              poison: 3, poisonU: 5, vetflow: true, vetflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  vetstep:  { name: "Vetflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🎖️", target: "self",
              draw: 1, vetflow: true, vetflowDrawAt: 4, vetflowEnergyAt: 8,
              text: "Draw 1 card." },
  vetsweep: { name: "Vetflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🎖️", target: "all",
              dmg: 5, dmgU: 7, vetflow: true, vetflowDmgPer: 2, vetflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  vetheart: { name: "Vetflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              vetflow: true, vetflowPower: 1,
              text: "Whenever you play a Vetflow talisman after playing 2 or more veteran talismans this run, draw 1 card and gain 4 Block." },
  // ---- Schoolflow: the school
  // resonance already woken is a
  // weapon. Prism reads the
  // schools standing in the deck;
  // Schoolflow reads the waking
  // itself at the combat door. A
  // Schoolflow Sweep or Heart
  // feeds the next talisman,
  // never itself. ----
  schoolblade: { name: "Schoolflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🎼", target: "enemy",
              dmg: 6, dmgU: 9, schoolflow: true, schoolflowDmgPer: 1,
              text: "Deal {d} damage." },
  schoolward:  { name: "Schoolflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🎼", target: "self",
              blk: 6, blkU: 9, schoolflow: true, schoolflowBlkPer: 1,
              text: "Gain {b} Block." },
  schooltoxin: { name: "Schoolflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🎼", target: "enemy",
              poison: 3, poisonU: 5, schoolflow: true, schoolflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  schoolstep:  { name: "Schoolflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🎼", target: "self",
              draw: 1, schoolflow: true, schoolflowDrawAt: 4, schoolflowEnergyAt: 8,
              text: "Draw 1 card." },
  schoolsweep: { name: "Schoolflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🎼", target: "all",
              dmg: 5, dmgU: 7, schoolflow: true, schoolflowDmgPer: 2, schoolflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  schoolheart: { name: "Schoolflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              schoolflow: true, schoolflowPower: 1,
              text: "Whenever you play a Schoolflow talisman after a school resonance has woken 2 or more times this run, draw 1 card and gain 4 Block." },
  // ---- Setflow: the relic set
  // resonance already woken is a
  // weapon. Cabinet reads the
  // relics standing on the shelf;
  // Setflow reads the family
  // waking itself at the combat
  // door. A Setflow Sweep or
  // Heart feeds the next
  // talisman, never itself. ----
  setblade: { name: "Setflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🧩", target: "enemy",
              dmg: 6, dmgU: 9, setflow: true, setflowDmgPer: 1,
              text: "Deal {d} damage." },
  setward:  { name: "Setflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🧩", target: "self",
              blk: 6, blkU: 9, setflow: true, setflowBlkPer: 1,
              text: "Gain {b} Block." },
  settoxin: { name: "Setflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🧩", target: "enemy",
              poison: 3, poisonU: 5, setflow: true, setflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  setstep:  { name: "Setflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🧩", target: "self",
              draw: 1, setflow: true, setflowDrawAt: 4, setflowEnergyAt: 8,
              text: "Draw 1 card." },
  setsweep: { name: "Setflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🧩", target: "all",
              dmg: 5, dmgU: 7, setflow: true, setflowDmgPer: 2, setflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  setheart: { name: "Setflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              setflow: true, setflowPower: 1,
              text: "Whenever you play a Setflow talisman after a relic set resonance has woken 2 or more times this run, draw 1 card and gain 4 Block." },
  // ---- Pairflow: the fused pair
  // already hummed is a weapon.
  // Weldflow reads the welding;
  // Pairflow reads each fused
  // pair humming at the combat
  // door. A Pairflow Sweep or
  // Heart feeds the next
  // talisman, never itself. ----
  pairblade: { name: "Pairflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🔗", target: "enemy",
              dmg: 6, dmgU: 9, pairflow: true, pairflowDmgPer: 1,
              text: "Deal {d} damage." },
  pairward:  { name: "Pairflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🔗", target: "self",
              blk: 6, blkU: 9, pairflow: true, pairflowBlkPer: 1,
              text: "Gain {b} Block." },
  pairtoxin: { name: "Pairflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🔗", target: "enemy",
              poison: 3, poisonU: 5, pairflow: true, pairflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  pairstep:  { name: "Pairflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🔗", target: "self",
              draw: 1, pairflow: true, pairflowDrawAt: 4, pairflowEnergyAt: 8,
              text: "Draw 1 card." },
  pairsweep: { name: "Pairflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🔗", target: "all",
              dmg: 5, dmgU: 7, pairflow: true, pairflowDmgPer: 2, pairflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  pairheart: { name: "Pairflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              pairflow: true, pairflowPower: 1,
              text: "Whenever you play a Pairflow talisman after fused relic pairs have hummed 2 or more times this run, draw 1 card and gain 4 Block." },
  // ---- Throneflow: the boss relic
  // already woken is a weapon.
  // Relicflow reads the gaining;
  // Throneflow reads each boss
  // relic carried through the
  // combat door truly waking,
  // price and all. A Throneflow
  // Sweep or Heart feeds the
  // next talisman, never itself.
  throneblade: { name: "Throneflow Blade", cost: 1, type: "attack", rarity: "common", icon: "👑", target: "enemy",
              dmg: 6, dmgU: 9, throneflow: true, throneflowDmgPer: 1,
              text: "Deal {d} damage." },
  throneward:  { name: "Throneflow Ward", cost: 1, type: "skill", rarity: "common", icon: "👑", target: "self",
              blk: 6, blkU: 9, throneflow: true, throneflowBlkPer: 1,
              text: "Gain {b} Block." },
  thronetoxin: { name: "Throneflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "👑", target: "enemy",
              poison: 3, poisonU: 5, throneflow: true, throneflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  thronestep:  { name: "Throneflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "👑", target: "self",
              draw: 1, throneflow: true, throneflowDrawAt: 4, throneflowEnergyAt: 8,
              text: "Draw 1 card." },
  thronesweep: { name: "Throneflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "👑", target: "all",
              dmg: 5, dmgU: 7, throneflow: true, throneflowDmgPer: 2, throneflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  throneheart: { name: "Throneflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              throneflow: true, throneflowPower: 1,
              text: "Whenever you play a Throneflow talisman after boss relics have woken 2 or more times this run, draw 1 card and gain 4 Block." },
  // ---- Affixflow: the curse-mark
  // already faced is a weapon.
  // Crownflow reads the crowned
  // victory; Affixflow reads each
  // distinct elite curse-mark
  // truly faced at the combat
  // door. A mark merely scouted
  // on the map, the same mark
  // faced again and an unmarked
  // spirit write nothing. An
  // Affixflow Sweep or Heart
  // feeds the next talisman,
  // never itself.
  affixblade: { name: "Affixflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🧿", target: "enemy",
              dmg: 6, dmgU: 9, affixflow: true, affixflowDmgPer: 1,
              text: "Deal {d} damage." },
  affixward:  { name: "Affixflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🧿", target: "self",
              blk: 6, blkU: 9, affixflow: true, affixflowBlkPer: 1,
              text: "Gain {b} Block." },
  affixtoxin: { name: "Affixflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🧿", target: "enemy",
              poison: 3, poisonU: 5, affixflow: true, affixflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  affixstep:  { name: "Affixflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🧿", target: "self",
              draw: 1, affixflow: true, affixflowDrawAt: 4, affixflowEnergyAt: 8,
              text: "Draw 1 card." },
  affixsweep: { name: "Affixflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🧿", target: "all",
              dmg: 5, dmgU: 7, affixflow: true, affixflowDmgPer: 2, affixflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  affixheart: { name: "Affixflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              affixflow: true, affixflowPower: 1,
              text: "Whenever you play an Affixflow talisman after 2 or more distinct curse-marks have been faced this run, draw 1 card and gain 4 Block." },
  // ---- Terrainflow: the ground
  // already stood on is a weapon.
  // Altitude reads the height;
  // Terrainflow reads each
  // distinct feng-shui terrain
  // truly fought on this run.
  // A terrain merely scouted on
  // the map, the same ground
  // fought on again and a room
  // merely passed through write
  // nothing. A Terrainflow Sweep
  // or Heart feeds the next
  // talisman, never itself.
  terrblade: { name: "Terrainflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🧭", target: "enemy",
              dmg: 6, dmgU: 9, terrainflow: true, terrainflowDmgPer: 1,
              text: "Deal {d} damage." },
  terrward:  { name: "Terrainflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🧭", target: "self",
              blk: 6, blkU: 9, terrainflow: true, terrainflowBlkPer: 1,
              text: "Gain {b} Block." },
  terrtoxin: { name: "Terrainflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🧭", target: "enemy",
              poison: 3, poisonU: 5, terrainflow: true, terrainflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  terrstep:  { name: "Terrainflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🧭", target: "self",
              draw: 1, terrainflow: true, terrainflowDrawAt: 4, terrainflowEnergyAt: 8,
              text: "Draw 1 card." },
  terrsweep: { name: "Terrainflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🧭", target: "all",
              dmg: 5, dmgU: 7, terrainflow: true, terrainflowDmgPer: 2, terrainflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  terrheart: { name: "Terrainflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              terrainflow: true, terrainflowPower: 1,
              text: "Whenever you play a Terrainflow talisman after 2 or more distinct terrains have been fought on this run, draw 1 card and gain 4 Block." },
  // Weatherflow: the sky already
  // weathered is a weapon. Each
  // distinct tower weather truly
  // fought under this run is
  // 3 Weatherflow steps, counted
  // up to 8 — Rain Veil, Bell
  // Toll and Blood Moon, one
  // entry per sky per run. Only
  // a combat truly fought under
  // that sky writes it: a weather
  // merely scouted ahead, the
  // same sky fought under again
  // and a room merely passed
  // through write nothing. A
  // Weatherflow Sweep or Heart
  // feeds the next talisman,
  // never itself.
  skyblade: { name: "Weatherflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🌦️", target: "enemy",
              dmg: 6, dmgU: 9, weatherflow: true, weatherflowDmgPer: 1,
              text: "Deal {d} damage." },
  skyward:  { name: "Weatherflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🌦️", target: "self",
              blk: 6, blkU: 9, weatherflow: true, weatherflowBlkPer: 1,
              text: "Gain {b} Block." },
  skytoxin: { name: "Weatherflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🌦️", target: "enemy",
              poison: 3, poisonU: 5, weatherflow: true, weatherflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  skystep:  { name: "Weatherflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🌦️", target: "self",
              draw: 1, weatherflow: true, weatherflowDrawAt: 4, weatherflowEnergyAt: 8,
              text: "Draw 1 card." },
  skysweep: { name: "Weatherflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🌦️", target: "all",
              dmg: 5, dmgU: 7, weatherflow: true, weatherflowDmgPer: 2, weatherflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  skyheart: { name: "Weatherflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              weatherflow: true, weatherflowPower: 1,
              text: "Whenever you play a Weatherflow talisman after 2 or more distinct tower weathers have been fought under this run, draw 1 card and gain 4 Block." },
  // Roomflow: every kind of room
  // truly entered is a weapon —
  // battle, elite, event, shop,
  // rest, treasure, altar, secret,
  // warden and boss, one entry
  // per kind per run. Only
  // enterNode writes it: a room
  // kind merely scouted on the
  // map, the same kind entered
  // again and a floor leapt over
  // by the secret stair write
  // nothing. Roadflow counts the
  // rooms walked; Roomflow reads
  // how many kinds of door the
  // climb has truly opened.
  doorblade: { name: "Roomflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🚪", target: "enemy",
              dmg: 6, dmgU: 9, roomflow: true, roomflowDmgPer: 1,
              text: "Deal {d} damage." },
  doorward:  { name: "Roomflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🚪", target: "self",
              blk: 6, blkU: 9, roomflow: true, roomflowBlkPer: 1,
              text: "Gain {b} Block." },
  doortoxin: { name: "Roomflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🚪", target: "enemy",
              poison: 3, poisonU: 5, roomflow: true, roomflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  doorstep:  { name: "Roomflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🚪", target: "self",
              draw: 1, roomflow: true, roomflowDrawAt: 4, roomflowEnergyAt: 8,
              text: "Draw 1 card." },
  doorsweep: { name: "Roomflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🚪", target: "all",
              dmg: 5, dmgU: 7, roomflow: true, roomflowDmgPer: 2, roomflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  doorheart: { name: "Roomflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              roomflow: true, roomflowPower: 1,
              text: "Whenever you play a Roomflow talisman after 4 or more distinct kinds of room have been entered this run, draw 1 card and gain 4 Block." },
  // Ghostflow: every kind of ghost
  // truly faced is a weapon — doll,
  // bride, monk, spider, opera, twin,
  // moth, guardian, masks, collector,
  // mimic, fallen, warden and keeper,
  // one entry per kind per run. Only
  // startCombat writes it, from the
  // spirits truly standing behind
  // the door: a kind merely scouted
  // on the map and the same kind
  // faced again write nothing.
  // Tallyflow counts the banished;
  // Ghostflow reads how many kinds
  // of ghost the climb has met.
  ghostblade: { name: "Ghostflow Blade", cost: 1, type: "attack", rarity: "common", icon: "👻", target: "enemy",
              dmg: 6, dmgU: 9, ghostflow: true, ghostflowDmgPer: 1,
              text: "Deal {d} damage." },
  ghostward:  { name: "Ghostflow Ward", cost: 1, type: "skill", rarity: "common", icon: "👻", target: "self",
              blk: 6, blkU: 9, ghostflow: true, ghostflowBlkPer: 1,
              text: "Gain {b} Block." },
  ghosttoxin: { name: "Ghostflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "👻", target: "enemy",
              poison: 3, poisonU: 5, ghostflow: true, ghostflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  ghoststep:  { name: "Ghostflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "👻", target: "self",
              draw: 1, ghostflow: true, ghostflowDrawAt: 4, ghostflowEnergyAt: 8,
              text: "Draw 1 card." },
  ghostsweep: { name: "Ghostflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "👻", target: "all",
              dmg: 5, dmgU: 7, ghostflow: true, ghostflowDmgPer: 2, ghostflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  ghostheart: { name: "Ghostflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              ghostflow: true, ghostflowPower: 1,
              text: "Whenever you play a Ghostflow talisman after 4 or more distinct kinds of ghost have been faced this run, draw 1 card and gain 4 Block." },
  // Tasteflow: every flavour truly
  // drunk is a weapon — crimson,
  // storm, ironbark, cinder, widow,
  // tiger, moon and funeral oil,
  // one entry per kind per run.
  // Only usePotion writes it, when
  // the bottle truly goes down (a
  // Grand Elixir writes both its
  // flavours): a bottle merely
  // belted, brewed or bought, and
  // the same flavour drunk again,
  // write nothing. Quaff counts
  // bottles; Tasteflow reads how
  // many flavours the climb has
  // actually tasted.
  tasteblade: { name: "Tasteflow Blade", cost: 1, type: "attack", rarity: "common", icon: "👅", target: "enemy",
              dmg: 6, dmgU: 9, tasteflow: true, tasteflowDmgPer: 1,
              text: "Deal {d} damage." },
  tasteward:  { name: "Tasteflow Ward", cost: 1, type: "skill", rarity: "common", icon: "👅", target: "self",
              blk: 6, blkU: 9, tasteflow: true, tasteflowBlkPer: 1,
              text: "Gain {b} Block." },
  tastetoxin: { name: "Tasteflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "👅", target: "enemy",
              poison: 3, poisonU: 5, tasteflow: true, tasteflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  tastestep:  { name: "Tasteflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "👅", target: "self",
              draw: 1, tasteflow: true, tasteflowDrawAt: 4, tasteflowEnergyAt: 8,
              text: "Draw 1 card." },
  tastesweep: { name: "Tasteflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "👅", target: "all",
              dmg: 5, dmgU: 7, tasteflow: true, tasteflowDmgPer: 2, tasteflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  tasteheart: { name: "Tasteflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              tasteflow: true, tasteflowPower: 1,
              text: "Whenever you play a Tasteflow talisman after 4 or more distinct flavours have been drunk this run, draw 1 card and gain 4 Block." },
  // Techflow: every lantern-oil
  // technique truly worked is a
  // weapon — 3 Techflow steps per
  // distinct technique (Rekindle,
  // Brighten, Ward) truly spent
  // oil on this run, up to 8, one
  // entry per technique per run.
  // Only spendOil writes it, when
  // the bottle truly burns: oil
  // merely held or gained, a
  // technique already worked this
  // combat pressed again, and the
  // same technique worked in a
  // later combat write nothing.
  // Oilflow counts bottles; Techflow
  // reads how many techniques the
  // climb has actually mastered.
  techblade: { name: "Techflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🔧", target: "enemy",
              dmg: 6, dmgU: 9, techflow: true, techflowDmgPer: 1,
              text: "Deal {d} damage." },
  techward:  { name: "Techflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🔧", target: "self",
              blk: 6, blkU: 9, techflow: true, techflowBlkPer: 1,
              text: "Gain {b} Block." },
  techtoxin: { name: "Techflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🔧", target: "enemy",
              poison: 3, poisonU: 5, techflow: true, techflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  techstep:  { name: "Techflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🔧", target: "self",
              draw: 1, techflow: true, techflowDrawAt: 3, techflowEnergyAt: 6,
              text: "Draw 1 card." },
  techsweep: { name: "Techflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🔧", target: "all",
              dmg: 5, dmgU: 7, techflow: true, techflowDmgPer: 2, techflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  techheart: { name: "Techflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              techflow: true, techflowPower: 1,
              text: "Whenever you play a Techflow talisman after 2 or more distinct lantern-oil techniques have been worked this run, draw 1 card and gain 4 Block." },
  // Kindflow: every distinct relic
  // art truly unleashed is a weapon
  // — 1 Kindflow step per distinct
  // relic art truly spent this run,
  // up to 8, one entry per art per
  // run. Only useRelicActive writes
  // it, when the art truly leaves
  // the rack: an art merely ready,
  // cooling or carried, and the same
  // art unleashed again in a later
  // combat write nothing. Artflow
  // counts unleashings this combat;
  // Kindflow reads how many kinds
  // of art the climb has shown.
  kindblade: { name: "Kindflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🪭", target: "enemy",
              dmg: 6, dmgU: 9, kindflow: true, kindflowDmgPer: 1,
              text: "Deal {d} damage." },
  kindward:  { name: "Kindflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🪭", target: "self",
              blk: 6, blkU: 9, kindflow: true, kindflowBlkPer: 1,
              text: "Gain {b} Block." },
  kindtoxin: { name: "Kindflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🪭", target: "enemy",
              poison: 3, poisonU: 5, kindflow: true, kindflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  kindstep:  { name: "Kindflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🪭", target: "self",
              draw: 1, kindflow: true, kindflowDrawAt: 4, kindflowEnergyAt: 8,
              text: "Draw 1 card." },
  kindsweep: { name: "Kindflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🪭", target: "all",
              dmg: 5, dmgU: 7, kindflow: true, kindflowDmgPer: 2, kindflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  kindheart: { name: "Kindflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              kindflow: true, kindflowPower: 1,
              text: "Whenever you play a Kindflow talisman after 4 or more distinct relic arts have been unleashed this run, draw 1 card and gain 4 Block." },
  // Spectrumflow: every distinct
  // school truly played is a weapon
  // — 2 Spectrumflow steps per
  // distinct school truly played
  // this run, up to 8, one entry
  // per school per run. Only a
  // talisman truly played writes
  // its school: a school merely
  // drafted, cased or standing in
  // deck or hand, a school-less
  // basic, an ephemeral mirror
  // copy and the same school
  // played again write nothing.
  // Prism reads the schools
  // standing in the deck and
  // Harmony the schools sung this
  // combat; Spectrumflow reads
  // the schools the climb has
  // truly sounded, against the
  // pull to commit to one.
  specblade: { name: "Spectrumflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🌈", target: "enemy",
              dmg: 6, dmgU: 9, spectrumflow: true, spectrumflowDmgPer: 1,
              text: "Deal {d} damage." },
  specward:  { name: "Spectrumflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🌈", target: "self",
              blk: 6, blkU: 9, spectrumflow: true, spectrumflowBlkPer: 1,
              text: "Gain {b} Block." },
  spectoxin: { name: "Spectrumflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🌈", target: "enemy",
              poison: 3, poisonU: 5, spectrumflow: true, spectrumflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  specstep:  { name: "Spectrumflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🌈", target: "self",
              draw: 1, spectrumflow: true, spectrumflowDrawAt: 4, spectrumflowEnergyAt: 8,
              text: "Draw 1 card." },
  specsweep: { name: "Spectrumflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🌈", target: "all",
              dmg: 5, dmgU: 7, spectrumflow: true, spectrumflowDmgPer: 2, spectrumflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  specheart: { name: "Spectrumflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              spectrumflow: true, spectrumflowPower: 1,
              text: "Whenever you play a Spectrumflow talisman after 2 or more distinct schools have been played this run, draw 1 card and gain 4 Block." },
  // Sigilflow: every distinct mark
  // truly laid on a ghost is a
  // weapon — 2 Sigilflow steps per
  // distinct mark (Poison, Burn,
  // Weak, Vulnerable) truly inflicted
  // this run, up to 8, one entry
  // per mark per run. Only a mark
  // laid through its true door
  // writes it: a mark merely
  // standing on a ghost, written
  // straight on by terrain or an
  // opening note, and the same mark
  // laid again write nothing.
  // Affliction reads the ghosts
  // marked this combat; Sigilflow
  // reads the marks the climb has
  // truly laid, against the pull
  // to deepen one mark alone.
  sigilblade: { name: "Sigilflow Blade", cost: 1, type: "attack", rarity: "common", icon: "✴️", target: "enemy",
              dmg: 6, dmgU: 9, sigilflow: true, sigilflowDmgPer: 1,
              text: "Deal {d} damage." },
  sigilward:  { name: "Sigilflow Ward", cost: 1, type: "skill", rarity: "common", icon: "✴️", target: "self",
              blk: 6, blkU: 9, sigilflow: true, sigilflowBlkPer: 1,
              text: "Gain {b} Block." },
  sigiltoxin: { name: "Sigilflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "✴️", target: "enemy",
              poison: 3, poisonU: 5, sigilflow: true, sigilflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  sigilstep:  { name: "Sigilflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "✴️", target: "self",
              draw: 1, sigilflow: true, sigilflowDrawAt: 4, sigilflowEnergyAt: 8,
              text: "Draw 1 card." },
  sigilsweep: { name: "Sigilflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "✴️", target: "all",
              dmg: 5, dmgU: 7, sigilflow: true, sigilflowDmgPer: 2, sigilflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  sigilheart: { name: "Sigilflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              sigilflow: true, sigilflowPower: 1,
              text: "Whenever you play a Sigilflow talisman after 2 or more distinct marks have been laid this run, draw 1 card and gain 4 Block." },
  // Menagerieflow: every distinct
  // servant kind truly brought to
  // the fight is a weapon — 2
  // Menagerieflow steps per kind
  // (Paper Crane, Stone Lion, Ink
  // Serpent, bound soul) truly
  // folded or bound this run, up
  // to 8, one entry per kind per
  // run. Only folding through
  // summonCompanion or binding a
  // bottled soul writes it: the
  // household already standing at
  // the fight's opening, a servant
  // merely acting, and the same
  // kind folded again write
  // nothing. Household reads the
  // servants standing; Summonflow
  // counts foldings; Menagerieflow
  // reads the kinds kept, against
  // empowering one beast alone.
  beastblade: { name: "Menagerieflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🐾", target: "enemy",
              dmg: 6, dmgU: 9, menagerieflow: true, menagerieflowDmgPer: 1,
              text: "Deal {d} damage." },
  beastward:  { name: "Menagerieflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🐾", target: "self",
              blk: 6, blkU: 9, menagerieflow: true, menagerieflowBlkPer: 1,
              text: "Gain {b} Block." },
  beasttoxin: { name: "Menagerieflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🐾", target: "enemy",
              poison: 3, poisonU: 5, menagerieflow: true, menagerieflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  beaststep:  { name: "Menagerieflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🐾", target: "self",
              draw: 1, menagerieflow: true, menagerieflowDrawAt: 4, menagerieflowEnergyAt: 8,
              text: "Draw 1 card." },
  beastsweep: { name: "Menagerieflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🐾", target: "all",
              dmg: 5, dmgU: 7, menagerieflow: true, menagerieflowDmgPer: 2, menagerieflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  beastheart: { name: "Menagerieflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              menagerieflow: true, menagerieflowPower: 1,
              text: "Whenever you play a Menagerieflow talisman after 2 or more distinct servant kinds have been kept this run, draw 1 card and gain 4 Block." },
  // Loreflow: every distinct strange
  // tale truly answered is a weapon
  // — 2 Loreflow steps per kind
  // (Shrine of Ashes, Paper Merchant,
  // Listening Well, Ghost Gambler)
  // truly answered this run, up to
  // 8, one entry per kind per run.
  // Only answering through the
  // eventPanel choice writes it: a
  // tale merely standing unanswered,
  // a story-arc chapter, and the
  // same tale answered again write
  // nothing. Eventflow counts
  // answers; Loreflow reads the
  // kinds heard, against answering
  // one tale alone.
  loreblade: { name: "Loreflow Blade", cost: 1, type: "attack", rarity: "common", icon: "📚", target: "enemy",
              dmg: 6, dmgU: 9, loreflow: true, loreflowDmgPer: 1,
              text: "Deal {d} damage." },
  loreward:  { name: "Loreflow Ward", cost: 1, type: "skill", rarity: "common", icon: "📚", target: "self",
              blk: 6, blkU: 9, loreflow: true, loreflowBlkPer: 1,
              text: "Gain {b} Block." },
  loretoxin: { name: "Loreflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "📚", target: "enemy",
              poison: 3, poisonU: 5, loreflow: true, loreflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  lorestep:  { name: "Loreflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "📚", target: "self",
              draw: 1, loreflow: true, loreflowDrawAt: 4, loreflowEnergyAt: 8,
              text: "Draw 1 card." },
  loresweep: { name: "Loreflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "📚", target: "all",
              dmg: 5, dmgU: 7, loreflow: true, loreflowDmgPer: 2, loreflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  loreheart: { name: "Loreflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              loreflow: true, loreflowPower: 1,
              text: "Whenever you play a Loreflow talisman after 2 or more distinct strange tales have been answered this run, draw 1 card and gain 4 Block." },
  // Sealkindflow: every distinct seal
  // truly pressed by your own hand
  // is a weapon — 2 Sealkindflow
  // steps per kind (Gilded, Swift,
  // Blood, Thorn, Echo, Ember)
  // truly sealed this run, up to 8,
  // one entry per kind per run.
  // Only the enchantPanel rune click
  // writes it: a seal merely riding
  // a talisman, a pre-enchanted
  // draft or forge gift, and the
  // same seal pressed again write
  // nothing. Enchflow counts seals
  // pressed; Sealkindflow reads the
  // kinds pressed, against pressing
  // one seal alone.
  sealkindblade: { name: "Sealkindflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🪬", target: "enemy",
              dmg: 6, dmgU: 9, sealkindflow: true, sealkindflowDmgPer: 1,
              text: "Deal {d} damage." },
  sealkindward:  { name: "Sealkindflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🪬", target: "self",
              blk: 6, blkU: 9, sealkindflow: true, sealkindflowBlkPer: 1,
              text: "Gain {b} Block." },
  sealkindtoxin: { name: "Sealkindflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🪬", target: "enemy",
              poison: 3, poisonU: 5, sealkindflow: true, sealkindflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  sealkindstep:  { name: "Sealkindflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🪬", target: "self",
              draw: 1, sealkindflow: true, sealkindflowDrawAt: 4, sealkindflowEnergyAt: 8,
              text: "Draw 1 card." },
  sealkindsweep: { name: "Sealkindflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🪬", target: "all",
              dmg: 5, dmgU: 7, sealkindflow: true, sealkindflowDmgPer: 2, sealkindflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  sealkindheart: { name: "Sealkindflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              sealkindflow: true, sealkindflowPower: 1,
              text: "Whenever you play a Sealkindflow talisman after 2 or more distinct seals have been pressed by your own hand this run, draw 1 card and gain 4 Block." },
  // Arcflow: every distinct tale
  // truly answered is a weapon —
  // 3 Arcflow steps per arc (the
  // Paper Crane Girl, the Drowned
  // Bell, the Other Climber)
  // truly answered this run, up
  // to 8, one entry per arc per
  // run. Only a storyPanel choice
  // truly made writes it: a tale
  // merely standing part-told, a
  // one-off event answered and
  // the same arc answered again
  // write nothing. Storyflow
  // counts chapters chosen;
  // Arcflow reads the arcs heard,
  // against living one tale alone.
  arcblade: { name: "Arcflow Blade", cost: 1, type: "attack", rarity: "common", icon: "📜", target: "enemy",
              dmg: 6, dmgU: 9, arcflow: true, arcflowDmgPer: 1,
              text: "Deal {d} damage." },
  arcward:  { name: "Arcflow Ward", cost: 1, type: "skill", rarity: "common", icon: "📜", target: "self",
              blk: 6, blkU: 9, arcflow: true, arcflowBlkPer: 1,
              text: "Gain {b} Block." },
  arctoxin: { name: "Arcflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "📜", target: "enemy",
              poison: 3, poisonU: 5, arcflow: true, arcflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  arcstep:  { name: "Arcflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "📜", target: "self",
              draw: 1, arcflow: true, arcflowDrawAt: 3, arcflowEnergyAt: 6,
              text: "Draw 1 card." },
  arcsweep: { name: "Arcflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "📜", target: "all",
              dmg: 5, dmgU: 7, arcflow: true, arcflowDmgPer: 2, arcflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  archeart: { name: "Arcflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              arcflow: true, arcflowPower: 1,
              text: "Whenever you play an Arcflow talisman after 2 or more distinct tales have been answered this run, draw 1 card and gain 4 Block." },
  // Costflow: every distinct printed
  // cost tier truly played is a
  // weapon — 2 Costflow steps per
  // tier (0, 1, 2, 3 or more, and
  // All-In X) truly played this
  // run, up to 8, one entry per
  // tier per run. Only truly
  // playing a talisman of that
  // tier writes it: a tier merely
  // standing in hand or deck, the
  // same tier played again and an
  // ephemeral mirror copy write
  // nothing. Furnace counts Energy
  // spent this turn; Costflow
  // reads the tiers climbed,
  // against living on one price.
  costblade: { name: "Costflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🪜", target: "enemy",
              dmg: 6, dmgU: 9, costflow: true, costflowDmgPer: 1,
              text: "Deal {d} damage." },
  costward:  { name: "Costflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🪜", target: "self",
              blk: 6, blkU: 9, costflow: true, costflowBlkPer: 1,
              text: "Gain {b} Block." },
  costtoxin: { name: "Costflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🪜", target: "enemy",
              poison: 3, poisonU: 5, costflow: true, costflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  coststep:  { name: "Costflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🪜", target: "self",
              draw: 1, costflow: true, costflowDrawAt: 4, costflowEnergyAt: 8,
              text: "Draw 1 card." },
  costsweep: { name: "Costflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🪜", target: "all",
              dmg: 5, dmgU: 7, costflow: true, costflowDmgPer: 2, costflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  costheart: { name: "Costflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              costflow: true, costflowPower: 1,
              text: "Whenever you play a Costflow talisman after 2 or more distinct cost tiers have been truly played this run, draw 1 card and gain 4 Block." },
  // Typeflow: every distinct card
  // type truly played is a
  // weapon — 3 Typeflow steps per
  // type (attack, skill and
  // power) truly played this run,
  // up to 8, one entry per type
  // per run. Only truly playing
  // a talisman of that type
  // writes it: a type merely
  // standing in hand or deck, the
  // same type played again and an
  // ephemeral mirror copy write
  // nothing. Trinity Rite reads
  // one combat's three types;
  // Typeflow reads the types
  // sounded this run, against
  // living on one kind alone.
  typeblade: { name: "Typeflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🔀", target: "enemy",
              dmg: 6, dmgU: 9, typeflow: true, typeflowDmgPer: 1,
              text: "Deal {d} damage." },
  typeward:  { name: "Typeflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🔀", target: "self",
              blk: 6, blkU: 9, typeflow: true, typeflowBlkPer: 1,
              text: "Gain {b} Block." },
  typetoxin: { name: "Typeflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🔀", target: "enemy",
              poison: 3, poisonU: 5, typeflow: true, typeflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  typestep:  { name: "Typeflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🔀", target: "self",
              draw: 1, typeflow: true, typeflowDrawAt: 3, typeflowEnergyAt: 6,
              text: "Draw 1 card." },
  typesweep: { name: "Typeflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🔀", target: "all",
              dmg: 5, dmgU: 7, typeflow: true, typeflowDmgPer: 2, typeflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  typeheart: { name: "Typeflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              typeflow: true, typeflowPower: 1,
              text: "Whenever you play a Typeflow talisman after 2 or more distinct card types have been truly played this run, draw 1 card and gain 4 Block." },
  // Tierflow: every distinct
  // rarity tier truly played is
  // a weapon — 3 Tierflow steps
  // per tier (common, uncommon
  // and rare) truly played this
  // run, up to 8, one entry per
  // tier per run. Only truly
  // playing a talisman of that
  // tier writes it: a tier merely
  // standing in hand or deck,
  // the same tier played again
  // and an ephemeral mirror copy
  // write nothing. Rareflow
  // counts rares truly played;
  // Tierflow reads the tiers
  // climbed this run, against
  // living on one tier alone.
  tierblade: { name: "Tierflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🥇", target: "enemy",
              dmg: 6, dmgU: 9, tierflow: true, tierflowDmgPer: 1,
              text: "Deal {d} damage." },
  tierward:  { name: "Tierflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🥇", target: "self",
              blk: 6, blkU: 9, tierflow: true, tierflowBlkPer: 1,
              text: "Gain {b} Block." },
  tiertoxin: { name: "Tierflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🥇", target: "enemy",
              poison: 3, poisonU: 5, tierflow: true, tierflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  tierstep:  { name: "Tierflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🥇", target: "self",
              draw: 1, tierflow: true, tierflowDrawAt: 3, tierflowEnergyAt: 6,
              text: "Draw 1 card." },
  tiersweep: { name: "Tierflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🥇", target: "all",
              dmg: 5, dmgU: 7, tierflow: true, tierflowDmgPer: 2, tierflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  tierheart: { name: "Tierflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              tierflow: true, tierflowPower: 1,
              text: "Whenever you play a Tierflow talisman after 2 or more distinct rarity tiers have been truly played this run, draw 1 card and gain 4 Block." },
  // Aimflow: every distinct aim
  // truly taken is a weapon —
  // 3 Aimflow steps per aim
  // (one ghost, every ghost and
  // yourself) truly played this
  // run, up to 8, one entry per
  // aim per run. Only truly
  // playing a talisman aimed
  // that way writes it: an aim
  // merely standing in hand or
  // deck, the same aim played
  // again and an ephemeral
  // mirror copy write nothing.
  // Rearguard reads the back row
  // standing; Aimflow reads the
  // aims taken this run, against
  // aiming one way alone.
  aimblade: { name: "Aimflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🏹", target: "enemy",
              dmg: 6, dmgU: 9, aimflow: true, aimflowDmgPer: 1,
              text: "Deal {d} damage." },
  aimward:  { name: "Aimflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🏹", target: "self",
              blk: 6, blkU: 9, aimflow: true, aimflowBlkPer: 1,
              text: "Gain {b} Block." },
  aimtoxin: { name: "Aimflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🏹", target: "enemy",
              poison: 3, poisonU: 5, aimflow: true, aimflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  aimstep:  { name: "Aimflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🏹", target: "self",
              draw: 1, aimflow: true, aimflowDrawAt: 3, aimflowEnergyAt: 6,
              text: "Draw 1 card." },
  aimsweep: { name: "Aimflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🏹", target: "all",
              dmg: 5, dmgU: 7, aimflow: true, aimflowDmgPer: 2, aimflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  aimheart: { name: "Aimflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              aimflow: true, aimflowPower: 1,
              text: "Whenever you play an Aimflow talisman after 2 or more distinct aims have been truly taken this run, draw 1 card and gain 4 Block." },
  // Keywordflow: every distinct
  // keyword truly played is a
  // weapon — 2 Keywordflow steps
  // per keyword (Retain, Exhaust,
  // Sealed and Dance) truly
  // played this run, up to 8, one
  // entry per keyword per run.
  // Only truly playing a talisman
  // bearing that keyword writes
  // it: a keyword merely standing
  // in hand or deck, the same
  // keyword played again and an
  // ephemeral mirror copy write
  // nothing. Vigil reads the
  // Retain cards standing;
  // Keywordflow reads the keywords
  // sounded this run, against
  // speaking one word alone.
  keyblade: { name: "Keywordflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🔑", target: "enemy",
              dmg: 6, dmgU: 9, keywordflow: true, keywordflowDmgPer: 1,
              text: "Deal {d} damage." },
  keyward:  { name: "Keywordflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🔑", target: "self",
              blk: 6, blkU: 9, keywordflow: true, keywordflowBlkPer: 1,
              text: "Gain {b} Block." },
  keytoxin: { name: "Keywordflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🔑", target: "enemy",
              poison: 3, poisonU: 5, keywordflow: true, keywordflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  keystep:  { name: "Keywordflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🔑", target: "self",
              draw: 1, keywordflow: true, keywordflowDrawAt: 4, keywordflowEnergyAt: 8,
              text: "Draw 1 card." },
  keysweep: { name: "Keywordflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🔑", target: "all",
              dmg: 5, dmgU: 7, keywordflow: true, keywordflowDmgPer: 2, keywordflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  keyheart: { name: "Keywordflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              keywordflow: true, keywordflowPower: 1,
              text: "Whenever you play a Keywordflow talisman after 2 or more distinct keywords have been truly played this run, draw 1 card and gain 4 Block." },
  // Moonflow: every moon phase
  // truly played under is a
  // weapon — 4 Moonflow steps
  // per phase (Moonlit on odd
  // turns, Deep Night on even)
  // truly played under this run,
  // up to 8, one entry per phase
  // per run. Only truly playing
  // a talisman under that phase
  // writes it: a phase merely
  // standing over the hand, the
  // same phase played under again
  // and an ephemeral mirror copy
  // write nothing. Moon Phase
  // reads this turn; Moonflow
  // reads the phases lived under
  // this run, against fighting
  // under one moon alone.
  moonblade: { name: "Moonflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🌙", target: "enemy",
              dmg: 6, dmgU: 9, moonflow: true, moonflowDmgPer: 1,
              text: "Deal {d} damage." },
  moonward:  { name: "Moonflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🌙", target: "self",
              blk: 6, blkU: 9, moonflow: true, moonflowBlkPer: 1,
              text: "Gain {b} Block." },
  moontoxin: { name: "Moonflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🌙", target: "enemy",
              poison: 3, poisonU: 5, moonflow: true, moonflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  moonstep:  { name: "Moonflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🌙", target: "self",
              draw: 1, moonflow: true, moonflowDrawAt: 4, moonflowEnergyAt: 8,
              text: "Draw 1 card." },
  moonsweep: { name: "Moonflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🌙", target: "all",
              dmg: 5, dmgU: 7, moonflow: true, moonflowDmgPer: 2, moonflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  moonheart: { name: "Moonflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              moonflow: true, moonflowPower: 1,
              text: "Whenever you play a Moonflow talisman after both moon phases have been truly played under this run, draw 1 card and gain 4 Block." },
  // Intentflow: every intent
  // truly telegraphed is a
  // weapon — 2 Intentflow steps
  // per distinct intent kind
  // truly shown this run
  // (attack, block, buff,
  // debuff, trick and flee),
  // up to 8, one entry per kind
  // per run. Only an intent
  // truly rolled and shown
  // writes it: a forecast merely
  // quoting odds, an intent
  // merely standing over a
  // spirit, and the same kind
  // shown again write nothing.
  // Crossfire and Scheme read
  // this turn's telegraphs;
  // Intentflow reads the kinds
  // already read this run,
  // against reading one kind
  // alone.
  intentblade: { name: "Intentflow Blade", cost: 1, type: "attack", rarity: "common", icon: "👁️", target: "enemy",
              dmg: 6, dmgU: 9, intentflow: true, intentflowDmgPer: 1,
              text: "Deal {d} damage." },
  intentward:  { name: "Intentflow Ward", cost: 1, type: "skill", rarity: "common", icon: "👁️", target: "self",
              blk: 6, blkU: 9, intentflow: true, intentflowBlkPer: 1,
              text: "Gain {b} Block." },
  intenttoxin: { name: "Intentflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "👁️", target: "enemy",
              poison: 3, poisonU: 5, intentflow: true, intentflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  intentstep:  { name: "Intentflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "👁️", target: "self",
              draw: 1, intentflow: true, intentflowDrawAt: 4, intentflowEnergyAt: 8,
              text: "Draw 1 card." },
  intentsweep: { name: "Intentflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "👁️", target: "all",
              dmg: 5, dmgU: 7, intentflow: true, intentflowDmgPer: 2, intentflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  intentheart: { name: "Intentflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              intentflow: true, intentflowPower: 1,
              text: "Whenever you play an Intentflow talisman after 4 or more distinct intent kinds have been truly telegraphed this run, draw 1 card and gain 4 Block." },
  // Glowflow: every lantern
  // stance truly played under
  // is a weapon — 4 Glowflow
  // steps per distinct stance
  // truly played under this run
  // (Bright and Dim), up to 8,
  // one entry per stance per
  // run. Only truly playing a
  // talisman under that stance
  // writes it: a stance merely
  // standing over the hand, the
  // same stance played under
  // again and an ephemeral
  // mirror copy write nothing.
  // Stanceflow counts the flips
  // swung and Dance reads the
  // stance standing; Glowflow
  // reads the stances lived
  // under, against one glow
  // alone.
  glowblade: { name: "Glowflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🪔", target: "enemy",
              dmg: 6, dmgU: 9, glowflow: true, glowflowDmgPer: 1,
              text: "Deal {d} damage." },
  glowward:  { name: "Glowflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🪔", target: "self",
              blk: 6, blkU: 9, glowflow: true, glowflowBlkPer: 1,
              text: "Gain {b} Block." },
  glowtoxin: { name: "Glowflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🪔", target: "enemy",
              poison: 3, poisonU: 5, glowflow: true, glowflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  glowstep:  { name: "Glowflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🪔", target: "self",
              draw: 1, glowflow: true, glowflowDrawAt: 4, glowflowEnergyAt: 8,
              text: "Draw 1 card." },
  glowsweep: { name: "Glowflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🪔", target: "all",
              dmg: 5, dmgU: 7, glowflow: true, glowflowDmgPer: 2, glowflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  glowheart: { name: "Glowflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              glowflow: true, glowflowPower: 1,
              text: "Whenever you play a Glowflow talisman after both lantern stances have been truly played under this run, draw 1 card and gain 4 Block." },
  // Rowflow: every rank already
  // reached is a weapon — 4 steps
  // per distinct enemy row truly
  // aimed at this run (front and
  // back), up to 8, one entry per
  // row per run. Only truly
  // playing a single-target
  // talisman at a spirit standing
  // in that row writes it: a row
  // merely standing across the
  // room, the same row aimed at
  // again, an all-spirits sweep, a
  // self talisman and an ephemeral
  // mirror copy write nothing.
  // Rearguard reads the back row
  // standing and Aimflow reads the
  // aims taken; Rowflow reads the
  // ranks reached, against one
  // rank alone.
  rowblade: { name: "Rowflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🧱", target: "enemy",
              dmg: 6, dmgU: 9, rowflow: true, rowflowDmgPer: 1,
              text: "Deal {d} damage." },
  rowward:  { name: "Rowflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🧱", target: "self",
              blk: 6, blkU: 9, rowflow: true, rowflowBlkPer: 1,
              text: "Gain {b} Block." },
  rowtoxin: { name: "Rowflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🧱", target: "enemy",
              poison: 3, poisonU: 5, rowflow: true, rowflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  rowstep:  { name: "Rowflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🧱", target: "self",
              draw: 1, rowflow: true, rowflowDrawAt: 4, rowflowEnergyAt: 8,
              text: "Draw 1 card." },
  rowsweep: { name: "Rowflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🧱", target: "all",
              dmg: 5, dmgU: 7, rowflow: true, rowflowDmgPer: 2, rowflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  rowheart: { name: "Rowflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              rowflow: true, rowflowPower: 1,
              text: "Whenever you play a Rowflow talisman after both enemy rows have been truly aimed at this run, draw 1 card and gain 4 Block." },
  // Slotflow: every slot already
  // played from is a weapon — 3
  // steps per distinct hand slot
  // truly played from this run
  // (first, middle and last), up
  // to 8, one entry per slot per
  // run. A lone talisman counts
  // as first; the middle needs a
  // hand of three or more and the
  // last a hand of two or more.
  // Only truly playing a talisman
  // from that slot writes it: a
  // slot merely standing in hand,
  // the same slot played from
  // again, a curse and an
  // ephemeral mirror copy write
  // nothing. Edge reads the slot
  // a talisman stands in now;
  // Slotflow reads the slots
  // already spent, against one
  // slot alone.
  slotblade: { name: "Slotflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🗂️", target: "enemy",
              dmg: 6, dmgU: 9, slotflow: true, slotflowDmgPer: 1,
              text: "Deal {d} damage." },
  slotward:  { name: "Slotflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🗂️", target: "self",
              blk: 6, blkU: 9, slotflow: true, slotflowBlkPer: 1,
              text: "Gain {b} Block." },
  slottoxin: { name: "Slotflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🗂️", target: "enemy",
              poison: 3, poisonU: 5, slotflow: true, slotflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  slotstep:  { name: "Slotflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🗂️", target: "self",
              draw: 1, slotflow: true, slotflowDrawAt: 4, slotflowEnergyAt: 8,
              text: "Draw 1 card." },
  slotsweep: { name: "Slotflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🗂️", target: "all",
              dmg: 5, dmgU: 7, slotflow: true, slotflowDmgPer: 2, slotflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  slotheart: { name: "Slotflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              slotflow: true, slotflowPower: 1,
              text: "Whenever you play a Slotflow talisman after two or more hand slots have been truly played from this run, draw 1 card and gain 4 Block." },
  // Spanflow: every hand size
  // already played at is a
  // weapon — 2 steps per
  // distinct hand size truly
  // played at this run (one, two,
  // three, four and five or
  // more), up to 8, one entry per
  // size per run. Only truly
  // playing a talisman at that
  // hand size writes it: a size
  // merely standing in hand, the
  // same size played at again, a
  // curse and an ephemeral mirror
  // copy write nothing. Handful
  // reads the other talismans
  // standing in hand now;
  // Spanflow reads the hand sizes
  // already spent, against one
  // span alone.
  spanblade: { name: "Spanflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🖐️", target: "enemy",
              dmg: 6, dmgU: 9, spanflow: true, spanflowDmgPer: 1,
              text: "Deal {d} damage." },
  spanward:  { name: "Spanflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🖐️", target: "self",
              blk: 6, blkU: 9, spanflow: true, spanflowBlkPer: 1,
              text: "Gain {b} Block." },
  spantoxin: { name: "Spanflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🖐️", target: "enemy",
              poison: 3, poisonU: 5, spanflow: true, spanflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  spanstep:  { name: "Spanflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🖐️", target: "self",
              draw: 1, spanflow: true, spanflowDrawAt: 4, spanflowEnergyAt: 8,
              text: "Draw 1 card." },
  spansweep: { name: "Spanflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🖐️", target: "all",
              dmg: 5, dmgU: 7, spanflow: true, spanflowDmgPer: 2, spanflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  spanheart: { name: "Spanflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              spanflow: true, spanflowPower: 1,
              text: "Whenever you play a Spanflow talisman after three or more hand sizes have been truly played at this run, draw 1 card and gain 4 Block." },
  // Energyflow: every energy
  // level already played at is a
  // weapon — 2 steps per
  // distinct energy level truly
  // played at this run (zero,
  // one, two and three or more),
  // up to 8, one entry per level
  // per run. Only truly playing a
  // talisman while holding that
  // much energy writes it: a
  // level merely standing in the
  // lantern, the same level played
  // at again, a curse and an
  // ephemeral mirror copy write
  // nothing. Reserve reads the
  // energy standing now;
  // Energyflow reads the levels
  // already spent, against one
  // level alone.
  energyblade: { name: "Energyflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🔋", target: "enemy",
              dmg: 6, dmgU: 9, energyflow: true, energyflowDmgPer: 1,
              text: "Deal {d} damage." },
  energyward:  { name: "Energyflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🔋", target: "self",
              blk: 6, blkU: 9, energyflow: true, energyflowBlkPer: 1,
              text: "Gain {b} Block." },
  energytoxin: { name: "Energyflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🔋", target: "enemy",
              poison: 3, poisonU: 5, energyflow: true, energyflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  energystep:  { name: "Energyflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🔋", target: "self",
              draw: 1, energyflow: true, energyflowDrawAt: 4, energyflowEnergyAt: 8,
              text: "Draw 1 card." },
  energysweep: { name: "Energyflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🔋", target: "all",
              dmg: 5, dmgU: 7, energyflow: true, energyflowDmgPer: 2, energyflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  energyheart: { name: "Energyflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              energyflow: true, energyflowPower: 1,
              text: "Whenever you play an Energyflow talisman after two or more energy levels have been truly played at this run, draw 1 card and gain 4 Block." },
  // Vitalflow: every vitality
  // band already played at is a
  // weapon — 2 steps per
  // distinct band truly played
  // at this run (hale, sound,
  // hurt, grave and dying), up
  // to 8, one entry per band per
  // run. Only truly playing a
  // talisman while standing in
  // that band writes it: a band
  // merely stood in, the same
  // band played at again, a
  // curse and an ephemeral
  // mirror copy write nothing.
  // Last Stand reads the blood
  // missing now; Vitalflow reads
  // the bands already lived at,
  // against full blood alone.
  vitalblade: { name: "Vitalflow Blade", cost: 1, type: "attack", rarity: "common", icon: "🩸", target: "enemy",
              dmg: 6, dmgU: 9, vitalflow: true, vitalflowDmgPer: 1,
              text: "Deal {d} damage." },
  vitalward:  { name: "Vitalflow Ward", cost: 1, type: "skill", rarity: "common", icon: "🩸", target: "self",
              blk: 6, blkU: 9, vitalflow: true, vitalflowBlkPer: 1,
              text: "Gain {b} Block." },
  vitaltoxin: { name: "Vitalflow Venom", cost: 1, type: "skill", rarity: "uncommon", icon: "🩸", target: "enemy",
              poison: 3, poisonU: 5, vitalflow: true, vitalflowPoisonPer: 2,
              text: "Apply {n} Poison." },
  vitalstep:  { name: "Vitalflow Step", cost: 0, type: "skill", rarity: "uncommon", icon: "🩸", target: "self",
              draw: 1, vitalflow: true, vitalflowDrawAt: 4, vitalflowEnergyAt: 8,
              text: "Draw 1 card." },
  vitalsweep: { name: "Vitalflow Sweep", cost: 2, type: "attack", rarity: "rare", icon: "🩸", target: "all",
              dmg: 5, dmgU: 7, vitalflow: true, vitalflowDmgPer: 2, vitalflowBank: true,
              text: "Deal {d} damage to ALL enemies." },
  vitalheart: { name: "Vitalflow Heart", cost: 1, type: "power", rarity: "rare", icon: "🫀", target: "self",
              vitalflow: true, vitalflowPower: 1,
              text: "Whenever you play a Vitalflow talisman after three or more vitality bands have been truly played at this run, draw 1 card and gain 4 Block." },
  // ---- curses / status ----
  doubt:    { name: "Doubt", cost: 0, type: "curse", rarity: "curse", icon: "🌫️", target: "none",
              unplayable: true, text: "Unplayable. Whisper: at start of turn, +3 Block (max 2 Doubts). At end of turn, take 1 damage." },
  wound:    { name: "Wound", cost: 0, type: "curse", rarity: "curse", icon: "🩸", target: "none",
              unplayable: true, text: "Unplayable. Whisper: at start of turn, +1 Strength this turn (max 2 Wounds)." },
};

/* Relic Arts: eight relics are not just passives — in combat their top-bar
   icon glows and can be clicked to unleash an active art, then cools down
   for a few turns (the icon shows the turns left). Timing the art is the
   decision the passive never asked for. */
const RELICS = {
  emberheart: { name: "Ember Heart", icon: "❤️‍🔥", text: "Start each combat with 1 extra Energy. ACTIVE Stoke (click in combat, CD 3): gain 1 Energy.",
    active: { name: "Stoke", cd: 3, text: "gain 1 Energy" } },
  jade:       { name: "Jade Abacus", icon: "🧮", text: "Gain 25% more gold." },
  bell:       { name: "Bronze Bell", icon: "🔔", text: "Start each combat with 8 Block. ACTIVE Toll (click in combat, CD 3): gain 10 Block.",
    active: { name: "Toll", cd: 3, text: "gain 10 Block" } },
  incense:    { name: "Dragon Incense", icon: "🐉", text: "Heal 4 HP after each combat. ACTIVE Breathe (click in combat, CD 4): heal 6 HP.",
    active: { name: "Breathe", cd: 4, text: "heal 6 HP" } },
  scroll:     { name: "Widow's Scroll", icon: "📿", text: "Draw 1 extra card on turn 1. ACTIVE Unroll (click in combat, CD 3): draw 2 cards.",
    active: { name: "Unroll", cd: 3, text: "draw 2 cards" } },
  fang:       { name: "Tiger Fang", icon: "🦷", text: "Start each combat with 1 Strength. ACTIVE Bite (click in combat, CD 3): deal 9 damage to the weakest spirit.",
    active: { name: "Bite", cd: 3, text: "deal 9 damage to the weakest spirit" } },
  kettle:     { name: "Iron Kettle", icon: "🫖", text: "+12 Max HP. Heal 12 now." },
  mirrorR:    { name: "Cracked Mirror", icon: "🪞", text: "Enemies start combat with 1 Vulnerable." },
  coin:       { name: "Lucky Coin", icon: "🪙", text: "Card rewards offer a 4th choice." },
  boots:      { name: "Ashen Boots", icon: "🥾", text: "Rest sites also upgrade a card." },
  lanternR:   { name: "Second Lantern", icon: "🏮", text: "Every 3rd attack deals +6 damage. ACTIVE Kindle (click in combat, CD 3): Lantern Flare +30%.",
    active: { name: "Kindle", cd: 3, text: "Lantern Flare +30%" } },
  mask:       { name: "Opera Mask", icon: "🎭", text: "Elites drop an extra relic choice of gold (+40)." },
  belt:       { name: "Alchemist's Belt", icon: "🎒", text: "Gain an elixir slot and a random elixir now." },
  ashurn:     { name: "Ash Urn", icon: "🏺", text: "Whenever you Exhaust a card, heal 1 HP." },
  cinderbead: { name: "Cinder Beads", icon: "📿", text: "Start each combat with an Ember Offering in hand." },
  thorncrown:{ name: "Thorn Crown", icon: "👑", text: "Start each combat with 4 Thorns. ACTIVE Bristle (click in combat, CD 3): gain 6 Thorns this turn.",
    active: { name: "Bristle", cd: 3, text: "gain 6 Thorns this turn" } },
  souljar:    { name: "Soul Jar", icon: "🫙", text: "Enemies start combat with 3 Poison. ACTIVE Shake the Jar (click in combat, CD 4): apply 4 Poison to ALL enemies.",
    active: { name: "Shake the Jar", cd: 4, text: "apply 4 Poison to ALL enemies" } },
  paperarmor: { name: "Paper Armor", icon: "🥋", text: "Start each combat with 1 Dexterity." },
  origamibox: { name: "Origami Box", icon: "🎁", text: "Start each combat with 2 Paper Darts in hand." },
  /* Boss relics: never in shops or ordinary drafts. Defeating the Keeper
     and climbing deeper offers a draft of three — each is run-defining
     power with a permanent price, in the tower's usual currency. */
  keepersheart: { name: "Keeper's Heart", icon: "🫀", boss: true,
    text: "BOSS RELIC — +1 Energy every turn. Rest sites can no longer heal you." },
  blacklantern: { name: "Black Lantern", icon: "🖤", boss: true,
    text: "BOSS RELIC — Lantern Flare starts every combat full and charges twice as fast. Spirits enter with +1 Strength." },
  ashcrown: { name: "Ash Crown", icon: "♛", boss: true,
    text: "BOSS RELIC — Start each combat with +2 Strength. Lose 10 Max HP." },
  jadespine: { name: "Jade Spine", icon: "🦴", boss: true,
    text: "BOSS RELIC — Start each combat with +1 Dexterity and 6 Plated Armor. Draw 1 fewer card on turn 1." },
  goldenseal: { name: "Golden Seal", icon: "🪭", boss: true,
    text: "BOSS RELIC — Gain 50% more gold. Shop prices rise 25%." },
  thornheartR: { name: "Thornheart Idol", icon: "🌹", boss: true,
    text: "BOSS RELIC — Start each turn with 8 Thorns. All healing is halved." },
};

/* Relic sets: the tower's treasures were folded in families. Carry two of a
   family and they resonate; carry all three and the set wakes fully.
   Drafting a relic is now also drafting toward a set. */
const RELIC_SETS = [
  { id: "embercourt", icon: "🔥", name: "Ember Court",
    members: ["emberheart", "lanternR", "cinderbead"],
    two: "Lantern Flare +25% at combat start.",
    three: "Spirits enter combat with 3 Burn." },
  { id: "ashenrites", icon: "🏺", name: "Ashen Rites",
    members: ["ashurn", "incense", "boots"],
    two: "Heal 3 HP after each combat.",
    three: "Exhausting a card heals 1 extra HP." },
  { id: "bastion", icon: "🛡️", name: "Paper Bastion",
    members: ["bell", "paperarmor", "kettle"],
    two: "Start each combat with 6 extra Block.",
    three: "Start each combat with 1 extra Dexterity." },
  { id: "thorncourt", icon: "👑", name: "Thorn Court",
    members: ["thorncrown", "fang", "mirrorR"],
    two: "Start each combat with 2 extra Thorns.",
    three: "Start each combat with 1 extra Strength." },
  { id: "gildedroad", icon: "🪙", name: "Gilded Road",
    members: ["jade", "coin", "mask"],
    two: "Gain 15% more gold.",
    three: "Every victory drops an elixir." },
  { id: "pilgrimkit", icon: "🎒", name: "Pilgrim's Kit",
    members: ["belt", "scroll", "souljar"],
    two: "Spirits enter combat with 2 extra Poison.",
    three: "Start each combat with 1 extra Energy." },
];
function relicSetOf(relicId) {
  return RELIC_SETS.find(s => s.members.includes(relicId)) || null;
}

// Enemy kinds painted procedurally in art.js. Moves are weighted patterns.
const ENEMIES = {
  paperdoll: { name: "Paper Doll", hp: [28, 34], kind: "doll", moves: [
    { w: 3, intent: "attack", dmg: 6 }, { w: 2, intent: "attack", dmg: 4, hits: 2 },
    { w: 1, intent: "buff", str: 2, label: "Rustling" },
    { w: 1, intent: "trick", trick: "steal", amount: 12, label: "Paper Fingers" } ] },
  hanged:    { name: "Hanged Bride", hp: [36, 44], kind: "bride", row: "back", moves: [
    { w: 3, intent: "attack", dmg: 9 }, { w: 2, intent: "debuff", weak: 2, label: "Wailing" },
    { w: 1, intent: "attack", dmg: 13 },
    { w: 1, intent: "trick", trick: "curse", card: "doubt", label: "Sow Doubt" } ] },
  monk:      { name: "Headless Monk", hp: [44, 52], kind: "monk", row: "back", moves: [
    { w: 3, intent: "attack", dmg: 8 }, { w: 2, intent: "block", blk: 10, label: "Chanting" },
    { w: 1, intent: "attack", dmg: 6, hits: 3 },
    { w: 1, intent: "trick", trick: "mend", amount: 12, label: "Mend the Dead" } ] },
  spider:    { name: "Coffin Spider", hp: [30, 38], kind: "spider", moves: [
    { w: 3, intent: "attack", dmg: 5, hits: 2 }, { w: 2, intent: "debuff", poison: 3, label: "Venom Spit" },
    { w: 1, intent: "buff", str: 3, label: "Molting" },
    { w: 1, intent: "trick", trick: "curse", card: "wound", label: "Lay Eggs" } ] },
  opera:     { name: "Opera Ghost", hp: [40, 48], kind: "opera", row: "back", moves: [
    { w: 3, intent: "attack", dmg: 10 }, { w: 2, intent: "debuff", vuln: 2, label: "Aria of Ruin" },
    { w: 2, intent: "attack", dmg: 7, hits: 2 },
    { w: 1, intent: "trick", trick: "dim", amount: 1, label: "Dim the Lantern" } ] },
  papertwin: { name: "Paper Twin", hp: [42, 50], kind: "twin", splits: true, moves: [
    { w: 3, intent: "attack", dmg: 8 }, { w: 2, intent: "attack", dmg: 5, hits: 2 },
    { w: 1, intent: "buff", str: 2, label: "Folding Tighter" },
    { w: 1, intent: "trick", trick: "curse", card: "doubt", label: "Torn Doubt" } ] },
  /* The Wick Moth does not hunt the climber — it hunts the lantern.
     Its Drink the Flame trick sips 20% of the signature ultimate's
     charge and grows stronger on the light (every full 10% drunk is
     +1 Strength). Banish or bottle it and half the stolen charge
     spills back; let it flee and the debt rides its Nemesis grudge.
     With an empty lantern it never wastes the trick. */
  wickmoth: { name: "Wick Moth", hp: [34, 42], kind: "moth", moth: true, row: "back", moves: [
    { w: 3, intent: "attack", dmg: 7, label: "Wing Buffet" },
    { w: 2, intent: "attack", dmg: 4, hits: 2, label: "Powdered Wings" },
    { w: 2, intent: "trick", trick: "siphon", amount: 20, label: "Drink the Flame" },
    { w: 1, intent: "buff", str: 2, label: "Basking" } ] },
  guardian:  { name: "Tomb Guardian", hp: [58, 68], kind: "guardian", elite: true, moves: [
    { w: 3, intent: "attack", dmg: 12 }, { w: 2, intent: "block", blk: 16, label: "Stone Stance" },
    { w: 2, intent: "attack", dmg: 8, hits: 2 }, { w: 1, intent: "buff", str: 3, label: "Awakening" } ] },
  twinmasks: { name: "Twin Masks", hp: [52, 60], kind: "masks", elite: true, row: "back", moves: [
    { w: 3, intent: "attack", dmg: 7, hits: 3 }, { w: 2, intent: "debuff", weak: 2, vuln: 1, label: "Tragedy" },
    { w: 2, intent: "attack", dmg: 16 },
    { w: 1, intent: "trick", trick: "curse", card: "doubt", label: "Comedy of Doubt" } ] },
  /* The Debt Collector never haunts a room of its own — it is summoned
     by an unpaid ledger. Six rooms of Paper Credit and it joins the
     next battle or elite fight to collect in person. It cannot flee:
     paperwork has no fear. Banish or bottle it and 40% of the debt is
     struck from the ledger, with a fresh grace period. */
  collector: { name: "Debt Collector", hp: [46, 56], kind: "collector", collector: true, moves: [
    { w: 3, intent: "attack", dmg: 9, label: "Final Notice" },
    { w: 2, intent: "attack", dmg: 6, hits: 2, label: "Itemised" },
    { w: 2, intent: "trick", trick: "steal", amount: 15, label: "Collect" },
    { w: 1, intent: "buff", str: 2, label: "Interest Accrues" } ] },
  /* The Treasure Mimic never haunts a room of its own either — it IS
     the treasure room, four times in ten. The box is rolled when the
     tower grows and rides the save, so a shared seed breathes in the
     same place. Banish it and the hoard is yours with interest. */
  mimic: { name: "Treasure Mimic", hp: [54, 64], kind: "mimic", mimic: true, moves: [
    { w: 3, intent: "attack", dmg: 11, label: "Snap Shut" },
    { w: 2, intent: "attack", dmg: 7, hits: 2, label: "Gnawing" },
    { w: 2, intent: "trick", trick: "steal", amount: 15, label: "Swallow Gold" },
    { w: 1, intent: "block", blk: 12, label: "Lid Slams Shut" },
    { w: 1, intent: "buff", str: 2, label: "Tastes Richer" } ] },
  /* The Fallen Echo never haunts a room of its own — once per act an
     Unknown room may hold the climber your last finished run left
     behind, wearing that hero's face and remembering how high they
     climbed. Duel it for elite spoils, listen to its last lesson, or
     leave it sitting in the dark. It cannot flee: the dead have
     nowhere left to run. */
  fallen:    { name: "Fallen Echo", hp: [62, 72], kind: "fallen", fallen: true, moves: [
    { w: 3, intent: "attack", dmg: 10, label: "Your Own Strike" },
    { w: 2, intent: "attack", dmg: 6, hits: 2, label: "Echoed Talismans" },
    { w: 2, intent: "debuff", weak: 1, vuln: 1, label: "The Last Lesson" },
    { w: 1, intent: "block", blk: 12, label: "Paper Shroud" },
    { w: 1, intent: "buff", str: 2, label: "Remembered Rage" },
    { w: 1, intent: "trick", trick: "curse", card: "doubt", label: "Unfinished Name" } ] },
  warden:    { name: "THE GATE WARDEN", hp: [98, 108], kind: "warden", boss: true, moves: [
    { w: 3, intent: "attack", dmg: 11 }, { w: 2, intent: "attack", dmg: 6, hits: 2 },
    { w: 2, intent: "debuff", weak: 1, vuln: 1, label: "Toll the Gate Bell" },
    { w: 1, intent: "block", blk: 14, label: "Bar the Gate" } ] },
  keeper:    { name: "THE LANTERN KEEPER", hp: [150, 150], kind: "keeper", boss: true, moves: [
    { w: 3, intent: "attack", dmg: 13 }, { w: 2, intent: "attack", dmg: 7, hits: 3 },
    { w: 2, intent: "debuff", weak: 2, label: "Snuff the Light" },
    { w: 1, intent: "buff", str: 3, label: "Feeding the Flame" },
    { w: 1, intent: "attack", dmg: 24 },
    { w: 1, intent: "trick", trick: "steal", amount: 25, label: "Toll of Gold" } ] },
};

// Gate Warden phase two: below half HP the gate cracks open and the tolling quickens.
const WARDEN_PHASE2 = [
  { w: 3, intent: "attack", dmg: 8, hits: 2 },
  { w: 2, intent: "attack", dmg: 18 },
  { w: 2, intent: "debuff", weak: 2, label: "The Bell Screams" },
  { w: 1, intent: "buff", str: 2, label: "Chains Rattle" },
];

// Boss phase two: below half HP the Keeper snuffs his own lantern and fights enraged.
const KEEPER_PHASE2 = [
  { w: 3, intent: "attack", dmg: 9, hits: 3 },
  { w: 2, intent: "attack", dmg: 26 },
  { w: 2, intent: "debuff", weak: 2, vuln: 1, label: "Darkness Falls" },
  { w: 1, intent: "buff", str: 2, label: "Burning Brighter" },
  { w: 1, intent: "trick", trick: "dim", amount: 1, label: "Snuff the Wick" },
];

// Boss phase three: at a quarter HP only the last wick burns. He stops
// guarding the tower and starts spending it — wider swings, a deeper
// snuff, and curses pressed straight into your discard.
const KEEPER_PHASE3 = [
  { w: 3, intent: "attack", dmg: 7, hits: 4, label: "Last Wick Flurry" },
  { w: 2, intent: "attack", dmg: 30, label: "The Final Toll" },
  { w: 2, intent: "debuff", weak: 2, vuln: 2, label: "All the Lights Go Out" },
  { w: 1, intent: "trick", trick: "dim", amount: 2, label: "Snuff Two Wicks" },
  { w: 1, intent: "trick", trick: "curse", card: "wound", label: "Ash in the Throat" },
];

const ENCOUNTERS = {
  early:  [["paperdoll"], ["paperdoll", "paperdoll"], ["spider"], ["hanged"]],
  mid:    [["monk"], ["opera"], ["paperdoll", "spider"], ["hanged", "paperdoll"], ["monk", "paperdoll"], ["papertwin"], ["wickmoth", "paperdoll"]],
  late:   [["opera", "spider"], ["monk", "hanged"], ["opera", "paperdoll", "paperdoll"], ["monk", "spider"], ["papertwin", "hanged"], ["wickmoth", "spider"]],
  elite:  [["guardian"], ["twinmasks"], ["guardian", "paperdoll"], ["guardian", "wickmoth"]],
};

const EVENTS = [
  { id: "shrine", icon: "⛩️", title: "Shrine of Ashes",
    body: "A roadside shrine, its offerings long turned to ash. A bronze bowl still waits, patient as debt.",
    choices: [
      { label: "Offer 30 gold", sub: "Heal 18 HP", can: g => g.gold >= 30, fx: g => { g.gold -= 30; healPlayer(g, 18); return "Warmth returns to your hands."; } },
      { label: "Take the ashes", sub: "Gain a random relic, gain a Doubt curse", fx: g => { gainRelic(g, randomRelic(g)); g.deck.push(mkCard("doubt")); return "Something follows you now. It is polite. It is patient."; } },
      { label: "Leave", sub: "Nothing happens", fx: () => "You bow, and climb on." } ] },
  { id: "merchant", icon: "🧺", title: "The Paper Merchant",
    body: "An old woman folds paper cranes that watch you with ink-dot eyes. \"One crane, one memory,\" she says.",
    choices: [
      { label: "Trade a memory", sub: "Remove a random card, gain 60 gold", fx: g => { removeRandomCard(g); g.gold += 60; return "You cannot recall what you sold. The gold is real enough."; } },
      { label: "Buy a crane", sub: "Pay 40 gold, upgrade a random card", can: g => g.gold >= 40, fx: g => { g.gold -= 40; upgradeRandom(g); return "The crane unfolds into a stronger talisman."; } },
      { label: "Leave", sub: "Nothing happens", fx: () => "The cranes turn their heads as you go." } ] },
  { id: "well", icon: "🕳️", title: "The Listening Well",
    body: "The well repeats your heartbeat back to you, half a second late. Something down there is learning the rhythm.",
    choices: [
      { label: "Shout a name", sub: "Gain a rare card, take 8 damage", fx: g => { g.deck.push(mkCard(randomCardId("rare"))); hurtPlayer(g, 8); return "It answers with power, and a price."; } },
      { label: "Drink", sub: "Heal 12 HP, gain a Wound", fx: g => { healPlayer(g, 12); g.deck.push(mkCard("wound")); return "The water tastes of iron and birthdays."; } },
      { label: "Leave", sub: "Nothing happens", fx: () => "Your heartbeat follows you up, still late." } ] },
  { id: "gambler", icon: "🎲", title: "Ghost Gambler",
    body: "A translucent gambler rattles bone dice. \"Double or nothing, little lantern. The dead always pay.\"",
    choices: [
      { label: "Bet 50 gold", sub: "50%: gain 110 gold. Else lose the bet", can: g => g.gold >= 50,
        fx: g => { g.gold -= 50; if (Math.random() < 0.5) { g.gold += 110; return "The dice land smiling. He bows and vanishes."; } return "Snake eyes. He is gone before you blink."; } },
      { label: "Refuse", sub: "Gain 15 gold for your caution", fx: g => { g.gold += 15; return "\"Wise,\" he sighs, and tips you a coin."; } } ] },
];

/* Story arcs: three three-chapter tales threaded through the Unknown
   rooms. A chapter, once begun, always continues at a later Unknown
   room, and the flags your choices set rewrite the chapters that
   follow — kindness, greed and cowardice all come back up the stairs
   to meet you. Progress rides on the run (and its save). */
const STORY_ARCS = [
  { id: "crane", icon: "🕊️", title: "The Paper Crane Girl",
    chapters: [
      { minFloor: 1,
        body: () => "A girl sits on the landing folding nothing. \"My crane flew up without me,\" she says. " +
          "\"A thousand cranes grant a wish. I had nine hundred and ninety-nine.\"",
        choices: [
          { label: "Fold her a crane from a talisman", sub: "Remove a random card — she will remember",
            fx: g => { g.story.flags.craneKind = true; removeRandomCard(g);
              return "Your talisman becomes wings. She holds it like a heartbeat. \"One thousand,\" she whispers."; } },
          { label: "Buy her fresh paper", sub: "Pay 25 gold — she will remember",
            can: g => g.gold >= 25,
            fx: g => { g.story.flags.craneKind = true; g.gold -= 25;
              return "She folds faster than eyes can follow. The crane circles your lantern twice, then climbs."; } },
          { label: "Walk past", sub: "The tower is tall; wishes are not your problem",
            fx: g => { g.story.flags.craneKind = false;
              return "Behind you, small hands keep folding nothing. The sound follows you up two floors."; } } ] },
      { minFloor: 4,
        body: g => g.story.flags.craneKind
          ? "Paper wings fill the stairwell — a thousand cranes, and the girl riding the largest. " +
            "\"The wish came true,\" she calls down. \"It was for you.\""
          : "The stairwell is blocked by a thousand paper cranes, all facing you. The girl stands behind them, " +
            "older than she should be. \"Nine hundred and ninety-nine,\" she says. \"You were the last one.\"",
        choices: g => g.story.flags.craneKind ? [
          { label: "Accept her blessing", sub: "Heal 16 HP and upgrade a random talisman",
            fx: g => { healPlayer(g, 16); upgradeRandom(g);
              return "Cranes brush your shoulders like snow that means well. Your lantern burns steadier."; } },
          { label: "Ask for travelling gold", sub: "Gain 75 gold",
            fx: g => { g.gold += 75;
              return "She shakes a crane and coins fall out of its wings. \"Wishes are practical,\" she says."; } } ] : [
          { label: "Pay the toll of wings", sub: "Pay 40 gold to pass",
            can: g => g.gold >= 40,
            fx: g => { g.gold -= 40;
              return "The cranes part. Each one watches you go. You count them without meaning to: nine hundred and ninety-nine."; } },
          { label: "Push through the flock", sub: "Take 10 damage, gain a Doubt curse",
            fx: g => { hurtPlayer(g, 10); g.deck.push(mkCard("doubt"));
              return "Paper edges are still edges. You climb bleeding, and something small and folded climbs with you."; } } ] },
      { minFloor: 8,
        body: g => g.story.flags.craneKind
          ? "At a window that should not exist, the girl is teaching cranes to carry lanterns. " +
            "\"For the ones still climbing,\" she says, and holds one out to you."
          : "The girl waits at a window that should not exist, one crane on her shoulder, red as a seal. " +
            "\"Last chance,\" she says. \"Fold, or be folded.\"",
        choices: g => g.story.flags.craneKind ? [
          { label: "Take the lantern-crane", sub: "Gain a random relic and heal 10 HP",
            fx: g => { gainRelic(g, randomRelic(g)); healPlayer(g, 10);
              return "It rides your shoulder the rest of the climb, warm as a held hand."; } },
          { label: "Ask it to carry a talisman up", sub: "Gain an upgraded rare talisman",
            fx: g => { g.deck.push(mkCard(randomCardId("rare"), true));
              return "The crane returns with paper that hums. Whatever it saw above, it is not telling."; } } ] : [
          { label: "Apologise properly", sub: "Pay 60 gold, heal 14 HP, gain a random relic",
            can: g => g.gold >= 60,
            fx: g => { g.gold -= 60; healPlayer(g, 14); gainRelic(g, randomRelic(g));
              return "She studies you a long moment, then folds your apology into something with wings. It flies. So, somehow, do you."; } },
          { label: "Defy the flock", sub: "Take 12 damage, gain an upgraded rare talisman and a Wound",
            fx: g => { hurtPlayer(g, 12); g.deck.push(mkCard(randomCardId("rare"), true), mkCard("wound"));
              return "You come through the wings holding power and bleeding for it. Fair trade, says the tower."; } } ] } ] },
  { id: "bell", icon: "🔔", title: "The Drowned Bell",
    chapters: [
      { minFloor: 1,
        body: () => "This floor is flooded to the knee, and under the black water something bronze is tolling, " +
          "slow and muffled, in time with no one's heartbeat.",
        choices: [
          { label: "Dive for the bell-rope", sub: "Take 8 damage, gain 80 gold from the silt",
            fx: g => { g.story.flags.bellDove = true; hurtPlayer(g, 8); g.gold += 80;
              return "The water is full of coins and colder than death. The bell tolls once, approving or warning."; } },
          { label: "Ring it from the shore", sub: "Lantern Flare +40",
            fx: g => { g.story.flags.bellDove = false; g.flare = Math.min(100, (g.flare || 0) + 40);
              return "The note rolls through the tower like weather. Your lantern answers, brighter."; } },
          { label: "Wade past in silence", sub: "Nothing happens. Probably",
            fx: g => { g.story.flags.bellDove = false; g.story.flags.bellSilent = true;
              return "You do not ring it. Halfway up the next stair, it rings anyway. Once."; } } ] },
      { minFloor: 4,
        body: g => g.story.flags.bellDove
          ? "The flood has followed you up, ankle-deep and patient. In it floats a bronze clapper, " +
            "engraved with your name. You do not remember giving the bell your name."
          : g.story.flags.bellSilent
          ? "Every room on this floor is silent in the same held-breath way. On the landing, wet footprints " +
            "lead up. They are exactly your size."
          : "The bell's note still hangs in the air of this floor, and the spirits here move slowly, " +
            "as if listening. One of them bows to your lantern.",
        choices: g => g.story.flags.bellDove ? [
          { label: "Take the clapper", sub: "Gain a random relic, gain a Doubt curse",
            fx: g => { gainRelic(g, randomRelic(g)); g.deck.push(mkCard("doubt"));
              return "It is warm. Bells that know your name should not be warm."; } },
          { label: "Throw it back", sub: "Heal 14 HP",
            fx: g => { healPlayer(g, 14);
              return "The splash sounds like a sigh of relief — yours, or the water's."; } } ]
        : g.story.flags.bellSilent ? [
          { label: "Follow the footprints", sub: "Gain an uncommon talisman, take 6 damage",
            fx: g => { g.deck.push(mkCard(randomCardId("uncommon"))); hurtPlayer(g, 6);
              return "They lead to a talisman nailed to a door, and the door slams on your fingers as you take it."; } },
          { label: "Ring your lantern like a bell", sub: "Lantern Flare +50, gain 1 lantern oil",
            fx: g => { g.flare = Math.min(100, (g.flare || 0) + 50); g.oil = Math.min(5, (g.oil || 0) + 1);
              return "The silence breaks like thin ice. Somewhere below, something bronze stops holding its breath."; } } ] : [
          { label: "Bow back to the spirit", sub: "Heal 12 HP and upgrade a random talisman",
            fx: g => { healPlayer(g, 12); upgradeRandom(g);
              return "Courtesy, in this tower, is a kind of armour. The spirit presses a cold thumb to your best talisman."; } },
          { label: "Ask what the bell wants", sub: "Gain 60 gold",
            fx: g => { g.gold += 60;
              return "\"To be heard,\" it says, and pays you for listening in old, wet coin."; } } ] },
      { minFloor: 8,
        body: () => "The bell has risen. It fills the landing, dripping, vast, its mouth dark as a doorway. " +
          "Inside the bronze, something is waiting to see what you do with a voice that size.",
        choices: [
          { label: "Claim the bell's heart", sub: "Gain a random relic, take 10 damage",
            fx: g => { gainRelic(g, randomRelic(g)); hurtPlayer(g, 10);
              return "You reach into the dark and pull out a heart of bronze. The bell lets you. That is the worrying part."; } },
          { label: "Silence it gently", sub: "+6 Max HP and heal 12 HP",
            fx: g => { g.maxHp += 6; healPlayer(g, 12);
              return "You pack the bell with paper talismans until it sleeps. The tower feels taller, and so do you."; } },
          { label: "Sell the clapper to the dark", sub: "Gain 120 gold",
            fx: g => { g.gold += 120;
              return "The dark pays promptly and without haggling. You try not to think about what it needs a voice for."; } } ] } ] },
  { id: "mirror", icon: "🪞", title: "The Other Climber",
    chapters: [
      { minFloor: 1,
        body: () => "A standing mirror blocks the landing. In it, you are older, scarred, and carrying a lantern " +
          "that burns blue. The other you mouths: \"Don't trust the eighth floor.\"",
        choices: [
          { label: "Press your palm to the glass", sub: "Gain an uncommon talisman — you will meet again",
            fx: g => { g.story.flags.mirrorTrust = true; g.deck.push(mkCard(randomCardId("uncommon")));
              return "Paper passes through glass like it was always meant to. Their hand, briefly, is warm."; } },
          { label: "Smash the mirror", sub: "Take 6 damage, gain 55 gold from the frame",
            fx: g => { g.story.flags.mirrorTrust = false; hurtPlayer(g, 6); g.gold += 55;
              return "Seven years, says the old saying. The tower, you suspect, counts differently."; } },
          { label: "Bow and climb on", sub: "Heal 8 HP",
            fx: g => { g.story.flags.mirrorTrust = true; healPlayer(g, 8);
              return "The other you bows back, and for a moment both lanterns burn the same colour."; } } ] },
      { minFloor: 4,
        body: g => g.story.flags.mirrorTrust
          ? "The other climber is waiting by a cracked mirror, holding a talisman you have never seen. " +
            "\"Trade you,\" they say. \"Mine for one of yours. The tower likes symmetry.\""
          : "Every reflective surface on this floor shows you a half-second behind yourself. " +
            "In the last window, the other you is holding a shard, and smiling with your mouth.",
        choices: g => g.story.flags.mirrorTrust ? [
          { label: "Trade talismans", sub: "Remove a random card, gain a rare talisman",
            fx: g => { removeRandomCard(g); g.deck.push(mkCard(randomCardId("rare")));
              return "Theirs hums with a climb you have not made yet. Yours, in their hand, already looks older."; } },
          { label: "Refuse, share your oil instead", sub: "Heal 14 HP, Lantern Flare +30",
            fx: g => { healPlayer(g, 14); g.flare = Math.min(100, (g.flare || 0) + 30);
              return "Two lanterns, one flame, no debt. \"See you at the top,\" they say. \"One of us, anyway.\""; } } ] : [
          { label: "Face the shard", sub: "Take 9 damage, gain an upgraded uncommon talisman",
            fx: g => { hurtPlayer(g, 9); g.deck.push(mkCard(randomCardId("uncommon"), true));
              return "You win the argument with yourself and keep the evidence, sharpened."; } },
          { label: "Cover every mirror", sub: "Gain 1 lantern oil and heal 8 HP",
            fx: g => { g.oil = Math.min(5, (g.oil || 0) + 1); healPlayer(g, 8);
              return "Paper over glass, floor by floor. Behind the last sheet, something knocks twice and gives up."; } } ] },
      { minFloor: 8,
        body: g => g.story.flags.mirrorTrust
          ? "At the last mirror, the other climber steps halfway out and holds the frame like a door. " +
            "\"One of us is the echo,\" they say. \"Shall we find out which?\""
          : "The other climber steps out of the last mirror wearing your face badly, like a coat put on in the dark. " +
            "\"My turn to climb,\" they say.",
        choices: g => g.story.flags.mirrorTrust ? [
          { label: "Merge the two climbs", sub: "Upgrade two random talismans, gain a Doubt curse",
            fx: g => { upgradeRandom(g); upgradeRandom(g); g.deck.push(mkCard("doubt"));
              return "For a moment you remember two of every floor. It is strength. It is also, permanently, a crowd."; } },
          { label: "Part as friends", sub: "Heal 20 HP, Lantern Flare full, gain 1 lantern oil",
            fx: g => { healPlayer(g, 20); g.flare = 100; g.oil = Math.min(5, (g.oil || 0) + 1);
              return "They climb down into the glass carrying your light, and you climb up carrying theirs. Fair."; } } ] : [
          { label: "Fight yourself", sub: "Take 12 damage, gain a random relic",
            fx: g => { hurtPlayer(g, 12); gainRelic(g, randomRelic(g));
              return "You win by being the one who wanted it more. The relic they drop has your initials on it. Old ones."; } },
          { label: "Run for the stairs", sub: "Gain 90 gold dropped in the chase",
            fx: g => { g.gold += 90;
              return "Cowardice, in this tower, is just cardio with rewards. Behind you, your laugh fades floor by floor."; } } ] } ] },
];

// Elixirs: single-use, three belt slots. Click to drink; targeted ones then click an enemy.
const POTIONS = {
  crimson: { name: "Crimson Elixir", icon: "🧪", target: "self", text: "Heal 20 HP. Usable anywhere." },
  storm:   { name: "Storm Draught", icon: "⚡", target: "self", text: "Gain 2 Energy and draw 2 cards." },
  ironbark:{ name: "Ironbark Tonic", icon: "🌳", target: "self", text: "Gain 15 Block." },
  cinder:  { name: "Cinder Phial", icon: "🔥", target: "enemy", text: "Deal 22 damage to an enemy." },
  widow:   { name: "Widow's Kiss", icon: "🕷️", target: "enemy", text: "Apply 9 Poison to an enemy." },
  tiger:   { name: "Tiger Wine", icon: "🐯", target: "self", text: "Gain 2 Strength this combat." },
  moon:    { name: "Moonwater", icon: "🌙", target: "self", text: "Draw 3 cards." },
  pyrepot: { name: "Funeral Oil", icon: "🏺", target: "all", text: "Deal 12 damage and 2 Burn to ALL enemies." },
};
function randomPotion() {
  const pool = Object.keys(POTIONS);
  return pool[Math.floor(Math.random() * pool.length)];
}
/* Elixir brewing: any two belt elixirs can be poured into one Grand
   Elixir ("grand:<a>+<b>"). It fires BOTH effects at +50% strength
   (rounded up) for a single belt slot and a single quaff — the price
   is the two bottles and the flexibility of drinking them apart.
   Grand elixirs never drop, never sit in shops, and cannot be brewed
   further. Targeting follows the thirstier half: enemy > all > self. */
function isGrandPotion(id) { return typeof id === "string" && id.startsWith("grand:"); }
function grandParts(id) {
  if (!isGrandPotion(id)) return null;
  const parts = id.slice(6).split("+");
  return parts.length === 2 && POTIONS[parts[0]] && POTIONS[parts[1]] ? parts : null;
}
function potionDef(id) {
  const parts = grandParts(id);
  if (!parts) return POTIONS[id] || null;
  const [a, b] = parts.map(p => POTIONS[p]);
  const target = (a.target === "enemy" || b.target === "enemy") ? "enemy"
    : (a.target === "all" || b.target === "all") ? "all" : "self";
  return {
    name: `Grand ${a.name} & ${b.name}`, icon: a.icon, target, grand: true,
    text: `Brewed elixir: ${a.text} ${b.text} Both effects at +50% strength.`,
  };
}

function mkCard(id, upgraded) { return { uid: Math.random().toString(36).slice(2, 9), id, up: !!upgraded }; }
function cardDef(c) { return CARDS[c.id]; }
/* Talisman enchantments: one permanent rune per card, chosen at rest sites.
   Gilded sharpens numbers, Swift lightens cost, Blood seals heal on play,
   Thorn seals answer hits, Echo seals draw, Ember seals burn the target. */
const ENCHANTS = {
  gilded: { name: "Gilded Edge", icon: "✨", color: "#ffd23c",
    text: "Damage and Block +3." },
  swift:  { name: "Swift Script", icon: "🪶", color: "#9fe8ff",
    text: "Costs 1 less Energy (minimum 0)." },
  blood:  { name: "Blood Seal", icon: "🩸", color: "#ff7a8a",
    text: "When played, heal 2 HP." },
  thorn:  { name: "Thorn Seal", icon: "🌵", color: "#9fe870",
    text: "When played, gain 3 Thorns this turn." },
  echo:   { name: "Echo Seal", icon: "🔔", color: "#d9b8ff",
    text: "When played, draw 1 card." },
  ember:  { name: "Ember Seal", icon: "🔥", color: "#ff9a3c",
    text: "When played, apply 2 Burn to all enemies." },
};
function enchDef(c) { return c && c.ench ? ENCHANTS[c.ench] || null : null; }
/* Upgrade branches: smithing a talisman now forks it. The Path of Flame
   takes the full upgraded numbers; the Path of Ash costs 1 less Energy
   and takes half the numeric gain (rounded up). One fork, forever. */
const BRANCHES = {
  flame: { name: "Path of Flame", icon: "🔥", color: "#ff9a3c",
    text: "Full upgraded numbers." },
  ash:   { name: "Path of Ash", icon: "🌫️", color: "#9fe8ff",
    text: "Costs 1 less Energy; half the numeric gain." },
};
function branchDef(c) { return c && c.branch ? BRANCHES[c.branch] || null : null; }
/* Talisman evolution: at mastery tier II (6 personal banishings) a
   talisman stops merely accumulating strokes and chooses a form —
   once, forever, after the combat that earned it. Potent sharpens
   its numbers, Swift lightens its cost, Vital mends its bearer on
   every play. The form rides the instance through saves, mirrors
   and Ancestral Echoes, settled by the same cardVal/cardCost/
   playCard paths as every other permanent mark. */
const EVOLUTIONS = {
  potent: { name: "Potent Form", icon: "🔥", color: "#ff9a3c",
    text: "Damage and Block +4." },
  swift:  { name: "Swift Form", icon: "🍃", color: "#9fe8ff",
    text: "Costs 1 less Energy (minimum 0)." },
  vital:  { name: "Vital Form", icon: "🌿", color: "#8affa8",
    text: "When played, heal 3 HP." },
};
function evoDef(c) { return c && c.evo ? EVOLUTIONS[c.evo] || null : null; }
function cardCost(c) {
  const d = CARDS[c.id];
  if (d.unplayable) return 99;
  /* All-In talismans cost X: every point of Energy held. Outside
     combat there is no pour to quote, so the cost reads 0 and the
     face shows X; cost-shaving marks never shave an X. */
  if (d.xcost) return (typeof C !== "undefined" && C) ? C.energy : 0;
  return Math.max(0, d.cost - (c.ench === "swift" ? 1 : 0) -
    (c.branch === "ash" ? 1 : 0) - (c.evo === "swift" ? 1 : 0));
}
function cardVal(c, key) {
  const d = CARDS[c.id];
  let v = d[key];
  if (c.up && d[key + "U"] !== undefined) {
    v = c.branch === "ash"
      ? d[key] + Math.ceil((d[key + "U"] - d[key]) / 2)
      : d[key + "U"];
  }
  const bigKey = key === "dmg" || key === "blk" || key === "fuseDmg" ||
    key === "fuseBlk" || key === "shedDmg" || key === "shedBlk" ||
    key === "brightDmg" || key === "dimBlk" ||
    key === "edgeDmg" || key === "edgeBlk" ||
    key === "finaleDmg" || key === "finaleBlk" ||
    key === "openingDmg" || key === "openingBlk";
  if (v !== undefined && c.ench === "gilded" && bigKey) v += 3;
  /* Foil talismans: one draft in five is pressed with gold leaf. The
     leaf drinks lantern-light and answers with +2 Damage and Block —
     a chase variant that makes every reward screen a small lottery. */
  if (v !== undefined && c.foil && bigKey) v += 2;
  if (v !== undefined && c.evo === "potent" && bigKey) v += 4;
  if (v !== undefined && bigKey) v += masteryTier(c);
  /* Sealed charge: turns spent waiting in hand, settled by the same
     cardVal every preview and play path reads, so the quoted number
     is the dealt number. The Sealed Heart raises the cap by 1. */
  if (v !== undefined && d.sealPer &&
      (key === "dmg" || key === "blk" || key === "poison")) {
    const cap = (d.sealCap || 3) +
      (typeof C !== "undefined" && C && C.sealPower ? 1 : 0);
    v += d.sealPer * Math.min(cap, Math.max(0, c.sealCharge || 0));
  }
  return v;
}
/* Talisman mastery: a card that personally banishes spirits earns
   inscription strokes on its back. Every 3 banishings raise a tier
   (max 3), each tier +1 Damage and Block — the talisman remembers
   every ghost it put down. Kills ride on the card instance, so they
   persist through drafts, saves and deeper acts. */
function masteryTier(c) { return Math.min(3, Math.floor((c.kills || 0) / 3)); }
/* Inscription runes: the second line a climber writes on their own
   talisman at a rest site. One rune, chosen once, printed on the card
   and settled by the same playCard path as every other effect. */
const CUSTOM_RUNES = {
  draw:  { icon: "🍃", name: "Rune of Breath", suffix: "of Breath",
           text: "Draw 1." },
  guard: { icon: "🛡️", name: "Rune of Shelter", suffix: "of Shelter",
           text: "+5 Block." },
  venomflame: { icon: "🧪", name: "Rune of Venomflame", suffix: "of Venomflame",
           text: "2 Poison + 2 Burn to target(s)." },
  mend:  { icon: "🌿", name: "Rune of Mending", suffix: "of Mending",
           text: "Heal 4." },
};
function customRune(c) {
  return c && c.custom ? CUSTOM_RUNES[c.custom.rune] || null : null;
}
function cardDisplayName(c) {
  return (c && c.custom && c.custom.name) || CARDS[c.id].name;
}
function cardText(c) {
  const d = CARDS[c.id];
  const base = d.text
    .replace("{d}", cardVal(c, "dmg") ?? cardVal(c, "fuseDmg") ?? "")
    .replace("{b}", cardVal(c, "blk") ?? cardVal(c, "fuseBlk") ?? "")
    .replace("{n}", cardVal(c, "draw") ?? cardVal(c, "energy") ?? cardVal(c, "heal") ??
      cardVal(c, "weak") ?? cardVal(c, "vuln") ?? cardVal(c, "poison") ??
      cardVal(c, "burn") ??
      cardVal(c, "str") ?? cardVal(c, "dex") ?? cardVal(c, "plated") ??
      cardVal(c, "ashWard") ?? cardVal(c, "scry") ?? cardVal(c, "sumPow") ??
      cardVal(c, "darts") ?? cardVal(c, "copies") ?? "");
  const e = enchDef(c);
  const b = branchDef(c);
  const ev = evoDef(c);
  const mt = masteryTier(c);
  const rune = customRune(c);
  const shedBits = [];
  if (d.shedBlk) shedBits.push(`gain ${cardVal(c, "shedBlk")} Block`);
  if (d.shedDmg) shedBits.push(`deal ${cardVal(c, "shedDmg")} damage to the weakest spirit`);
  if (d.shedEnergy) shedBits.push(`gain ${d.shedEnergy} Energy`);
  if (d.shedDraw) shedBits.push(`draw ${d.shedDraw} card`);
  const shedLine = shedBits.length
    ? ` <b style="color:#7a4a9e">🦋 Shed: when an effect discards this, ${shedBits.join(" and ")}.</b>`
    : "";
  const flipDef = d.flipTo ? CARDS[d.flipTo] : null;
  const flipLine = flipDef
    ? ` <b style="color:#2a7a8c">🪙 Two-faced: after you play this, it flips into ${flipDef.icon} ${flipDef.name} (${flipDef.cost}⚡ ${flipDef.type}) in your discard pile.</b>`
    : "";
  const vowLine = !d.vow ? ""
    : c.ephemeral
      ? ` <b style="color:#9a6a1a">📜 Vow — a mirror copy carries no promise.</b>`
      : c.vowDone
        ? ` <b style="color:#9a6a1a">📜 Vow fulfilled — it leaves your deck when this fight ends.</b>`
        : ` <b style="color:#9a6a1a">📜 Vow ${Math.min(c.vowProg || 0, d.vow.need)}/${d.vow.need}: ${d.vow.goal} while this rides in your deck — then ${d.vow.reward}, and it leaves your deck.</b>`;
  const sealLine = !d.sealPer ? ""
    : ` <b style="color:#8a5a1a">🔏 Sealed ${Math.min(c.sealCharge || 0, (d.sealCap || 3) + (typeof C !== "undefined" && C && C.sealPower ? 1 : 0))}/${(d.sealCap || 3) + (typeof C !== "undefined" && C && C.sealPower ? 1 : 0)}: Retain — +${d.sealPer} per charge, +1 charge each turn it ends in your hand. Playing spends the charge.</b>`;
  const danceBits = { bright: [], dim: [] };
  if (d.brightDmg) danceBits.bright.push(`+${cardVal(c, "brightDmg")} damage`);
  if (d.brightEnergy) danceBits.bright.push(`gain ${d.brightEnergy} Energy`);
  if (d.brightDraw) danceBits.bright.push(`draw ${d.brightDraw} card`);
  if (d.brightWeak) danceBits.bright.push(`apply ${d.brightWeak} Weak`);
  if (d.brightBurn) danceBits.bright.push(`apply ${d.brightBurn} Burn to ALL`);
  if (d.dimBlk) danceBits.dim.push(`gain ${cardVal(c, "dimBlk")} Block`);
  if (d.dimThorns) danceBits.dim.push(`gain ${d.dimThorns} Thorns`);
  if (d.dimHeal) danceBits.dim.push(`heal ${d.dimHeal} HP`);
  const danceLine = !d.dance ? ""
    : ` <b style="color:#b03a6e">💃 Dance — 🏮 Bright: ${danceBits.bright.join(", ")} · 🌑 Dim: ${danceBits.dim.join(", ")}. Playing it unlocks the stance toggle again this turn.</b>`;
  const edgeBits = [];
  if (d.edgeDmg) edgeBits.push(`+${cardVal(c, "edgeDmg")} damage`);
  if (d.edgeBlk) edgeBits.push(`gain ${cardVal(c, "edgeBlk")} Block`);
  if (d.edgePoison) edgeBits.push(`apply ${cardVal(c, "edgePoison")} more Poison`);
  if (d.edgeEnergy) edgeBits.push(`gain ${d.edgeEnergy} Energy`);
  if (d.edgeBurn) edgeBits.push(`apply ${d.edgeBurn} Burn to ALL`);
  if (d.edgeDraw) edgeBits.push(`draw ${d.edgeDraw} card`);
  const edgeLine = !d.edge ? ""
    : ` <b style="color:#1a6a7a">◀▶ Edge — played from the leftmost or rightmost slot of your hand: ${edgeBits.join(", ")}. From the middle it pays only its printed line.</b>`;
  const bloodLine = !d.blood ? ""
    : ` <b style="color:#c22a3a">🩸 Blood price: pay ${d.blood} HP when you play this` +
      `${d.bloodPower ? " (its own price feeds it too)" : ""}. ` +
      `Block never pays — only real blood — and a price that would ` +
      `kill you is refused: this will not play at ${d.blood} HP or less.</b>`;
  const xLine = !d.xcost ? ""
    : ` <b style="color:#8a5a00">✖️ All-In: costs X — spend ALL your Energy, ` +
      `and the printed number pays per point spent` +
      `${d.xDrawBonus && c.up ? ", plus draw 1 more" : ""}. ` +
      `At 0 Energy the empty pour is refused.</b>`;
  const finaleBits = [];
  if (d.finaleDmg) finaleBits.push(`+${cardVal(c, "finaleDmg")} damage`);
  if (d.finaleBlk) finaleBits.push(`gain ${cardVal(c, "finaleBlk")} Block`);
  if (d.finalePoison) finaleBits.push(`apply ${cardVal(c, "finalePoison")} more Poison`);
  if (d.finaleBurn) finaleBits.push(`apply ${d.finaleBurn} Burn to ALL`);
  if (d.finaleEnergy) finaleBits.push(`gain ${d.finaleEnergy} Energy`);
  if (d.finaleDraw) finaleBits.push(`draw ${d.finaleDraw} card${d.finaleDraw > 1 ? "s" : ""}`);
  const finaleLine = !d.finale ? ""
    : ` <b style="color:#8a5a00">🎆 Finale — played as the last talisman in your hand, or spending your last Energy: ${finaleBits.join(", ")}. Played earlier it pays only its printed line.</b>`;
  const archiveBits = [];
  if (d.archiveDmg) archiveBits.push(`+${d.archiveDmg} damage per Archive step`);
  if (d.archiveBlk) archiveBits.push(`+${d.archiveBlk} Block per Archive step`);
  if (d.archivePoison) archiveBits.push(`+${d.archivePoison} Poison per 2 Archive steps`);
  if (d.archiveDrawAt) archiveBits.push(`at ${d.archiveDrawAt}+ steps draw 1 more card`);
  if (d.archiveEnergyAt) archiveBits.push(`at ${d.archiveEnergyAt} steps gain 1 Energy`);
  if (d.archiveBurnPer) archiveBits.push(`+1 Burn to ALL per ${d.archiveBurnPer} Archive steps`);
  const archiveLine = !d.archive || d.archivePower ? ""
    : ` <b style="color:#5a6a8a">📚 Archive — every 2 talismans in your discard pile are 1 step (cap 6): ${archiveBits.join(", ")}. A thin pile pays only the printed line.</b>`;
  const openingBits = [];
  if (d.openingDmg) openingBits.push(`+${cardVal(c, "openingDmg")} damage`);
  if (d.openingBlk) openingBits.push(`gain ${cardVal(c, "openingBlk")} Block`);
  if (d.openingPoison) openingBits.push(`apply ${cardVal(c, "openingPoison")} more Poison`);
  if (d.openingBurn) openingBits.push(`apply ${d.openingBurn} Burn to ALL`);
  if (d.openingEnergy) openingBits.push(`gain ${d.openingEnergy} Energy`);
  if (d.openingDraw) openingBits.push(`draw ${d.openingDraw} card${d.openingDraw > 1 ? "s" : ""}`);
  const openingLine = !d.opening || d.openingPower ? ""
    : ` <b style="color:#b06a00">🌅 Opening — played as the first talisman of your turn: ${openingBits.join(", ")}. Played later it pays only its printed line, and only one talisman can open a turn.</b>`;
  const wallBits = [];
  if (d.wallDmgDiv) wallBits.push(`+1 damage per ${d.wallDmgDiv} Block you hold`);
  if (d.wallBlkDiv) wallBits.push(`+1 Block per ${d.wallBlkDiv} Block you already hold`);
  if (d.wallPoisonDiv) wallBits.push(`+1 Poison per ${d.wallPoisonDiv} Block you hold`);
  if (d.wallDrawAt) wallBits.push(`behind ${d.wallDrawAt}+ Block draw 1 more card`);
  if (d.wallEnergyAt) wallBits.push(`behind ${d.wallEnergyAt}+ Block gain 1 Energy`);
  if (d.wallSpend) wallBits.push(`then spend ALL your Block`);
  const wallLine = !d.wall || d.wallPower ? ""
    : ` <b style="color:#7a5a3a">🧱 Wall — your Block is a weapon: ${wallBits.join(", ")}. Bare, it pays only its printed line.</b>`;
  const lastBits = [];
  if (d.lastDmgDiv) lastBits.push(`+1 damage per ${d.lastDmgDiv} HP you are missing`);
  if (d.lastBlkDiv) lastBits.push(`+1 Block per ${d.lastBlkDiv} HP you are missing`);
  if (d.lastPoisonDiv) lastBits.push(`+1 Poison per ${d.lastPoisonDiv} HP you are missing`);
  if (d.lastDrawAt) lastBits.push(`missing ${d.lastDrawAt}+ HP draw 1 more card`);
  if (d.lastEnergyAt) lastBits.push(`missing ${d.lastEnergyAt}+ HP gain 1 Energy`);
  if (d.lastMend) lastBits.push(`then mend ${d.lastMend} HP, spending the stance`);
  const lastLine = !d.last || d.lastPower ? ""
    : ` <b style="color:#8a2a3a">🌊 Last Stand — the river at your back: ${lastBits.join(", ")}. At full health it pays only its printed line.</b>`;
  const purseBits = [];
  if (d.purseDmgDiv) purseBits.push(`+1 damage per ${d.purseDmgDiv} gold you carry`);
  if (d.purseBlkDiv) purseBits.push(`+1 Block per ${d.purseBlkDiv} gold you carry`);
  if (d.pursePoisonDiv) purseBits.push(`+1 Poison per ${d.pursePoisonDiv} gold you carry`);
  if (d.purseDrawAt) purseBits.push(`carrying ${d.purseDrawAt}+ gold draw 1 more card`);
  if (d.purseEnergyAt) purseBits.push(`carrying ${d.purseEnergyAt}+ gold gain 1 Energy`);
  if (d.purseSpend) purseBits.push(`then throw ${d.purseSpend} gold into the swing`);
  const purseLine = !d.purse || d.pursePower ? ""
    : ` <b style="color:#8a6a00">👛 Purse — gold is a weapon (counted up to 200): ${purseBits.join(", ")}. Empty-handed it pays only its printed line.</b>`;
  const cabinetBits = [];
  if (d.cabinetDmgPer === 1) cabinetBits.push(`+1 damage per relic you carry`);
  if (d.cabinetDmgPer === 2) cabinetBits.push(`+1 damage per 2 relics you carry`);
  if (d.cabinetBlkPer) cabinetBits.push(`+1 Block per relic you carry`);
  if (d.cabinetPoisonPer) cabinetBits.push(`+1 Poison per ${d.cabinetPoisonPer} relics you carry`);
  if (d.cabinetDrawAt) cabinetBits.push(`carrying ${d.cabinetDrawAt}+ relics draw 1 more card`);
  if (d.cabinetEnergyAt) cabinetBits.push(`carrying ${d.cabinetEnergyAt}+ relics gain 1 Energy`);
  if (d.cabinetShut) cabinetBits.push(`then shut the cabinet and gain Block equal to your relics`);
  const cabinetLine = !d.cabinet || d.cabinetPower ? ""
    : ` <b style="color:#7a5a8a">🗄️ Cabinet — the collection is a weapon (counted up to 8 relics): ${cabinetBits.join(", ")}. Bare shelves pay only the printed line.</b>`;
  const altitudeBits = [];
  if (d.altitudeDmgPer) altitudeBits.push(`+1 damage per ${d.altitudeDmgPer} height you stand at`);
  if (d.altitudeBlkPer) altitudeBits.push(`+1 Block per ${d.altitudeBlkPer} height you stand at`);
  if (d.altitudePoisonPer) altitudeBits.push(`+1 Poison per ${d.altitudePoisonPer} height you stand at`);
  if (d.altitudeDrawAt) altitudeBits.push(`standing at height ${d.altitudeDrawAt}+ draw 1 more card`);
  if (d.altitudeEnergyAt) altitudeBits.push(`standing at height ${d.altitudeEnergyAt}+ gain 1 Energy`);
  if (d.altitudeThinAir) altitudeBits.push(`then breathe the thin air and charge your ultimate by your height`);
  const altitudeLine = !d.altitude || d.altitudePower ? ""
    : ` <b style="color:#5a7a8a">🗼 Altitude — height is a weapon (floor reached, +3 per deeper act, counted up to 18): ${altitudeBits.join(", ")}. At the tower's foot it pays only its printed line.</b>`;
  const handfulBits = [];
  if (d.handfulDmgPer === 1) handfulBits.push(`+1 damage per other talisman in your hand`);
  if (d.handfulDmgPer === 2) handfulBits.push(`+1 damage per 2 other talismans in your hand`);
  if (d.handfulBlkPer) handfulBits.push(`+1 Block per other talisman in your hand`);
  if (d.handfulPoisonPer) handfulBits.push(`+1 Poison per ${d.handfulPoisonPer} other talismans in your hand`);
  if (d.handfulDrawAt) handfulBits.push(`holding ${d.handfulDrawAt}+ others draw 1 more card`);
  if (d.handfulEnergyAt) handfulBits.push(`holding ${d.handfulEnergyAt}+ others gain 1 Energy`);
  if (d.handfulFan) handfulBits.push(`then fan the hand open and gain Block equal to the talismans you still hold`);
  const handfulLine = !d.handful || d.handfulPower ? ""
    : ` <b style="color:#8a5a7a">🤲 Handful — a full hand is a weapon (other talismans beside it, counted up to 8): ${handfulBits.join(", ")}. Alone it pays only its printed line.</b>`;
  const leanBits = [];
  if (d.leanDmgPer === 1) leanBits.push(`+1 damage per point of leanness`);
  if (d.leanDmgPer === 2) leanBits.push(`+1 damage per 2 points of leanness`);
  if (d.leanBlkPer) leanBits.push(`+1 Block per point of leanness`);
  if (d.leanPoisonPer) leanBits.push(`+1 Poison per ${d.leanPoisonPer} points of leanness`);
  if (d.leanDrawAt) leanBits.push(`at leanness ${d.leanDrawAt}+ draw 1 more card`);
  if (d.leanEnergyAt) leanBits.push(`at leanness ${d.leanEnergyAt}+ gain 1 Energy`);
  if (d.leanThread) leanBits.push(`then thread the needle and gain Block equal to your leanness`);
  const leanLine = !d.lean || d.leanPower ? ""
    : ` <b style="color:#5a7a5a">🪡 Lean — a small deck is a sharp deck (leanness is 14 minus your deck size, counted up to 6): ${leanBits.join(", ")}. In a bloated deck it pays only its printed line.</b>`;
  const ashfallBits = [];
  if (d.ashfallDmgPer === 1) ashfallBits.push(`+1 damage per talisman in your Exhaust pile`);
  if (d.ashfallDmgPer === 2) ashfallBits.push(`+1 damage per 2 talismans in your Exhaust pile`);
  if (d.ashfallBlkPer) ashfallBits.push(`+1 Block per talisman in your Exhaust pile`);
  if (d.ashfallPoisonPer) ashfallBits.push(`+1 Poison per ${d.ashfallPoisonPer} talismans in your Exhaust pile`);
  if (d.ashfallDrawAt) ashfallBits.push(`with ${d.ashfallDrawAt}+ exhausted draw 1 more card`);
  if (d.ashfallEnergyAt) ashfallBits.push(`with ${d.ashfallEnergyAt}+ exhausted gain 1 Energy`);
  if (d.ashfallScatter) ashfallBits.push(`then scatter the ashes and gain Block equal to the exhausted count`);
  const ashfallLine = !d.ashfall || d.ashfallPower ? ""
    : ` <b style="color:#7a7268">🌫️ Ashfall — what you burned still fights (talismans in your Exhaust pile, counted up to 8): ${ashfallBits.join(", ")}. Over a cold pile it pays only its printed line.</b>`;
  const borrowedBits = [];
  if (d.borrowedDmgPer === 1) borrowedBits.push(`+1 damage per Momentum step`);
  if (d.borrowedDmgPer === 2) borrowedBits.push(`+1 damage per 2 Momentum steps`);
  if (d.borrowedBlkPer) borrowedBits.push(`+1 Block per Momentum step`);
  if (d.borrowedPoisonPer) borrowedBits.push(`+1 Poison per ${d.borrowedPoisonPer} Momentum steps`);
  if (d.borrowedDrawAt) borrowedBits.push(`at ${d.borrowedDrawAt}+ Momentum draw 1 more card`);
  if (d.borrowedEnergyAt) borrowedBits.push(`at ${d.borrowedEnergyAt} Momentum gain 1 Energy`);
  if (d.borrowedTurn) borrowedBits.push(`then turn the blow and gain Block equal to your Momentum`);
  const borrowedLine = !d.borrowed || d.borrowedPower ? ""
    : ` <b style="color:#3a7a8a">🌬️ Borrowed — the blow aimed at you is a weapon (1 Momentum per 6 telegraphed incoming damage, counted up to 8 steps): ${borrowedBits.join(", ")}. In a calm room it pays only its printed line.</b>`;
  const apothBits = [];
  if (d.apothDmgPer === 1) apothBits.push(`+1 damage per Tincture step`);
  if (d.apothDmgPer === 2) apothBits.push(`+1 damage per 2 Tincture steps`);
  if (d.apothBlkPer) apothBits.push(`+1 Block per Tincture step`);
  if (d.apothPoisonPer) apothBits.push(`+1 Poison per ${d.apothPoisonPer} Tincture steps`);
  if (d.apothDrawAt) apothBits.push(`at ${d.apothDrawAt}+ Tincture draw 1 more card`);
  if (d.apothEnergyAt) apothBits.push(`at ${d.apothEnergyAt} Tincture gain 1 Energy`);
  if (d.apothUncork) apothBits.push(`then uncork the vapours and gain Block equal to your Tincture`);
  const apothLine = !d.apoth || d.apothPower ? ""
    : ` <b style="color:#4a8a5a">🧪 Apothecary — the belt you refuse to drink is a weapon (2 Tincture steps per bottle on your elixir belt, a Grand Elixir counts 4, counted up to 8): ${apothBits.join(", ")}. With an empty belt it pays only its printed line.</b>`;
  const shardBits = [];
  if (d.shardDmgPer === 1) shardBits.push(`+1 damage per Facet step`);
  if (d.shardDmgPer === 2) shardBits.push(`+1 damage per 2 Facet steps`);
  if (d.shardBlkPer) shardBits.push(`+1 Block per Facet step`);
  if (d.shardPoisonPer) shardBits.push(`+1 Poison per ${d.shardPoisonPer} Facet steps`);
  if (d.shardDrawAt) shardBits.push(`at ${d.shardDrawAt}+ Facets draw 1 more card`);
  if (d.shardEnergyAt) shardBits.push(`at ${d.shardEnergyAt} Facets gain 1 Energy`);
  if (d.shardRing) shardBits.push(`then ring the shards and gain Block equal to your Facets, spending none`);
  const shardLine = !d.shardborn || d.shardPower ? ""
    : ` <b style="color:#2a7a9a">💎 Soul Shard — the shards you refuse to forge are a weapon (1 Facet step per Soul Shard carried, counted up to 8): ${shardBits.join(", ")}. With an empty lantern it pays only its printed line.</b>`;
  const kindledBits = [];
  if (d.kindledDmgPer === 1) kindledBits.push(`+1 damage per Kindling step`);
  if (d.kindledDmgPer === 2) kindledBits.push(`+1 damage per 2 Kindling steps`);
  if (d.kindledBlkPer) kindledBits.push(`+1 Block per Kindling step`);
  if (d.kindledPoisonPer) kindledBits.push(`+1 Poison per ${d.kindledPoisonPer} Kindling steps`);
  if (d.kindledDrawAt) kindledBits.push(`at ${d.kindledDrawAt}+ Kindling draw 1 more card`);
  if (d.kindledEnergyAt) kindledBits.push(`at ${d.kindledEnergyAt} Kindling gain 1 Energy`);
  if (d.kindledFan) kindledBits.push(`then fan the held flame and gain Block equal to your Kindling, spending no charge`);
  const kindledLine = !d.kindled || d.kindledPower ? ""
    : ` <b style="color:#b85a1a">🕯️ Kindled — the ultimate you refuse to unleash is a weapon (1 Kindling step per full 10% of ultimate charge held, counted up to 8): ${kindledBits.join(", ")}. Over a cold wick it pays only its printed line.</b>`;
  const brimBits = [];
  if (d.brimDmgPer === 1) brimBits.push(`+1 damage per Sheen step`);
  if (d.brimDmgPer === 2) brimBits.push(`+1 damage per 2 Sheen steps`);
  if (d.brimBlkPer) brimBits.push(`+1 Block per Sheen step`);
  if (d.brimPoisonPer) brimBits.push(`+1 Poison per ${d.brimPoisonPer} Sheen steps`);
  if (d.brimDrawAt) brimBits.push(`at ${d.brimDrawAt}+ Sheen draw 1 more card`);
  if (d.brimEnergyAt) brimBits.push(`at ${d.brimEnergyAt} Sheen gain 1 Energy`);
  if (d.brimSheen) brimBits.push(`then let the sheen catch the light and gain Block equal to your Sheen, burning no oil`);
  const brimLine = !d.brimful || d.brimPower ? ""
    : ` <b style="color:#a87a10">🪔 Brimful — the lantern oil you refuse to burn is a weapon (2 Sheen steps per flask of Lantern Oil in reserve, counted up to 8): ${brimBits.join(", ")}. Over a dry lamp it pays only its printed line.</b>`;
  const crescBits = [];
  if (d.crescDmgPer === 1) crescBits.push(`+1 damage per Crescendo step`);
  if (d.crescDmgPer === 2) crescBits.push(`+1 damage per 2 Crescendo steps`);
  if (d.crescBlkPer) crescBits.push(`+1 Block per Crescendo step`);
  if (d.crescPoisonPer) crescBits.push(`+1 Poison per ${d.crescPoisonPer} Crescendo steps`);
  if (d.crescDrawAt) crescBits.push(`at ${d.crescDrawAt}+ Crescendo draw 1 more card`);
  if (d.crescEnergyAt) crescBits.push(`at ${d.crescEnergyAt} Crescendo gain 1 Energy`);
  if (d.crescSettle) crescBits.push(`then let the drumroll settle and gain Block equal to your Crescendo, spending no combo`);
  const crescLine = !d.crescendo || d.crescPower ? ""
    : ` <b style="color:#a83a6a">🎼 Crescendo — the turn itself gets louder (1 Crescendo step per talisman already played this turn, counted up to 8): ${crescBits.join(", ")}. As the first note it pays only its printed line.</b>`;
  const miasmaBits = [];
  if (d.miasmaDmgPer === 1) miasmaBits.push(`+1 damage per Miasma step`);
  if (d.miasmaDmgPer === 2) miasmaBits.push(`+1 damage per 2 Miasma steps`);
  if (d.miasmaBlkPer) miasmaBits.push(`+1 Block per Miasma step`);
  if (d.miasmaPoisonPer) miasmaBits.push(`+1 Poison per ${d.miasmaPoisonPer} Miasma steps`);
  if (d.miasmaDrawAt) miasmaBits.push(`at ${d.miasmaDrawAt}+ Miasma draw 1 more card`);
  if (d.miasmaEnergyAt) miasmaBits.push(`at ${d.miasmaEnergyAt} Miasma gain 1 Energy`);
  if (d.miasmaStir) miasmaBits.push(`then stir the fog and gain Block equal to your Miasma, spending no poison`);
  const miasmaLine = !d.miasma || d.miasmaPower ? ""
    : ` <b style="color:#3a7a2a">☣️ Miasma — the poison already in their paper is a weapon (1 Miasma step per 3 Poison stacked across living spirits, counted up to 8): ${miasmaBits.join(", ")}. In a clean room it pays only its printed line.</b>`;
  const scarBits = [];
  if (d.scarDmgPer === 1) scarBits.push(`+1 damage per Scar step`);
  if (d.scarDmgPer === 2) scarBits.push(`+1 damage per 2 Scar steps`);
  if (d.scarBlkPer) scarBits.push(`+1 Block per Scar step`);
  if (d.scarPoisonPer) scarBits.push(`+1 Poison per ${d.scarPoisonPer} Scar steps`);
  if (d.scarDrawAt) scarBits.push(`at ${d.scarDrawAt}+ Scar draw 1 more card`);
  if (d.scarEnergyAt) scarBits.push(`at ${d.scarEnergyAt} Scar gain 1 Energy`);
  if (d.scarTear) scarBits.push(`then tear the scars wider and gain Block equal to your Scar`);
  const scarLine = !d.scar || d.scarPower ? ""
    : ` <b style="color:#a83a4a">🩹 Scar — the wounds already torn in their paper are a weapon (1 Scar step per 10 HP missing across living spirits, counted up to 8): ${scarBits.join(", ")}. In an unscarred room it pays only its printed line.</b>`;
  const pyreBits = [];
  if (d.pyreDmgPer === 1) pyreBits.push(`+1 damage per Pyre step`);
  if (d.pyreDmgPer === 2) pyreBits.push(`+1 damage per 2 Pyre steps`);
  if (d.pyreBlkPer) pyreBits.push(`+1 Block per Pyre step`);
  if (d.pyreBurnPer) pyreBits.push(`+1 Burn per ${d.pyreBurnPer} Pyre steps`);
  if (d.pyreDrawAt) pyreBits.push(`at ${d.pyreDrawAt}+ Pyre draw 1 more card`);
  if (d.pyreEnergyAt) pyreBits.push(`at ${d.pyreEnergyAt} Pyre gain 1 Energy`);
  if (d.pyreFan) pyreBits.push(`then fan the flames and gain Block equal to your Pyre, spending no Burn`);
  const pyreLine = !d.pyre || d.pyrePower ? ""
    : ` <b style="color:#c85a10">🔥 Pyre — the fire already eating their paper is a weapon (1 Pyre step per 3 Burn stacked across living spirits, counted up to 8): ${pyreBits.join(", ")}. In an unlit room it pays only its printed line.</b>`;
  const unravelBits = [];
  if (d.unravelDmgPer === 1) unravelBits.push(`+1 damage per Unravel step`);
  if (d.unravelDmgPer === 2) unravelBits.push(`+1 damage per 2 Unravel steps`);
  if (d.unravelBlkPer) unravelBits.push(`+1 Block per Unravel step`);
  if (d.unravelVulnPer) unravelBits.push(`+1 Vulnerable per ${d.unravelVulnPer} Unravel steps`);
  if (d.unravelDrawAt) unravelBits.push(`at ${d.unravelDrawAt}+ Unravel draw 1 more card`);
  if (d.unravelEnergyAt) unravelBits.push(`at ${d.unravelEnergyAt} Unravel gain 1 Energy`);
  if (d.unravelPull) unravelBits.push(`then pull the threads and gain Block equal to your Unravel, spending no curse`);
  const unravelLine = !d.unravel || d.unravelPower ? ""
    : ` <b style="color:#7a4a9a">🧶 Unravel — the loose threads already hanging off their paper are a weapon (1 Unravel step per 2 Weak + Vulnerable stacked across living spirits, counted up to 8): ${unravelBits.join(", ")}. In a tidy room it pays only its printed line.</b>`;
  const throngBits = [];
  if (d.throngDmgPer === 1) throngBits.push(`+1 damage per Throng step`);
  if (d.throngDmgPer === 2) throngBits.push(`+1 damage per 2 Throng steps`);
  if (d.throngBlkPer) throngBits.push(`+1 Block per Throng step`);
  if (d.throngPoisonPer) throngBits.push(`+1 Poison per ${d.throngPoisonPer} Throng steps`);
  if (d.throngDrawAt) throngBits.push(`at ${d.throngDrawAt}+ Throng draw 1 more card`);
  if (d.throngEnergyAt) throngBits.push(`at ${d.throngEnergyAt} Throng gain 1 Energy`);
  if (d.throngGather) throngBits.push(`then gather the crowd and gain Block equal to your Throng`);
  const throngLine = !d.throng || d.throngPower ? ""
    : ` <b style="color:#2a6a8a">👥 Throng — the crowd itself is a weapon (3 Throng steps per living spirit past the first, counted up to 8): ${throngBits.join(", ")}. Against a lone spirit it pays only its printed line.</b>`;
  const reserveBits = [];
  if (d.reserveDmgPer === 1) reserveBits.push(`+1 damage per Reserve step`);
  if (d.reserveDmgPer === 2) reserveBits.push(`+1 damage per 2 Reserve steps`);
  if (d.reserveBlkPer) reserveBits.push(`+1 Block per Reserve step`);
  if (d.reservePoisonPer) reserveBits.push(`+1 Poison per ${d.reservePoisonPer} Reserve steps`);
  if (d.reserveDrawAt) reserveBits.push(`at ${d.reserveDrawAt}+ Reserve draw 1 more card`);
  if (d.reserveEnergyAt) reserveBits.push(`at ${d.reserveEnergyAt} Reserve gain 1 Energy`);
  if (d.reserveBank) reserveBits.push(`then bank the surplus and gain Block equal to your Reserve, spending no extra Energy`);
  const reserveLine = !d.reserve || d.reservePower ? ""
    : ` <b style="color:#3a7a2a">🔋 Reserve — the Energy you refuse to spend first is a weapon (2 Reserve steps per Energy held when played, counted up to 8, read before its own cost leaves): ${reserveBits.join(", ")}. On a spent lantern it pays only its printed line.</b>`;
  const patienceBits = [];
  if (d.patienceDmgPer === 1) patienceBits.push(`+1 damage per Patience step`);
  if (d.patienceDmgPer === 2) patienceBits.push(`+1 damage per 2 Patience steps`);
  if (d.patienceBlkPer) patienceBits.push(`+1 Block per Patience step`);
  if (d.patiencePoisonPer) patienceBits.push(`+1 Poison per ${d.patiencePoisonPer} Patience steps`);
  if (d.patienceDrawAt) patienceBits.push(`at ${d.patienceDrawAt}+ Patience draw 1 more card`);
  if (d.patienceEnergyAt) patienceBits.push(`at ${d.patienceEnergyAt} Patience gain 1 Energy`);
  if (d.patienceSettle) patienceBits.push(`then let the night settle and gain Block equal to your Patience`);
  const patienceLine = !d.patience || d.patiencePower ? ""
    : ` <b style="color:#5a6ad8">🌌 Patience — the long night itself is a weapon (1 Patience step per turn already survived past the first, counted up to 8): ${patienceBits.join(", ")}. On the first bell it pays only its printed line.</b>`;
  const wellBits = [];
  if (d.wellDmgPer === 1) wellBits.push(`+1 damage per Well step`);
  if (d.wellDmgPer === 2) wellBits.push(`+1 damage per 2 Well steps`);
  if (d.wellBlkPer) wellBits.push(`+1 Block per Well step`);
  if (d.wellPoisonPer) wellBits.push(`+1 Poison per ${d.wellPoisonPer} Well steps`);
  if (d.wellDrawAt) wellBits.push(`at ${d.wellDrawAt}+ Well draw 1 more card`);
  if (d.wellEnergyAt) wellBits.push(`at ${d.wellEnergyAt} Well gain 1 Energy`);
  if (d.wellScoop) wellBits.push(`then scoop the well and gain Block equal to your Well`);
  const wellLine = !d.well || d.wellPower ? ""
    : ` <b style="color:#2a7ab8">⛲ Well — the draw pile itself is a weapon (1 Well step per 2 talismans still waiting in your draw pile, counted up to 8): ${wellBits.join(", ")}. Over a shallow well it pays only its printed line.</b>`;
  const craftBits = [];
  if (d.craftDmgPer === 1) craftBits.push(`+1 damage per Craft step`);
  if (d.craftDmgPer === 2) craftBits.push(`+1 damage per 2 Craft steps`);
  if (d.craftBlkPer) craftBits.push(`+1 Block per Craft step`);
  if (d.craftPoisonPer) craftBits.push(`+1 Poison per ${d.craftPoisonPer} Craft steps`);
  if (d.craftDrawAt) craftBits.push(`at ${d.craftDrawAt}+ Craft draw 1 more card`);
  if (d.craftEnergyAt) craftBits.push(`at ${d.craftEnergyAt} Craft gain 1 Energy`);
  if (d.craftPolish) craftBits.push(`then polish the deck and gain Block equal to your Craft`);
  const craftLine = !d.craft || d.craftPower ? ""
    : ` <b style="color:#c8862a">🛠️ Craft — the work already done on your deck is a weapon (1 Craft step per upgraded talisman in your deck, counted up to 8; cased sideboard talismans do not count): ${craftBits.join(", ")}. In a raw unworked deck it pays only its printed line.</b>`;
  const tallyBits = [];
  if (d.tallyDmgPer === 1) tallyBits.push(`+1 damage per Tally step`);
  if (d.tallyDmgPer === 2) tallyBits.push(`+1 damage per 2 Tally steps`);
  if (d.tallyBlkPer) tallyBits.push(`+1 Block per Tally step`);
  if (d.tallyPoisonPer) tallyBits.push(`+1 Poison per ${d.tallyPoisonPer} Tally steps`);
  if (d.tallyDrawAt) tallyBits.push(`at ${d.tallyDrawAt}+ Tally draw 1 more card`);
  if (d.tallyEnergyAt) tallyBits.push(`at ${d.tallyEnergyAt} Tally gain 1 Energy`);
  if (d.tallyCarve) tallyBits.push(`then carve the record and gain Block equal to your Tally`);
  const tallyLine = !d.tally || d.tallyPower ? ""
    : ` <b style="color:#a8763e">🪵 Tally — the climb's own record is a weapon (1 Tally step per 4 spirits banished this run, counted up to 8; paper-offering departures notch nothing): ${tallyBits.join(", ")}. With a blank post it pays only its printed line.</b>`;
  const gleamBits = [];
  if (d.gleamDmgPer === 1) gleamBits.push(`+1 damage per Gleam step`);
  if (d.gleamDmgPer === 2) gleamBits.push(`+1 damage per 2 Gleam steps`);
  if (d.gleamBlkPer) gleamBits.push(`+1 Block per Gleam step`);
  if (d.gleamPoisonPer) gleamBits.push(`+1 Poison per ${d.gleamPoisonPer} Gleam steps`);
  if (d.gleamDrawAt) gleamBits.push(`at ${d.gleamDrawAt}+ Gleam draw 1 more card`);
  if (d.gleamEnergyAt) gleamBits.push(`at ${d.gleamEnergyAt} Gleam gain 1 Energy`);
  if (d.gleamShine) gleamBits.push(`then turn the shine outward and gain Block equal to your Gleam`);
  const gleamLine = !d.gleam || d.gleamPower ? ""
    : ` <b style="color:#c9a227">✨ Gleam — the gold leaf in your deck is a weapon (1 Gleam step per foil talisman in your deck, counted up to 8; cased sideboard foils do not count): ${gleamBits.join(", ")}. In a matte deck it pays only its printed line.</b>`;
  const prismBits = [];
  if (d.prismDmgPer === 1) prismBits.push(`+1 damage per Prism step`);
  if (d.prismDmgPer === 2) prismBits.push(`+1 damage per 2 Prism steps`);
  if (d.prismBlkPer) prismBits.push(`+1 Block per Prism step`);
  if (d.prismPoisonPer) prismBits.push(`+1 Poison per ${d.prismPoisonPer} Prism steps`);
  if (d.prismDrawAt) prismBits.push(`at ${d.prismDrawAt}+ Prism draw 1 more card`);
  if (d.prismEnergyAt) prismBits.push(`at ${d.prismEnergyAt} Prism gain 1 Energy`);
  if (d.prismRefract) prismBits.push(`then refract the chord and gain Block equal to your Prism`);
  const prismLine = !d.prism || d.prismPower ? ""
    : ` <b style="color:#7ac8e8">🌈 Prism — the schools in your deck sing as a chord (2 Prism steps per school past the first: 2 schools = 2, 3 = 4, all 4 = 6; cased sideboard schools do not count): ${prismBits.join(", ")}. In a one-school deck it pays only its printed line.</b>`;
  const breachBits = [];
  if (d.breachDmgPer === 1) breachBits.push(`+1 damage per Breach step`);
  if (d.breachDmgPer === 2) breachBits.push(`+1 damage per 2 Breach steps`);
  if (d.breachBlkPer) breachBits.push(`+1 Block per Breach step`);
  if (d.breachPoisonPer) breachBits.push(`+1 Poison per ${d.breachPoisonPer} Breach steps`);
  if (d.breachDrawAt) breachBits.push(`at ${d.breachDrawAt}+ Breach draw 1 more card`);
  if (d.breachEnergyAt) breachBits.push(`at ${d.breachEnergyAt} Breach gain 1 Energy`);
  if (d.breachShatter) breachBits.push(`then shatter the wall and gain Block equal to your Breach`);
  const breachLine = !d.breach || d.breachPower ? ""
    : ` <b style="color:#e8a87a">🧱 Breach — the wall they hide behind is a weapon (1 Breach step per 4 Block standing across living spirits, counted up to 8): ${breachBits.join(", ")}. Against bare paper it pays only its printed line.</b>`;
  const hexBits = [];
  if (d.hexDmgPer === 1) hexBits.push(`+1 damage per Hex step`);
  if (d.hexDmgPer === 2) hexBits.push(`+1 damage per 2 Hex steps`);
  if (d.hexBlkPer) hexBits.push(`+1 Block per Hex step`);
  if (d.hexPoisonPer) hexBits.push(`+1 Poison per ${d.hexPoisonPer} Hex steps`);
  if (d.hexDrawAt) hexBits.push(`at ${d.hexDrawAt}+ Hex draw 1 more card`);
  if (d.hexEnergyAt) hexBits.push(`at ${d.hexEnergyAt} Hex gain 1 Energy`);
  if (d.hexTurn) hexBits.push(`then turn the curse outward and gain Block equal to your Hex, spending no curse`);
  const hexLine = !d.hexbound || d.hexPower ? ""
    : ` <b style="color:#c89ae8">🧿 Hexbound — the curses you carry are a weapon (3 Hex steps per curse riding in your deck, counted up to 8): ${hexBits.join(", ")}. From a clean deck it pays only its printed line.</b>`;
  const debtBits = [];
  if (d.debtDmgPer === 1) debtBits.push(`+1 damage per Debt step`);
  if (d.debtDmgPer === 2) debtBits.push(`+1 damage per 2 Debt steps`);
  if (d.debtBlkPer) debtBits.push(`+1 Block per Debt step`);
  if (d.debtPoisonPer) debtBits.push(`+1 Poison per ${d.debtPoisonPer} Debt steps`);
  if (d.debtDrawAt) debtBits.push(`at ${d.debtDrawAt}+ Debt draw 1 more card`);
  if (d.debtEnergyAt) debtBits.push(`at ${d.debtEnergyAt} Debt gain 1 Energy`);
  if (d.debtShow) debtBits.push(`then show the ledger and gain Block equal to your Debt, repaying nothing`);
  const debtLine = !d.debtbound || d.debtPower ? ""
    : ` <b style="color:#ffb3a0">📜 Debtbound — the ledger you owe is a weapon (1 Debt step per 25 gold of Paper Credit debt, counted up to 8): ${debtBits.join(", ")}. With a clear ledger it pays only its printed line.</b>`;
  const briarBits = [];
  if (d.briarDmgPer === 1) briarBits.push(`+1 damage per Briar step`);
  if (d.briarDmgPer === 2) briarBits.push(`+1 damage per 2 Briar steps`);
  if (d.briarBlkPer) briarBits.push(`+1 Block per Briar step`);
  if (d.briarPoisonPer) briarBits.push(`+1 Poison per ${d.briarPoisonPer} Briar steps`);
  if (d.briarDrawAt) briarBits.push(`at ${d.briarDrawAt}+ Briar draw 1 more card`);
  if (d.briarEnergyAt) briarBits.push(`at ${d.briarEnergyAt} Briar gain 1 Energy`);
  if (d.briarFan) briarBits.push(`then fan the hedge and gain Block equal to your Briar, spending no thorn`);
  const briarLine = !d.briar || d.briarPower ? ""
    : ` <b style="color:#9fe870">🌵 Briar — the thorns you wear are a weapon (1 Briar step per 2 Thorns standing on you, counted up to 8): ${briarBits.join(", ")}. Bare skin pays only its printed line.</b>`;
  const mightBits = [];
  if (d.mightDmgPer === 1) mightBits.push(`+1 damage per Might step, and your Strength already rides the blow — it counts twice`);
  if (d.mightDmgPer === 2) mightBits.push(`+1 damage per 2 Might steps, and your Strength already rides the blow — it counts twice`);
  if (d.mightBlkPer) mightBits.push(`+1 Block per Might step`);
  if (d.mightPoisonPer) mightBits.push(`+1 Poison per ${d.mightPoisonPer} Might steps`);
  if (d.mightDrawAt) mightBits.push(`at ${d.mightDrawAt}+ Might draw 1 more card`);
  if (d.mightEnergyAt) mightBits.push(`at ${d.mightEnergyAt} Might gain 1 Energy`);
  if (d.mightFlex) mightBits.push(`then flex and gain Block equal to your Might, spending no Strength`);
  const mightLine = !d.might || d.mightPower ? ""
    : ` <b style="color:#ffb3a0">💪 Might — your Strength counts twice (1 Might step per point of Strength standing on you, counted up to 8): ${mightBits.join(", ")}. Weak arms pay only its printed line.</b>`;
  const graceBits = [];
  if (d.graceDmgPer === 1) graceBits.push(`+1 damage per Grace step`);
  if (d.graceDmgPer === 2) graceBits.push(`+1 damage per 2 Grace steps`);
  if (d.graceBlkPer) graceBits.push(`+1 Block per Grace step, and your Dexterity already rides the guard — it counts twice`);
  if (d.gracePoisonPer) graceBits.push(`+1 Poison per ${d.gracePoisonPer} Grace steps`);
  if (d.graceDrawAt) graceBits.push(`at ${d.graceDrawAt}+ Grace draw 1 more card`);
  if (d.graceEnergyAt) graceBits.push(`at ${d.graceEnergyAt} Grace gain 1 Energy`);
  if (d.gracePirouette) graceBits.push(`then pirouette and gain Block equal to your Grace, spending no Dexterity`);
  const graceLine = !d.grace || d.gracePower ? ""
    : ` <b style="color:#a8e6ff">🩰 Grace — your Dexterity counts twice (1 Grace step per point of Dexterity standing on you, counted up to 8): ${graceBits.join(", ")}. Stiff feet pay only its printed line.</b>`;
  const tyrantBits = [];
  if (d.tyrantDmgPer === 1) tyrantBits.push(`+1 damage per Tyrant step`);
  if (d.tyrantDmgPer === 2) tyrantBits.push(`+1 damage per 2 Tyrant steps`);
  if (d.tyrantBlkPer) tyrantBits.push(`+1 Block per Tyrant step`);
  if (d.tyrantPoisonPer) tyrantBits.push(`+1 Poison per ${d.tyrantPoisonPer} Tyrant steps`);
  if (d.tyrantDrawAt) tyrantBits.push(`at ${d.tyrantDrawAt}+ Tyrant draw 1 more card`);
  if (d.tyrantEnergyAt) tyrantBits.push(`at ${d.tyrantEnergyAt} Tyrant gain 1 Energy`);
  if (d.tyrantBow) tyrantBits.push(`then bow to no one and gain Block equal to your Tyrant, spending none of their Strength`);
  const tyrantLine = !d.tyrant || d.tyrantPower ? ""
    : ` <b style="color:#ffd98a">👑 Tyrant — their Strength turned against them (1 Tyrant step per point of total Strength on living spirits, counted up to 8): ${tyrantBits.join(", ")}. A meek room pays only its printed line.</b>`;
  const burdenBits = [];
  if (d.burdenDmgPer === 1) burdenBits.push(`+1 damage per Burden step`);
  if (d.burdenDmgPer === 2) burdenBits.push(`+1 damage per 2 Burden steps`);
  if (d.burdenBlkPer) burdenBits.push(`+1 Block per Burden step`);
  if (d.burdenPoisonPer) burdenBits.push(`+1 Poison per ${d.burdenPoisonPer} Burden steps`);
  if (d.burdenDrawAt) burdenBits.push(`at ${d.burdenDrawAt}+ Burden draw 1 more card`);
  if (d.burdenEnergyAt) burdenBits.push(`at ${d.burdenEnergyAt} Burden gain 1 Energy`);
  if (d.burdenShoulder) burdenBits.push(`then shoulder the load and gain Block equal to your Burden, cleansing neither Weak nor Vulnerable`);
  const burdenLine = !d.burden || d.burdenPower ? ""
    : ` <b style="color:#d8b8ff">🎒 Burden — the curses on you are carried, not merely suffered (2 Burden steps per stack of your Weak and Vulnerable combined, counted up to 8): ${burdenBits.join(", ")}. Clean shoulders pay only its printed line.</b>`;
  const plateBits = [];
  if (d.plateDmgPer === 1) plateBits.push(`+1 damage per Plate step`);
  if (d.plateDmgPer === 2) plateBits.push(`+1 damage per 2 Plate steps`);
  if (d.plateBlkPer) plateBits.push(`+1 Block per Plate step`);
  if (d.platePoisonPer) plateBits.push(`+1 Poison per ${d.platePoisonPer} Plate steps`);
  if (d.plateDrawAt) plateBits.push(`at ${d.plateDrawAt}+ Plate draw 1 more card`);
  if (d.plateEnergyAt) plateBits.push(`at ${d.plateEnergyAt} Plate gain 1 Energy`);
  if (d.plateRing) plateBits.push(`then ring the plates and gain Block equal to your Plate, spending no Plated Armor`);
  const plateLine = !d.plate || d.platePower ? ""
    : ` <b style="color:#cfd8dc">🛡️ Plate — the armor standing on you is a weapon (1 Plate step per point of Plated Armor, counted up to 8): ${plateBits.join(", ")}. Unarmored pays only its printed line.</b>`;
  const householdBits = [];
  if (d.householdDmgPer === 1) householdBits.push(`+1 damage per Household step`);
  if (d.householdDmgPer === 2) householdBits.push(`+1 damage per 2 Household steps`);
  if (d.householdBlkPer) householdBits.push(`+1 Block per Household step`);
  if (d.householdPoisonPer) householdBits.push(`+1 Poison per ${d.householdPoisonPer} Household steps`);
  if (d.householdDrawAt) householdBits.push(`at ${d.householdDrawAt}+ Household draw 1 more card`);
  if (d.householdEnergyAt) householdBits.push(`at ${d.householdEnergyAt} Household gain 1 Energy`);
  if (d.householdWitness) householdBits.push(`then call the household to witness and gain Block equal to your Household, spending none of their power`);
  const householdLine = !d.household || d.householdPower ? ""
    : ` <b style="color:#ffd9a8">🏠 Household — the servants beside you are a weapon (1 Household step per 2 total power of your paper servant and Soulbound Servant, counted up to 8): ${householdBits.join(", ")}. An empty room pays only its printed line.</b>`;
  const toppleBits = [];
  if (d.toppleDmgPer === 1) toppleBits.push(`+1 damage per Topple step`);
  if (d.toppleDmgPer === 2) toppleBits.push(`+1 damage per 2 Topple steps`);
  if (d.toppleBlkPer) toppleBits.push(`+1 Block per Topple step`);
  if (d.topplePoisonPer) toppleBits.push(`+1 Poison per ${d.topplePoisonPer} Topple steps`);
  if (d.toppleDrawAt) toppleBits.push(`at ${d.toppleDrawAt}+ Topple draw 1 more card`);
  if (d.toppleEnergyAt) toppleBits.push(`at ${d.toppleEnergyAt} Topple gain 1 Energy`);
  if (d.toppleLean) toppleBits.push(`then lean on the sway and gain Block equal to your Topple, spending no Poise`);
  const toppleLine = !d.topple || d.topplePower ? ""
    : ` <b style="color:#8ad8ff">💫 Topple — their cracked legs are a weapon (1 Topple step per 6 total Poise missing across living spirits, counted up to 8): ${toppleBits.join(", ")}. Steady legs pay only its printed line.</b>`;
  const decreeBits = [];
  if (d.decreeDmgPer === 1) decreeBits.push(`+1 damage per Decree step`);
  if (d.decreeDmgPer === 2) decreeBits.push(`+1 damage per 2 Decree steps`);
  if (d.decreeBlkPer) decreeBits.push(`+1 Block per Decree step`);
  if (d.decreePoisonPer) decreeBits.push(`+1 Poison per ${d.decreePoisonPer} Decree steps`);
  if (d.decreeDrawAt) decreeBits.push(`at ${d.decreeDrawAt}+ Decree draw 1 more card`);
  if (d.decreeEnergyAt) decreeBits.push(`at ${d.decreeEnergyAt} Decree gain 1 Energy`);
  if (d.decreeProclaim) decreeBits.push(`then read the laws aloud and gain Block equal to your Decree, repealing none of them`);
  const decreeLine = !d.decree || d.decreePower ? ""
    : ` <b style="color:#ffe9a8">⚖️ Decree — the laws you signed are a weapon (2 Decree steps per Tower Decree and Soul Pact standing on your climb, counted up to 8): ${decreeBits.join(", ")}. A climb under no law pays only its printed line.</b>`;
  const ordealBits = [];
  if (d.ordealDmgPer === 1) ordealBits.push(`+1 damage per Ordeal step`);
  if (d.ordealDmgPer === 2) ordealBits.push(`+1 damage per 2 Ordeal steps`);
  if (d.ordealBlkPer) ordealBits.push(`+1 Block per Ordeal step`);
  if (d.ordealPoisonPer) ordealBits.push(`+1 Poison per ${d.ordealPoisonPer} Ordeal steps`);
  if (d.ordealDrawAt) ordealBits.push(`at ${d.ordealDrawAt}+ Ordeal draw 1 more card`);
  if (d.ordealEnergyAt) ordealBits.push(`at ${d.ordealEnergyAt} Ordeal gain 1 Energy`);
  if (d.ordealShoulder) ordealBits.push(`then shoulder the climb and gain Block equal to your Ordeal, shedding none of its hardships`);
  const ordealLine = !d.ordeal || d.ordealPower ? ""
    : ` <b style="color:#ffb08a">⛓️ Ordeal — the hardships you swore are a weapon (1 Ordeal step per Ascension level and challenge modifier standing on your climb, counted up to 8): ${ordealBits.join(", ")}. A gentle climb pays only its printed line.</b>`;
  const flawBits = [];
  if (d.flawDmgPer === 1) flawBits.push(`+1 damage per Flawless step`);
  if (d.flawDmgPer === 2) flawBits.push(`+1 damage per 2 Flawless steps`);
  if (d.flawBlkPer) flawBits.push(`+1 Block per Flawless step`);
  if (d.flawPoisonPer) flawBits.push(`+1 Poison per ${d.flawPoisonPer} Flawless steps`);
  if (d.flawDrawAt) flawBits.push(`at ${d.flawDrawAt}+ Flawless draw 1 more card`);
  if (d.flawEnergyAt) flawBits.push(`at ${d.flawEnergyAt} Flawless gain 1 Energy`);
  if (d.flawKeep) flawBits.push(`then keep the chain and gain Block equal to your Flawless, spending none of the streak`);
  const flawLine = !d.flawless || d.flawPower ? ""
    : ` <b style="color:#a8ffd8">🔗 Flawless — the untouched chain is a weapon (2 Flawless steps per battle won without losing HP in your current streak, counted up to 8): ${flawBits.join(", ")}. No streak pays only its printed line.</b>`;
  const paceBits = [];
  if (d.paceDmgPer === 1) paceBits.push(`+1 damage per Pace step`);
  if (d.paceDmgPer === 2) paceBits.push(`+1 damage per 2 Pace steps`);
  if (d.paceBlkPer) paceBits.push(`+1 Block per Pace step`);
  if (d.pacePoisonPer) paceBits.push(`+1 Poison per ${d.pacePoisonPer} Pace steps`);
  if (d.paceDrawAt) paceBits.push(`at ${d.paceDrawAt}+ Pace draw 1 more card`);
  if (d.paceEnergyAt) paceBits.push(`at ${d.paceEnergyAt} Pace gain 1 Energy`);
  if (d.paceFlag) paceBits.push(`then plant the flag and gain Block equal to your Pace, spending none of the lead`);
  const paceLine = !d.pace || d.pacePower ? ""
    : ` <b style="color:#ffe28a">🏁 Pace — the lead over your rival climber is a weapon (2 Pace steps per floor you stand above the rival on the same stairs, counted up to 8): ${paceBits.join(", ")}. Tied or trailing pays only its printed line.</b>`;
  const arsenalBits = [];
  if (d.arsenalDmgPer === 1) arsenalBits.push(`+1 damage per Arsenal step`);
  if (d.arsenalDmgPer === 2) arsenalBits.push(`+1 damage per 2 Arsenal steps`);
  if (d.arsenalBlkPer) arsenalBits.push(`+1 Block per Arsenal step`);
  if (d.arsenalPoisonPer) arsenalBits.push(`+1 Poison per ${d.arsenalPoisonPer} Arsenal steps`);
  if (d.arsenalDrawAt) arsenalBits.push(`at ${d.arsenalDrawAt}+ Arsenal draw 1 more card`);
  if (d.arsenalEnergyAt) arsenalBits.push(`at ${d.arsenalEnergyAt} Arsenal gain 1 Energy`);
  if (d.arsenalSalute) arsenalBits.push(`then salute the rack and gain Block equal to your Arsenal, cooling no art down`);
  const arsenalLine = !d.arsenal || d.arsenalPower ? ""
    : ` <b style="color:#a8d8ff">⚔️ Arsenal — the relic arts still glowing are a weapon (3 Arsenal steps per active relic art standing ready off cooldown, counted up to 8): ${arsenalBits.join(", ")}. No ready art pays only its printed line.</b>`;
  const spotlightBits = [];
  if (d.spotlightDmgPer === 1) spotlightBits.push(`+1 damage per Spotlight step`);
  if (d.spotlightDmgPer === 2) spotlightBits.push(`+1 damage per 2 Spotlight steps`);
  if (d.spotlightBlkPer) spotlightBits.push(`+1 Block per Spotlight step`);
  if (d.spotlightPoisonPer) spotlightBits.push(`+1 Poison per ${d.spotlightPoisonPer} Spotlight steps`);
  if (d.spotlightDrawAt) spotlightBits.push(`at ${d.spotlightDrawAt}+ Spotlight draw 1 more card`);
  if (d.spotlightEnergyAt) spotlightBits.push(`at ${d.spotlightEnergyAt} Spotlight gain 1 Energy`);
  if (d.spotlightBask) spotlightBits.push(`then bask in the beam and gain Block equal to your Spotlight, dimming no mark`);
  const spotlightLine = !d.spotlight || d.spotlightPower ? ""
    : ` <b style="color:#ffd23c">🔆 Spotlight — how long the lantern's Focus has burned is a weapon (2 Spotlight steps per turn the mark has held on one spirit, counted up to 8): ${spotlightBits.join(", ")}. No mark pays only its printed line.</b>`;
  const casedBits = [];
  if (d.casedDmgPer === 1) casedBits.push(`+1 damage per Cased step`);
  if (d.casedDmgPer === 2) casedBits.push(`+1 damage per 2 Cased steps`);
  if (d.casedBlkPer) casedBits.push(`+1 Block per Cased step`);
  if (d.casedPoisonPer) casedBits.push(`+1 Poison per ${d.casedPoisonPer} Cased steps`);
  if (d.casedDrawAt) casedBits.push(`at ${d.casedDrawAt}+ Cased draw 1 more card`);
  if (d.casedEnergyAt) casedBits.push(`at ${d.casedEnergyAt} Cased gain 1 Energy`);
  if (d.casedAnswer) casedBits.push(`then answer the case and gain Block equal to your Cased, emptying nothing`);
  const casedLine = !d.cased || d.casedPower ? ""
    : ` <b style="color:#ffd98a">🗃️ Cased — what you set aside in the sideboard case is a weapon (3 Cased steps per talisman riding in the case, counted up to 8): ${casedBits.join(", ")}. An empty case pays only its printed line.</b>`;
  const seasonedBits = [];
  if (d.seasonedDmgPer === 1) seasonedBits.push(`+1 damage per Seasoned step`);
  if (d.seasonedDmgPer === 2) seasonedBits.push(`+1 damage per 2 Seasoned steps`);
  if (d.seasonedBlkPer) seasonedBits.push(`+1 Block per Seasoned step`);
  if (d.seasonedPoisonPer) seasonedBits.push(`+1 Poison per ${d.seasonedPoisonPer} Seasoned steps`);
  if (d.seasonedDrawAt) seasonedBits.push(`at ${d.seasonedDrawAt}+ Seasoned draw 1 more card`);
  if (d.seasonedEnergyAt) seasonedBits.push(`at ${d.seasonedEnergyAt} Seasoned gain 1 Energy`);
  if (d.seasonedSalute) seasonedBits.push(`then salute the veterans and gain Block equal to your Seasoned, spending no tier`);
  const seasonedLine = !d.seasoned || d.seasonedPower ? ""
    : ` <b style="color:#ffd98a">✒️ Seasoned — the inscriptions your deck has earned are a weapon (2 Seasoned steps per total mastery tier standing in your deck, counted up to 8): ${seasonedBits.join(", ")}. A green deck pays only its printed line.</b>`;
  const momentumBits = [];
  if (d.momentumDmgPer === 1) momentumBits.push(`+1 damage per Momentum step`);
  if (d.momentumDmgPer === 2) momentumBits.push(`+1 damage per 2 Momentum steps`);
  if (d.momentumBlkPer) momentumBits.push(`+1 Block per Momentum step`);
  if (d.momentumPoisonPer) momentumBits.push(`+1 Poison per ${d.momentumPoisonPer} Momentum steps`);
  if (d.momentumDrawAt) momentumBits.push(`at ${d.momentumDrawAt}+ Momentum draw 1 more card`);
  if (d.momentumEnergyAt) momentumBits.push(`at ${d.momentumEnergyAt} Momentum gain 1 Energy`);
  if (d.momentumRide) momentumBits.push(`then ride the wave and gain Block equal to your Momentum, spending none of it`);
  const momentumLine = !d.momentum || d.momentumPower ? ""
    : ` <b style="color:#8affd8">🌀 Momentum — the damage already dealt is a weapon (1 Momentum step per 6 real HP removed since you last ended a turn, counted up to 8): ${momentumBits.join(", ")}. Standing still pays only its printed line.</b>`;
  const flowBits = [];
  if (d.flowDmgPer === 1) flowBits.push(`+1 damage per Flow step`);
  if (d.flowDmgPer === 2) flowBits.push(`+1 damage per 2 Flow steps`);
  if (d.flowBlkPer) flowBits.push(`+1 Block per Flow step`);
  if (d.flowPoisonPer) flowBits.push(`+1 Poison per ${d.flowPoisonPer} Flow steps`);
  if (d.flowDrawAt) flowBits.push(`at ${d.flowDrawAt}+ Flow draw 1 more card`);
  if (d.flowEnergyAt) flowBits.push(`at ${d.flowEnergyAt} Flow gain 1 Energy`);
  if (d.flowBank) flowBits.push(`then bank the current and gain Block equal to your Flow, spending none of it`);
  const flowLine = !d.flow || d.flowPower ? ""
    : ` <b style="color:#7ce7ff">🌊 Flow — the cards already drawn are a weapon (2 Flow steps per extra card drawn beyond the opening five since you last ended a turn, counted up to 8): ${flowBits.join(", ")}. A still hand pays only its printed line.</b>`;
  const retortBits = [];
  if (d.retortDmgPer === 1) retortBits.push(`+1 damage per Retort step`);
  if (d.retortDmgPer === 2) retortBits.push(`+1 damage per 2 Retort steps`);
  if (d.retortBlkPer) retortBits.push(`+1 Block per Retort step`);
  if (d.retortPoisonPer) retortBits.push(`+1 Poison per ${d.retortPoisonPer} Retort steps`);
  if (d.retortDrawAt) retortBits.push(`at ${d.retortDrawAt}+ Retort draw 1 more card`);
  if (d.retortEnergyAt) retortBits.push(`at ${d.retortEnergyAt} Retort gain 1 Energy`);
  if (d.retortAnswer) retortBits.push(`then answer in kind and gain Block equal to your Retort, spending none of the hurt`);
  const retortLine = !d.retort || d.retortPower ? ""
    : ` <b style="color:#ff8a7a">🗡️ Retort — the wound already taken is a weapon (1 Retort step per 3 real HP lost to spirits since you last ended a turn, counted up to 8; blocked blows and blood you pay yourself never count): ${retortBits.join(", ")}. An unmarked turn pays only its printed line.</b>`;
  const litwickBits = [];
  if (d.litwickDmgPer === 1) litwickBits.push(`+1 damage per Litwick step`);
  if (d.litwickDmgPer === 2) litwickBits.push(`+1 damage per 2 Litwick steps`);
  if (d.litwickBlkPer) litwickBits.push(`+1 Block per Litwick step`);
  if (d.litwickPoisonPer) litwickBits.push(`+1 Poison per ${d.litwickPoisonPer} Litwick steps`);
  if (d.litwickDrawAt) litwickBits.push(`at ${d.litwickDrawAt}+ Litwick draw 1 more card`);
  if (d.litwickEnergyAt) litwickBits.push(`at ${d.litwickEnergyAt} Litwick gain 1 Energy`);
  if (d.litwickSparks) litwickBits.push(`then stand in the sparks and gain Block equal to your Litwick, shortening no fuse`);
  const litwickLine = !d.litwick || d.litwickPower ? ""
    : ` <b style="color:#ffc46b">🧨 Litwick — the fuses already burning are a weapon (3 Litwick steps per lit fuse still ticking, counted up to 8): ${litwickBits.join(", ")}. An unlit room pays only its printed line.</b>`;
  const glassBits = [];
  if (d.glassDmgPer === 1) glassBits.push(`+1 damage per Glass step`);
  if (d.glassDmgPer === 2) glassBits.push(`+1 damage per 2 Glass steps`);
  if (d.glassBlkPer) glassBits.push(`+1 Block per Glass step`);
  if (d.glassPoisonPer) glassBits.push(`+1 Poison per ${d.glassPoisonPer} Glass steps`);
  if (d.glassDrawAt) glassBits.push(`at ${d.glassDrawAt}+ Glass draw 1 more card`);
  if (d.glassEnergyAt) glassBits.push(`at ${d.glassEnergyAt} Glass gain 1 Energy`);
  if (d.glassBow) glassBits.push(`then bow to the hall and gain Block equal to your Glass, shattering no copy early`);
  const glassLine = !d.glassbound || d.glassPower ? ""
    : ` <b style="color:#bfe9ff">🪞 Glassbound — the reflections already standing in your hand are a weapon (3 Glass steps per Ephemeral copy still unplayed, counted up to 8): ${glassBits.join(", ")}. A hand with no reflections pays only its printed line.</b>`;
  const quiverBits = [];
  if (d.quiverDmgPer === 1) quiverBits.push(`+1 damage per Quiver step`);
  if (d.quiverDmgPer === 2) quiverBits.push(`+1 damage per 2 Quiver steps`);
  if (d.quiverBlkPer) quiverBits.push(`+1 Block per Quiver step`);
  if (d.quiverPoisonPer) quiverBits.push(`+1 Poison per ${d.quiverPoisonPer} Quiver steps`);
  if (d.quiverDrawAt) quiverBits.push(`at ${d.quiverDrawAt}+ Quiver draw 1 more card`);
  if (d.quiverEnergyAt) quiverBits.push(`at ${d.quiverEnergyAt} Quiver gain 1 Energy`);
  if (d.quiverRattle) quiverBits.push(`then rattle the quiver and gain Block equal to your Quiver, throwing no dart`);
  const quiverLine = !d.quiver || d.quiverPower ? ""
    : ` <b style="color:#ffd98a">🏹 Quiver — the Paper Darts still unthrown in your hand are a weapon (3 Quiver steps per dart riding in the quiver, counted up to 8): ${quiverBits.join(", ")}. An empty quiver pays only its printed line.</b>`;
  const bannerBits = [];
  if (d.bannerDmgPer === 1) bannerBits.push(`+1 damage per Banner step`);
  if (d.bannerDmgPer === 2) bannerBits.push(`+1 damage per 2 Banner steps`);
  if (d.bannerBlkPer) bannerBits.push(`+1 Block per Banner step`);
  if (d.bannerPoisonPer) bannerBits.push(`+1 Poison per ${d.bannerPoisonPer} Banner steps`);
  if (d.bannerDrawAt) bannerBits.push(`at ${d.bannerDrawAt}+ Banner draw 1 more card`);
  if (d.bannerEnergyAt) bannerBits.push(`at ${d.bannerEnergyAt} Banner gain 1 Energy`);
  if (d.bannerSalute) bannerBits.push(`then salute the banners and gain Block equal to your Banner, lowering none of them`);
  const bannerLine = !d.banner || d.bannerPower ? ""
    : ` <b style="color:#ff9a8a">🚩 Banner — every Power raised this combat is a banner still flying (3 Banner steps per Power played, counted up to 8): ${bannerBits.join(", ")}. Bare poles pay only its printed line.</b>`;
  const reapBits = [];
  if (d.reapDmgPer === 1) reapBits.push(`+1 damage per Reap step`);
  if (d.reapDmgPer === 2) reapBits.push(`+1 damage per 2 Reap steps`);
  if (d.reapBlkPer) reapBits.push(`+1 Block per Reap step`);
  if (d.reapPoisonPer) reapBits.push(`+1 Poison per ${d.reapPoisonPer} Reap steps`);
  if (d.reapDrawAt) reapBits.push(`at ${d.reapDrawAt}+ Reap draw 1 more card`);
  if (d.reapEnergyAt) reapBits.push(`at ${d.reapEnergyAt} Reap gain 1 Energy`);
  if (d.reapGather) reapBits.push(`then gather the harvest and gain Block equal to your Reap, unbinding no sheaf`);
  const reapLine = !d.reap || d.reapPower ? ""
    : ` <b style="color:#e8d98a">🌾 Reap — every spirit reaped this combat is a sheaf in the basket (3 Reap steps per spirit banished or bottled, counted up to 8): ${reapBits.join(", ")}. An empty field pays only its printed line.</b>`;
  const chorusBits = [];
  if (d.chorusDmgPer === 1) chorusBits.push(`+1 damage per Chorus step`);
  if (d.chorusDmgPer === 2) chorusBits.push(`+1 damage per 2 Chorus steps`);
  if (d.chorusBlkPer) chorusBits.push(`+1 Block per Chorus step`);
  if (d.chorusPoisonPer) chorusBits.push(`+1 Poison per ${d.chorusPoisonPer} Chorus steps`);
  if (d.chorusDrawAt) chorusBits.push(`at ${d.chorusDrawAt}+ Chorus draw 1 more card`);
  if (d.chorusEnergyAt) chorusBits.push(`at ${d.chorusEnergyAt} Chorus gain 1 Energy`);
  if (d.chorusSwell) chorusBits.push(`then let the choir swell and gain Block equal to your Chorus, silencing no voice`);
  const chorusLine = !d.chorus || d.chorusPower ? ""
    : ` <b style="color:#a8e8d9">🎶 Chorus — every different talisman sung this combat is a voice in the chorus (1 Chorus step per distinct card played, counted up to 8; repeats add no voice): ${chorusBits.join(", ")}. A silent hall pays only its printed line.</b>`;
  const shieldBits = [];
  if (d.shieldDmgPer === 1) shieldBits.push(`+1 damage per Shieldwall step`);
  if (d.shieldDmgPer === 2) shieldBits.push(`+1 damage per 2 Shieldwall steps`);
  if (d.shieldBlkPer) shieldBits.push(`+1 Block per Shieldwall step`);
  if (d.shieldPoisonPer) shieldBits.push(`+1 Poison per ${d.shieldPoisonPer} Shieldwall steps`);
  if (d.shieldDrawAt) shieldBits.push(`at ${d.shieldDrawAt}+ Shieldwall draw 1 more card`);
  if (d.shieldEnergyAt) shieldBits.push(`at ${d.shieldEnergyAt} Shieldwall gain 1 Energy`);
  if (d.shieldBrace) shieldBits.push(`then brace behind the wall and gain Block equal to your Shieldwall, lowering no stone`);
  const shieldLine = !d.shieldwall || d.shieldPower ? ""
    : ` <b style="color:#9fc8ff">🧱 Shieldwall — the blow your Block already swallowed is a weapon (1 Shieldwall step per 3 damage blocked since you last ended a turn, counted up to 8; damage that lands raises no wall): ${shieldBits.join(", ")}. An untested wall pays only its printed line.</b>`;
  const mendBits = [];
  if (d.mendDmgPer === 1) mendBits.push(`+1 damage per Mending step`);
  if (d.mendDmgPer === 2) mendBits.push(`+1 damage per 2 Mending steps`);
  if (d.mendBlkPer) mendBits.push(`+1 Block per Mending step`);
  if (d.mendPoisonPer) mendBits.push(`+1 Poison per ${d.mendPoisonPer} Mending steps`);
  if (d.mendDrawAt) mendBits.push(`at ${d.mendDrawAt}+ Mending draw 1 more card`);
  if (d.mendEnergyAt) mendBits.push(`at ${d.mendEnergyAt} Mending gain 1 Energy`);
  if (d.mendBind) mendBits.push(`then bind the wound and gain Block equal to your Mending, unclosing nothing`);
  const mendLine = !d.mending || d.mendPower ? ""
    : ` <b style="color:#ffb3c8">🩹 Mending — the wound that closed is a weapon (1 Mending step per 3 HP actually mended this combat, counted up to 8; overheal past full health mends nothing): ${mendBits.join(", ")}. An unmended body pays only its printed line.</b>`;
  const furnaceBits = [];
  if (d.furnaceDmgPer === 1) furnaceBits.push(`+1 damage per Furnace step`);
  if (d.furnaceDmgPer === 2) furnaceBits.push(`+1 damage per 2 Furnace steps`);
  if (d.furnaceBlkPer) furnaceBits.push(`+1 Block per Furnace step`);
  if (d.furnacePoisonPer) furnaceBits.push(`+1 Poison per ${d.furnacePoisonPer} Furnace steps`);
  if (d.furnaceDrawAt) furnaceBits.push(`at ${d.furnaceDrawAt}+ Furnace draw 1 more card`);
  if (d.furnaceEnergyAt) furnaceBits.push(`at ${d.furnaceEnergyAt} Furnace gain 1 Energy`);
  if (d.furnaceStoke) furnaceBits.push(`then stoke the coals and gain Block equal to your Furnace, cooling nothing`);
  const furnaceLine = !d.furnace || d.furnacePower ? ""
    : ` <b style="color:#ffb35c">♨️ Furnace — the Energy already spent is a weapon (2 Furnace steps per Energy paid for talismans this turn, counted up to 8; Energy still held feeds nothing, and this talisman never feeds its own line): ${furnaceBits.join(", ")}. A cold opening pays only its printed line.</b>`;
  const crossfireBits = [];
  if (d.crossfireDmgPer === 1) crossfireBits.push(`+1 damage per Crossfire step`);
  if (d.crossfireDmgPer === 2) crossfireBits.push(`+1 damage per 2 Crossfire steps`);
  if (d.crossfireBlkPer) crossfireBits.push(`+1 Block per Crossfire step`);
  if (d.crossfirePoisonPer) crossfireBits.push(`+1 Poison per ${d.crossfirePoisonPer} Crossfire steps`);
  if (d.crossfireDrawAt) crossfireBits.push(`at ${d.crossfireDrawAt}+ Crossfire draw 1 more card`);
  if (d.crossfireEnergyAt) crossfireBits.push(`at ${d.crossfireEnergyAt} Crossfire gain 1 Energy`);
  if (d.crossfireStand) crossfireBits.push(`then stand in the crossfire and gain Block equal to your Crossfire, turning no weapon aside`);
  const crossfireLine = !d.crossfire || d.crossfirePower ? ""
    : ` <b style="color:#ffd166">🎇 Crossfire — every raised weapon is a weapon (3 Crossfire steps per living spirit telegraphing an attack, counted up to 8; one blow is one voice however hard or often it lands, and Weak silences none): ${crossfireBits.join(", ")}. A quiet room pays only its printed line.</b>`;
  const reelBits = [];
  if (d.reelDmgPer === 1) reelBits.push(`+1 damage per Reeling step`);
  if (d.reelDmgPer === 2) reelBits.push(`+1 damage per 2 Reeling steps`);
  if (d.reelBlkPer) reelBits.push(`+1 Block per Reeling step`);
  if (d.reelPoisonPer) reelBits.push(`+1 Poison per ${d.reelPoisonPer} Reeling steps`);
  if (d.reelDrawAt) reelBits.push(`at ${d.reelDrawAt}+ Reeling draw 1 more card`);
  if (d.reelEnergyAt) reelBits.push(`at ${d.reelEnergyAt} Reeling gain 1 Energy`);
  if (d.reelSteady) reelBits.push(`then steady yourself and gain Block equal to your Reeling, setting no spirit upright`);
  const reelLine = !d.reeling || d.reelPower ? ""
    : ` <b style="color:#7ce7ff">🥴 Reeling — a spirit on its knees is a weapon (3 Reeling steps per living staggered spirit, counted up to 8; break their poise first and strike before they rise): ${reelBits.join(", ")}. Steady feet pay only its printed line.</b>`;
  const schemeBits = [];
  if (d.schemeDmgPer === 1) schemeBits.push(`+1 damage per Scheme step`);
  if (d.schemeDmgPer === 2) schemeBits.push(`+1 damage per 2 Scheme steps`);
  if (d.schemeBlkPer) schemeBits.push(`+1 Block per Scheme step`);
  if (d.schemePoisonPer) schemeBits.push(`+1 Poison per ${d.schemePoisonPer} Scheme steps`);
  if (d.schemeDrawAt) schemeBits.push(`at ${d.schemeDrawAt}+ Scheme draw 1 more card`);
  if (d.schemeEnergyAt) schemeBits.push(`at ${d.schemeEnergyAt} Scheme gain 1 Energy`);
  if (d.schemeListen) schemeBits.push(`then listen in and gain Block equal to your Scheme, exposing no plan`);
  const schemeLine = !d.scheme || d.schemePower ? ""
    : ` <b style="color:#c9a7ff">🕸️ Scheme — a whispered plan is a weapon (3 Scheme steps per living spirit telegraphing a buff, debuff, block or trick, counted up to 8; attacks and flights whisper nothing): ${schemeBits.join(", ")}. An honest room pays only its printed line.</b>`;
  const afflictBits = [];
  if (d.afflictDmgPer === 1) afflictBits.push(`+1 damage per Afflict step`);
  if (d.afflictDmgPer === 2) afflictBits.push(`+1 damage per 2 Afflict steps`);
  if (d.afflictBlkPer) afflictBits.push(`+1 Block per Afflict step`);
  if (d.afflictPoisonPer) afflictBits.push(`+1 Poison per ${d.afflictPoisonPer} Afflict steps`);
  if (d.afflictDrawAt) afflictBits.push(`at ${d.afflictDrawAt}+ Afflict draw 1 more card`);
  if (d.afflictEnergyAt) afflictBits.push(`at ${d.afflictEnergyAt} Afflict gain 1 Energy`);
  if (d.afflictBreathe) afflictBits.push(`then breathe it in and gain Block equal to your Afflict, cleansing nothing`);
  const afflictLine = !d.afflict || d.afflictPower ? ""
    : ` <b style="color:#b8f26d">🦠 Affliction — a marked spirit is a weapon (3 Afflict steps per living spirit carrying Poison, Burn, Weak or Vulnerable, counted once however deep the stacks run, up to 8): ${afflictBits.join(", ")}. A healthy room pays only its printed line.</b>`;
  const rearBits = [];
  if (d.rearguardDmgPer === 1) rearBits.push(`+1 damage per Rearguard step`);
  if (d.rearguardDmgPer === 2) rearBits.push(`+1 damage per 2 Rearguard steps`);
  if (d.rearguardBlkPer) rearBits.push(`+1 Block per Rearguard step`);
  if (d.rearguardPoisonPer) rearBits.push(`+1 Poison per ${d.rearguardPoisonPer} Rearguard steps`);
  if (d.rearguardDrawAt) rearBits.push(`at ${d.rearguardDrawAt}+ Rearguard draw 1 more card`);
  if (d.rearguardEnergyAt) rearBits.push(`at ${d.rearguardEnergyAt} Rearguard gain 1 Energy`);
  if (d.rearguardPeer) rearBits.push(`then peer past the screen and gain Block equal to your Rearguard, moving nobody`);
  const rearLine = !d.rearguard || d.rearguardPower ? ""
    : ` <b style="color:#ffc4a3">🏰 Rearguard — the sheltered rank is a weapon (3 Rearguard steps per living spirit standing in the back row, counted up to 8): ${rearBits.join(", ")}. A front-only room pays only its printed line.</b>`;
  const cullBits = [];
  if (d.cullDmgPer === 1) cullBits.push(`+1 damage per Cull step`);
  if (d.cullDmgPer === 2) cullBits.push(`+1 damage per 2 Cull steps`);
  if (d.cullBlkPer) cullBits.push(`+1 Block per Cull step`);
  if (d.cullPoisonPer) cullBits.push(`+1 Poison per ${d.cullPoisonPer} Cull steps`);
  if (d.cullDrawAt) cullBits.push(`at ${d.cullDrawAt}+ Cull draw 1 more card`);
  if (d.cullEnergyAt) cullBits.push(`at ${d.cullEnergyAt} Cull gain 1 Energy`);
  if (d.cullMark) cullBits.push(`then mark the wounded and gain Block equal to your Cull, healing nobody`);
  const cullLine = !d.cull || d.cullPower ? ""
    : ` <b style="color:#ff9a8a">🐺 Cull — a spirit at half health or below is a weapon (3 Cull steps per living wounded spirit, counted once however deep the wound runs, up to 8): ${cullBits.join(", ")}. An unwounded room pays only its printed line.</b>`;
  const vigilBits = [];
  if (d.vigilDmgPer === 1) vigilBits.push(`+1 damage per Vigil step`);
  if (d.vigilDmgPer === 2) vigilBits.push(`+1 damage per 2 Vigil steps`);
  if (d.vigilBlkPer) vigilBits.push(`+1 Block per Vigil step`);
  if (d.vigilPoisonPer) vigilBits.push(`+1 Poison per ${d.vigilPoisonPer} Vigil steps`);
  if (d.vigilDrawAt) vigilBits.push(`at ${d.vigilDrawAt}+ Vigil draw 1 more card`);
  if (d.vigilEnergyAt) vigilBits.push(`at ${d.vigilEnergyAt} Vigil gain 1 Energy`);
  if (d.vigilKeep) vigilBits.push(`then keep the watch and gain Block equal to your Vigil, spending no kept talisman`);
  const vigilLine = !d.vigil || d.vigilPower ? ""
    : ` <b style="color:#ffe9a8">🕯️ Vigil — a kept talisman is a weapon (3 Vigil steps per Retain talisman standing unplayed in your hand, up to 8): ${vigilBits.join(", ")}. An empty watch pays only its printed line.</b>`;
  const harmonyBits = [];
  if (d.harmonyDmgPer === 1) harmonyBits.push(`+1 damage per Harmony step`);
  if (d.harmonyDmgPer === 2) harmonyBits.push(`+1 damage per 2 Harmony steps`);
  if (d.harmonyBlkPer) harmonyBits.push(`+1 Block per Harmony step`);
  if (d.harmonyPoisonPer) harmonyBits.push(`+1 Poison per ${d.harmonyPoisonPer} Harmony steps`);
  if (d.harmonyDrawAt) harmonyBits.push(`at ${d.harmonyDrawAt}+ Harmony draw 1 more card`);
  if (d.harmonyEnergyAt) harmonyBits.push(`at ${d.harmonyEnergyAt} Harmony gain 1 Energy`);
  if (d.harmonyTune) harmonyBits.push(`then tune the chord and gain Block equal to your Harmony, silencing no school`);
  const harmonyLine = !d.harmony || d.harmonyPower ? ""
    : ` <b style="color:#a8e6ff">🎼 Harmony — four schools, one chord (2 Harmony steps per different school sung this combat, up to 8): ${harmonyBits.join(", ")}. Silent strings pay only their printed line.</b>`;
  const titheBits = [];
  if (d.titheDmgPer === 1) titheBits.push(`+1 damage per Tithe step`);
  if (d.titheDmgPer === 2) titheBits.push(`+1 damage per 2 Tithe steps`);
  if (d.titheBlkPer) titheBits.push(`+1 Block per Tithe step`);
  if (d.tithePoisonPer) titheBits.push(`+1 Poison per ${d.tithePoisonPer} Tithe steps`);
  if (d.titheDrawAt) titheBits.push(`at ${d.titheDrawAt}+ Tithe draw 1 more card`);
  if (d.titheEnergyAt) titheBits.push(`at ${d.titheEnergyAt} Tithe gain 1 Energy`);
  if (d.titheReceipt) titheBits.push(`then present the receipt and gain Block equal to your Tithe, refunding no blood`);
  const titheLine = !d.tithe || d.tithePower ? ""
    : ` <b style="color:#ff8a9a">🩸 Tithe — blood you chose to pay is a weapon (1 Tithe step per 3 HP paid this combat to Blood Price talismans or the Blood Wick, up to 8; spirit damage and a Doubt's sting pay no tithe): ${titheBits.join(", ")}. An unpaid ledger pays only its printed line.</b>`;
  const quaffBits = [];
  if (d.quaffDmgPer === 1) quaffBits.push(`+1 damage per Quaff step`);
  if (d.quaffDmgPer === 2) quaffBits.push(`+1 damage per 2 Quaff steps`);
  if (d.quaffBlkPer) quaffBits.push(`+1 Block per Quaff step`);
  if (d.quaffPoisonPer) quaffBits.push(`+1 Poison per ${d.quaffPoisonPer} Quaff steps`);
  if (d.quaffDrawAt) quaffBits.push(`at ${d.quaffDrawAt}+ Quaff draw 1 more card`);
  if (d.quaffEnergyAt) quaffBits.push(`at ${d.quaffEnergyAt} Quaff gain 1 Energy`);
  if (d.quaffDregs) quaffBits.push(`then drain the dregs and gain Block equal to your Quaff, refilling no bottle`);
  const quaffLine = !d.quaff || d.quaffPower ? ""
    : ` <b style="color:#8ae8c8">🍶 Quaff — the empty bottle is a weapon (3 Quaff steps per elixir drunk this combat, a Grand Elixir counts 6, up to 8; brewing is not drinking): ${quaffBits.join(", ")}. A dry throat pays only its printed line.</b>`;
  const omenBits = [];
  if (d.omenDmgPer === 1) omenBits.push(`+1 damage per Omen step`);
  if (d.omenDmgPer === 2) omenBits.push(`+1 damage per 2 Omen steps`);
  if (d.omenBlkPer) omenBits.push(`+1 Block per Omen step`);
  if (d.omenPoisonPer) omenBits.push(`+1 Poison per ${d.omenPoisonPer} Omen steps`);
  if (d.omenDrawAt) omenBits.push(`at ${d.omenDrawAt}+ Omen draw 1 more card`);
  if (d.omenEnergyAt) omenBits.push(`at ${d.omenEnergyAt} Omen gain 1 Energy`);
  if (d.omenAloud) omenBits.push(`then read the omen aloud and gain Block equal to your Omen, unseeing no fate`);
  const omenLine = !d.omen || d.omenPower ? ""
    : ` <b style="color:#c8a8ff">🔮 Omen — a fate read is a weapon (2 Omen steps per talisman scried this combat, up to 8; drawing sight unseen reads nothing, and a buried fate was still read): ${omenBits.join(", ")}. An unread fate pays only its printed line.</b>`;
  const shedfallBits = [];
  if (d.shedfallDmgPer === 1) shedfallBits.push(`+1 damage per Shedfall step`);
  if (d.shedfallDmgPer === 2) shedfallBits.push(`+1 damage per 2 Shedfall steps`);
  if (d.shedfallBlkPer) shedfallBits.push(`+1 Block per Shedfall step`);
  if (d.shedfallPoisonPer) shedfallBits.push(`+1 Poison per ${d.shedfallPoisonPer} Shedfall steps`);
  if (d.shedfallDrawAt) shedfallBits.push(`at ${d.shedfallDrawAt}+ Shedfall draw 1 more card`);
  if (d.shedfallEnergyAt) shedfallBits.push(`at ${d.shedfallEnergyAt} Shedfall gain 1 Energy`);
  if (d.shedfallGather) shedfallBits.push(`then gather the fallen and gain Block equal to your Shedfall, recalling none of them`);
  const shedfallLine = !d.shedfall || d.shedfallPower ? ""
    : ` <b style="color:#ffb37a">🍂 Shedfall — what you threw away is a weapon (2 Shedfall steps per talisman discarded by an effect this combat, up to 8; the end-of-turn sweep, a scry burial and a played talisman landing in the pile throw nothing): ${shedfallBits.join(", ")}. Nothing thrown pays only its printed line.</b>`;
  const venomflowBits = [];
  if (d.venomflowDmgPer === 1) venomflowBits.push(`+1 damage per Venomflow step`);
  if (d.venomflowDmgPer === 2) venomflowBits.push(`+1 damage per 2 Venomflow steps`);
  if (d.venomflowBlkPer) venomflowBits.push(`+1 Block per Venomflow step`);
  if (d.venomflowPoisonPer) venomflowBits.push(`+1 Poison per ${d.venomflowPoisonPer} Venomflow steps`);
  if (d.venomflowDrawAt) venomflowBits.push(`at ${d.venomflowDrawAt}+ Venomflow draw 1 more card`);
  if (d.venomflowEnergyAt) venomflowBits.push(`at ${d.venomflowEnergyAt} Venomflow gain 1 Energy`);
  if (d.venomflowDrink) venomflowBits.push(`then drink deep and gain Block equal to your Venomflow, draining no poison`);
  const venomflowLine = !d.venomflow || d.venomflowPower ? ""
    : ` <b style="color:#8affa8">🧪 Venomflow — the poison already ticked is a weapon (1 Venomflow step per 6 HP poison ticks have removed this combat, up to 8; applying poison and detonating it tick nothing): ${venomflowBits.join(", ")}. Still blood pays only its printed line.</b>`;
  const burnflowBits = [];
  if (d.burnflowDmgPer === 1) burnflowBits.push(`+1 damage per Burnflow step`);
  if (d.burnflowDmgPer === 2) burnflowBits.push(`+1 damage per 2 Burnflow steps`);
  if (d.burnflowBlkPer) burnflowBits.push(`+1 Block per Burnflow step`);
  if (d.burnflowBurnPer) burnflowBits.push(`+1 Burn per ${d.burnflowBurnPer} Burnflow steps`);
  if (d.burnflowDrawAt) burnflowBits.push(`at ${d.burnflowDrawAt}+ Burnflow draw 1 more card`);
  if (d.burnflowEnergyAt) burnflowBits.push(`at ${d.burnflowEnergyAt} Burnflow gain 1 Energy`);
  if (d.burnflowStoke) burnflowBits.push(`then stoke the coals and gain Block equal to your Burnflow, spending no Burn`);
  const burnflowLine = !d.burnflow || d.burnflowPower ? ""
    : ` <b style="color:#ffb35c">🔥 Burnflow — the fire already burned through is a weapon (1 Burnflow step per 6 HP burn ticks have removed this combat, up to 8; applying Burn and detonating it tick nothing): ${burnflowBits.join(", ")}. Cold ash pays only its printed line.</b>`;
  const blastBits = [];
  if (d.blastDmgPer === 1) blastBits.push(`+1 damage per Blast step`);
  if (d.blastDmgPer === 2) blastBits.push(`+1 damage per 2 Blast steps`);
  if (d.blastBlkPer) blastBits.push(`+1 Block per Blast step`);
  if (d.blastPoisonPer) blastBits.push(`+1 Poison per ${d.blastPoisonPer} Blast steps`);
  if (d.blastDrawAt) blastBits.push(`at ${d.blastDrawAt}+ Blast draw 1 more card`);
  if (d.blastEnergyAt) blastBits.push(`at ${d.blastEnergyAt} Blast gain 1 Energy`);
  if (d.blastRide) blastBits.push(`then ride the shockwave and gain Block equal to your Blast, spending no stacks`);
  const blastLine = !d.blast || d.blastPower ? ""
    : ` <b style="color:#c6ff7a">💥 Blast — the blast already blown is a weapon (1 Blast step per 6 HP Venomflame detonations have removed this combat, main blast and splash, up to 8; priming and ticks blow nothing): ${blastBits.join(", ")}. An unprimed room pays only its printed line.</b>`;
  const thornflowBits = [];
  if (d.thornflowDmgPer === 1) thornflowBits.push(`+1 damage per Thornflow step`);
  if (d.thornflowDmgPer === 2) thornflowBits.push(`+1 damage per 2 Thornflow steps`);
  if (d.thornflowBlkPer) thornflowBits.push(`+1 Block per Thornflow step`);
  if (d.thornflowPoisonPer) thornflowBits.push(`+1 Poison per ${d.thornflowPoisonPer} Thornflow steps`);
  if (d.thornflowDrawAt) thornflowBits.push(`at ${d.thornflowDrawAt}+ Thornflow draw 1 more card`);
  if (d.thornflowEnergyAt) thornflowBits.push(`at ${d.thornflowEnergyAt} Thornflow gain 1 Energy`);
  if (d.thornflowGather) thornflowBits.push(`then gather the bitten hedge and gain Block equal to your Thornflow, spending no thorn`);
  const thornflowLine = !d.thornflow || d.thornflowPower ? ""
    : ` <b style="color:#ff9ec7">🌹 Thornflow — the thorns that have already bitten are a weapon (1 Thornflow step per 6 HP your Thorns have removed this combat when spirits struck you, up to 8; untouched thorns and a Perfect Guard riposte bite nothing): ${thornflowBits.join(", ")}. An unbitten hedge pays only its printed line.</b>`;
  const servantflowBits = [];
  if (d.servantflowDmgPer === 1) servantflowBits.push(`+1 damage per Servantflow step`);
  if (d.servantflowDmgPer === 2) servantflowBits.push(`+1 damage per 2 Servantflow steps`);
  if (d.servantflowBlkPer) servantflowBits.push(`+1 Block per Servantflow step`);
  if (d.servantflowPoisonPer) servantflowBits.push(`+1 Poison per ${d.servantflowPoisonPer} Servantflow steps`);
  if (d.servantflowDrawAt) servantflowBits.push(`at ${d.servantflowDrawAt}+ Servantflow draw 1 more card`);
  if (d.servantflowEnergyAt) servantflowBits.push(`at ${d.servantflowEnergyAt} Servantflow gain 1 Energy`);
  if (d.servantflowMuster) servantflowBits.push(`then muster the household and gain Block equal to your Servantflow, spending none of their strength`);
  const servantflowLine = !d.servantflow || d.servantflowPower ? ""
    : ` <b style="color:#bfe8ff">🪶 Servantflow — the blows your household has already landed are a weapon (1 Servantflow step per 6 HP your Paper Crane and Soulbound Servant have removed this combat, up to 8; a guarding Lion, a poisoning Serpent and a released soul land no servant blow): ${servantflowBits.join(", ")}. An idle household pays only its printed line.</b>`;
  const riposteflowBits = [];
  if (d.riposteflowDmgPer === 1) riposteflowBits.push(`+1 damage per Riposteflow step`);
  if (d.riposteflowDmgPer === 2) riposteflowBits.push(`+1 damage per 2 Riposteflow steps`);
  if (d.riposteflowBlkPer) riposteflowBits.push(`+1 Block per Riposteflow step`);
  if (d.riposteflowPoisonPer) riposteflowBits.push(`+1 Poison per ${d.riposteflowPoisonPer} Riposteflow steps`);
  if (d.riposteflowDrawAt) riposteflowBits.push(`at ${d.riposteflowDrawAt}+ Riposteflow draw 1 more card`);
  if (d.riposteflowEnergyAt) riposteflowBits.push(`at ${d.riposteflowEnergyAt} Riposteflow gain 1 Energy`);
  if (d.riposteflowAnswer) riposteflowBits.push(`then answer again and gain Block equal to your Riposteflow, spending no answer`);
  const riposteflowLine = !d.riposteflow || d.riposteflowPower ? ""
    : ` <b style="color:#ffd23c">⚔️ Riposteflow — the answers your lantern has already thrown back are a weapon (1 Riposteflow step per 6 HP your Perfect Guard ripostes have removed this combat, up to 8; a blow that lands, a blow too light to answer and thorns throw nothing back): ${riposteflowBits.join(", ")}. An unanswered blow pays only its printed line.</b>`;
  const oilflowBits = [];
  if (d.oilflowDmgPer === 1) oilflowBits.push(`+1 damage per Oilflow step`);
  if (d.oilflowDmgPer === 2) oilflowBits.push(`+1 damage per 2 Oilflow steps`);
  if (d.oilflowBlkPer) oilflowBits.push(`+1 Block per Oilflow step`);
  if (d.oilflowPoisonPer) oilflowBits.push(`+1 Poison per ${d.oilflowPoisonPer} Oilflow steps`);
  if (d.oilflowDrawAt) oilflowBits.push(`at ${d.oilflowDrawAt}+ Oilflow draw 1 more card`);
  if (d.oilflowEnergyAt) oilflowBits.push(`at ${d.oilflowEnergyAt} Oilflow gain 1 Energy`);
  if (d.oilflowSmoke) oilflowBits.push(`then breathe the smoke and gain Block equal to your Oilflow, refilling no bottle`);
  const oilflowLine = !d.oilflow || d.oilflowPower ? ""
    : ` <b style="color:#ffc46b">🪔 Oilflow — the oil already burned is a weapon (3 Oilflow steps per bottle of Lantern Oil spent on oil arts this combat, up to 8; oil gained or still held burns nothing): ${oilflowBits.join(", ")}. An unburned reserve pays only its printed line.</b>`;
  const artflowBits = [];
  if (d.artflowDmgPer === 1) artflowBits.push(`+1 damage per Artflow step`);
  if (d.artflowDmgPer === 2) artflowBits.push(`+1 damage per 2 Artflow steps`);
  if (d.artflowBlkPer) artflowBits.push(`+1 Block per Artflow step`);
  if (d.artflowPoisonPer) artflowBits.push(`+1 Poison per ${d.artflowPoisonPer} Artflow steps`);
  if (d.artflowDrawAt) artflowBits.push(`at ${d.artflowDrawAt}+ Artflow draw 1 more card`);
  if (d.artflowEnergyAt) artflowBits.push(`at ${d.artflowEnergyAt} Artflow gain 1 Energy`);
  if (d.artflowBow) artflowBits.push(`then bow to the rack and gain Block equal to your Artflow, shortening no cooldown`);
  const artflowLine = !d.artflow || d.artflowPower ? ""
    : ` <b style="color:#ffe9a8">🔔 Artflow — the arts already unleashed are a weapon (3 Artflow steps per relic art spent this combat, up to 8; an art still ready or cooling unleashes nothing): ${artflowBits.join(", ")}. A silent rack pays only its printed line.</b>`;
  const afterglowBits = [];
  if (d.afterglowDmgPer === 1) afterglowBits.push(`+1 damage per Afterglow step`);
  if (d.afterglowDmgPer === 2) afterglowBits.push(`+1 damage per 2 Afterglow steps`);
  if (d.afterglowBlkPer) afterglowBits.push(`+1 Block per Afterglow step`);
  if (d.afterglowPoisonPer) afterglowBits.push(`+1 Poison per ${d.afterglowPoisonPer} Afterglow steps`);
  if (d.afterglowDrawAt) afterglowBits.push(`at ${d.afterglowDrawAt}+ Afterglow draw 1 more card`);
  if (d.afterglowEnergyAt) afterglowBits.push(`at ${d.afterglowEnergyAt} Afterglow gain 1 Energy`);
  if (d.afterglowBask) afterglowBits.push(`then bask in the glow and gain Block equal to your Afterglow, refilling no charge`);
  const afterglowLine = !d.afterglow || d.afterglowPower ? ""
    : ` <b style="color:#ffbe78">🌇 Afterglow — the ultimate already unleashed is a weapon (6 Afterglow steps per signature ultimate spent this combat, up to 8; charge still held, even at 100%, unleashes nothing): ${afterglowBits.join(", ")}. An unspent dawn pays only its printed line.</b>`;
  const stanceflowBits = [];
  if (d.stanceflowDmgPer === 1) stanceflowBits.push(`+1 damage per Stanceflow step`);
  if (d.stanceflowDmgPer === 2) stanceflowBits.push(`+1 damage per 2 Stanceflow steps`);
  if (d.stanceflowBlkPer) stanceflowBits.push(`+1 Block per Stanceflow step`);
  if (d.stanceflowPoisonPer) stanceflowBits.push(`+1 Poison per ${d.stanceflowPoisonPer} Stanceflow steps`);
  if (d.stanceflowDrawAt) stanceflowBits.push(`at ${d.stanceflowDrawAt}+ Stanceflow draw 1 more card`);
  if (d.stanceflowEnergyAt) stanceflowBits.push(`at ${d.stanceflowEnergyAt} Stanceflow gain 1 Energy`);
  if (d.stanceflowRide) stanceflowBits.push(`then ride the swing and gain Block equal to your Stanceflow, moving no stance`);
  const stanceflowLine = !d.stanceflow || d.stanceflowPower ? ""
    : ` <b style="color:#c9b8ff">🌓 Stanceflow — the flips already swung are a weapon (3 Stanceflow steps per lantern stance flip swung this combat, up to 8; standing in Bright or Dim and a press on a locked toggle flip nothing): ${stanceflowBits.join(", ")}. A still lantern pays only its printed line.</b>`;
  const weakflowBits = [];
  if (d.weakflowDmgPer === 1) weakflowBits.push(`+1 damage per Weakflow step`);
  if (d.weakflowDmgPer === 2) weakflowBits.push(`+1 damage per 2 Weakflow steps`);
  if (d.weakflowBlkPer) weakflowBits.push(`+1 Block per Weakflow step`);
  if (d.weakflowPoisonPer) weakflowBits.push(`+1 Poison per ${d.weakflowPoisonPer} Weakflow steps`);
  if (d.weakflowDrawAt) weakflowBits.push(`at ${d.weakflowDrawAt}+ Weakflow draw 1 more card`);
  if (d.weakflowEnergyAt) weakflowBits.push(`at ${d.weakflowEnergyAt} Weakflow gain 1 Energy`);
  if (d.weakflowLean) weakflowBits.push(`then lean on the sag and gain Block equal to your Weakflow, clearing no Weak`);
  const weakflowLine = !d.weakflow || d.weakflowPower ? ""
    : ` <b style="color:#b8c9a3">🪫 Weakflow — the Weak already laid is a weapon (2 Weakflow steps per Weak stack your talismans and finales applied this combat, up to 8; Weak from an opening note, terrain, a relic art or a servant writes nothing): ${weakflowBits.join(", ")}. Unweakened arms pay only its printed line.</b>`;
  const vulnflowBits = [];
  if (d.vulnflowDmgPer === 1) vulnflowBits.push(`+1 damage per Vulnflow step`);
  if (d.vulnflowDmgPer === 2) vulnflowBits.push(`+1 damage per 2 Vulnflow steps`);
  if (d.vulnflowBlkPer) vulnflowBits.push(`+1 Block per Vulnflow step`);
  if (d.vulnflowPoisonPer) vulnflowBits.push(`+1 Poison per ${d.vulnflowPoisonPer} Vulnflow steps`);
  if (d.vulnflowDrawAt) vulnflowBits.push(`at ${d.vulnflowDrawAt}+ Vulnflow draw 1 more card`);
  if (d.vulnflowEnergyAt) vulnflowBits.push(`at ${d.vulnflowEnergyAt} Vulnflow gain 1 Energy`);
  if (d.vulnflowPress) vulnflowBits.push(`then press the wound and gain Block equal to your Vulnflow, closing no Vulnerable`);
  const vulnflowLine = !d.vulnflow || d.vulnflowPower ? ""
    : ` <b style="color:#ff8a7a">🩻 Vulnflow — the Vulnerable already laid is a weapon (2 Vulnflow steps per Vulnerable stack your talismans and finales applied this combat, up to 8; Vulnerable from an opening note, a stagger, a relic art or a servant writes nothing): ${vulnflowBits.join(", ")}. An unopened wound pays only its printed line.</b>`;
  const poisonflowBits = [];
  if (d.poisonflowDmgPer === 1) poisonflowBits.push(`+1 damage per Poisonflow step`);
  if (d.poisonflowDmgPer === 2) poisonflowBits.push(`+1 damage per 2 Poisonflow steps`);
  if (d.poisonflowBlkPer) poisonflowBits.push(`+1 Block per Poisonflow step`);
  if (d.poisonflowPoisonPer) poisonflowBits.push(`+1 Poison per ${d.poisonflowPoisonPer} Poisonflow steps`);
  if (d.poisonflowDrawAt) poisonflowBits.push(`at ${d.poisonflowDrawAt}+ Poisonflow draw 1 more card`);
  if (d.poisonflowEnergyAt) poisonflowBits.push(`at ${d.poisonflowEnergyAt} Poisonflow gain 1 Energy`);
  if (d.poisonflowDrink) poisonflowBits.push(`then drink from the vial and gain Block equal to your Poisonflow, draining no Poison`);
  const poisonflowLine = !d.poisonflow || d.poisonflowPower ? ""
    : ` <b style="color:#a8e063">🧴 Poisonflow — the Poison already poured is a weapon (1 Poisonflow step per 3 Poison poured this combat, up to 8; Poison merely standing there from a soul jar, terrain or a blessing pours nothing): ${poisonflowBits.join(", ")}. A dry vial pays only its printed line.</b>`;
  const brandflowBits = [];
  if (d.brandflowDmgPer === 1) brandflowBits.push(`+1 damage per Brandflow step`);
  if (d.brandflowDmgPer === 2) brandflowBits.push(`+1 damage per 2 Brandflow steps`);
  if (d.brandflowBlkPer) brandflowBits.push(`+1 Block per Brandflow step`);
  if (d.brandflowBurnPer) brandflowBits.push(`+1 Burn per ${d.brandflowBurnPer} Brandflow steps`);
  if (d.brandflowDrawAt) brandflowBits.push(`at ${d.brandflowDrawAt}+ Brandflow draw 1 more card`);
  if (d.brandflowEnergyAt) brandflowBits.push(`at ${d.brandflowEnergyAt} Brandflow gain 1 Energy`);
  if (d.brandflowFan) brandflowBits.push(`then fan the embers and gain Block equal to your Brandflow, dousing no Burn`);
  const brandflowLine = !d.brandflow || d.brandflowPower ? ""
    : ` <b style="color:#ffb36b">🔖 Brandflow — the Burn already branded is a weapon (1 Brandflow step per 3 Burn laid this combat, up to 8; Burn merely standing there from terrain or a blessing brands nothing): ${brandflowBits.join(", ")}. A cold iron pays only its printed line.</b>`;
  const overflowBits = [];
  if (d.overflowDmgPer === 1) overflowBits.push(`+1 damage per Overflow step`);
  if (d.overflowDmgPer === 2) overflowBits.push(`+1 damage per 2 Overflow steps`);
  if (d.overflowBlkPer) overflowBits.push(`+1 Block per Overflow step`);
  if (d.overflowPoisonPer) overflowBits.push(`+1 Poison per ${d.overflowPoisonPer} Overflow steps`);
  if (d.overflowDrawAt) overflowBits.push(`at ${d.overflowDrawAt}+ Overflow draw 1 more card`);
  if (d.overflowEnergyAt) overflowBits.push(`at ${d.overflowEnergyAt} Overflow gain 1 Energy`);
  if (d.overflowPour) overflowBits.push(`then pour the excess out and gain Block equal to your Overflow, spending none of it`);
  const overflowLine = !d.overflow || d.overflowPower ? ""
    : ` <b style="color:#ffcf5c">🫗 Overflow — the damage already poured past a spirit's last HP is a weapon (1 Overflow step per 6 overkill poured this combat, up to 8; a blocked blow, an exact kill and a mere wound pour nothing): ${overflowBits.join(", ")}. Clean kills pay only their printed line.</b>`;
  const diceBits = [];
  if (d.diceflowDmgPer === 1) diceBits.push(`+1 damage per Diceflow step`);
  if (d.diceflowDmgPer === 2) diceBits.push(`+1 damage per 2 Diceflow steps`);
  if (d.diceflowBlkPer) diceBits.push(`+1 Block per Diceflow step`);
  if (d.diceflowPoisonPer) diceBits.push(`+1 Poison per ${d.diceflowPoisonPer} Diceflow steps`);
  if (d.diceflowDrawAt) diceBits.push(`at ${d.diceflowDrawAt}+ Diceflow draw 1 more card`);
  if (d.diceflowEnergyAt) diceBits.push(`at ${d.diceflowEnergyAt} Diceflow gain 1 Energy`);
  if (d.diceflowGather) diceBits.push(`then gather the changed minds and gain Block equal to your Diceflow, unrolling nothing`);
  const diceLine = !d.diceflow || d.diceflowPower ? ""
    : ` <b style="color:#d9c8ff">🎲 Diceflow — a spirit forced to change its mind is a weapon (3 Diceflow steps per spirit whose intent the Fate Dice actually changed this combat, up to 8; a spirit that keeps its intent, a staggered spirit and a banished one change no mind): ${diceBits.join(", ")}. Unrolled dice pay only their printed line.</b>`;
  const jarBits = [];
  if (d.jarflowDmgPer === 1) jarBits.push(`+1 damage per Jarflow step`);
  if (d.jarflowDmgPer === 2) jarBits.push(`+1 damage per 2 Jarflow steps`);
  if (d.jarflowBlkPer) jarBits.push(`+1 Block per Jarflow step`);
  if (d.jarflowPoisonPer) jarBits.push(`+1 Poison per ${d.jarflowPoisonPer} Jarflow steps`);
  if (d.jarflowDrawAt) jarBits.push(`at ${d.jarflowDrawAt}+ Jarflow draw 1 more card`);
  if (d.jarflowEnergyAt) jarBits.push(`at ${d.jarflowEnergyAt} Jarflow gain 1 Energy`);
  if (d.jarflowRaise) jarBits.push(`then raise the jars and gain Block equal to your Jarflow, uncorking none`);
  const jarLine = !d.jarflow || d.jarflowPower ? ""
    : ` <b style="color:#9fe8ff">🫙 Jarflow — a bottled spirit is a weapon (4 Jarflow steps per spirit captured into a soul jar this combat, up to 8; a soul carried in from an earlier fight, a banished spirit and a paper offering bottle nothing, and releasing or binding a jar never shrinks it): ${jarBits.join(", ")}. Empty jars pay only their printed line.</b>`;
  const dartBits = [];
  if (d.dartflowDmgPer === 1) dartBits.push(`+1 damage per Dartflow step`);
  if (d.dartflowDmgPer === 2) dartBits.push(`+1 damage per 2 Dartflow steps`);
  if (d.dartflowBlkPer) dartBits.push(`+1 Block per Dartflow step`);
  if (d.dartflowPoisonPer) dartBits.push(`+1 Poison per ${d.dartflowPoisonPer} Dartflow steps`);
  if (d.dartflowDrawAt) dartBits.push(`at ${d.dartflowDrawAt}+ Dartflow draw 1 more card`);
  if (d.dartflowEnergyAt) dartBits.push(`at ${d.dartflowEnergyAt} Dartflow gain 1 Energy`);
  if (d.dartflowGather) dartBits.push(`then gather the thrown darts and gain Block equal to your Dartflow, recalling none`);
  const dartLine = !d.dartflow || d.dartflowPower ? ""
    : ` <b style="color:#ffd98a">🎯 Dartflow — a dart already thrown is a weapon (2 Dartflow steps per Paper Dart thrown this combat, up to 8; folding a dart throws nothing, a dart riding unthrown in hand feeds the Quiver not this, and a dart discarded or scattered at end of turn was never thrown): ${dartBits.join(", ")}. An unthrown storm pays only its printed line.</b>`;
  const releaseBits = [];
  if (d.releaseflowDmgPer === 1) releaseBits.push(`+1 damage per Releaseflow step`);
  if (d.releaseflowDmgPer === 2) releaseBits.push(`+1 damage per 2 Releaseflow steps`);
  if (d.releaseflowBlkPer) releaseBits.push(`+1 Block per Releaseflow step`);
  if (d.releaseflowPoisonPer) releaseBits.push(`+1 Poison per ${d.releaseflowPoisonPer} Releaseflow steps`);
  if (d.releaseflowDrawAt) releaseBits.push(`at ${d.releaseflowDrawAt}+ Releaseflow draw 1 more card`);
  if (d.releaseflowEnergyAt) releaseBits.push(`at ${d.releaseflowEnergyAt} Releaseflow gain 1 Energy`);
  if (d.releaseflowWave) releaseBits.push(`then wave the freed souls on and gain Block equal to your Releaseflow, corking none`);
  const releaseLine = !d.releaseflow || d.releaseflowPower ? ""
    : ` <b style="color:#cfe8ff">🕊️ Releaseflow — a soul set free is a weapon (4 Releaseflow steps per bottled soul released this combat, up to 8; a soul still riding in its jar, a soul bound to serve and a spirit merely captured free nothing): ${releaseBits.join(", ")}. Sealed jars pay only their printed line.</b>`;
  const bindBits = [];
  if (d.bindflowDmgPer === 1) bindBits.push(`+1 damage per Bindflow step`);
  if (d.bindflowDmgPer === 2) bindBits.push(`+1 damage per 2 Bindflow steps`);
  if (d.bindflowBlkPer) bindBits.push(`+1 Block per Bindflow step`);
  if (d.bindflowPoisonPer) bindBits.push(`+1 Poison per ${d.bindflowPoisonPer} Bindflow steps`);
  if (d.bindflowDrawAt) bindBits.push(`at ${d.bindflowDrawAt}+ Bindflow draw 1 more card`);
  if (d.bindflowEnergyAt) bindBits.push(`at ${d.bindflowEnergyAt} Bindflow gain 1 Energy`);
  if (d.bindflowChain) bindBits.push(`then take the chain's weight and gain Block equal to your Bindflow, unbinding none`);
  const bindLine = !d.bindflow || d.bindflowPower ? ""
    : ` <b style="color:#d8c9ff">⛓️ Bindflow — a soul bound to serve is a weapon (8 Bindflow steps per bottled soul bound this combat, up to 8; a soul still riding in its jar, a soul set free and a spirit merely captured bind nothing): ${bindBits.join(", ")}. An unbound soul pays only their printed line.</b>`;
  const offerBits = [];
  if (d.offeringflowDmgPer === 1) offerBits.push(`+1 damage per Offeringflow step`);
  if (d.offeringflowDmgPer === 2) offerBits.push(`+1 damage per 2 Offeringflow steps`);
  if (d.offeringflowBlkPer) offerBits.push(`+1 Block per Offeringflow step`);
  if (d.offeringflowPoisonPer) offerBits.push(`+1 Poison per ${d.offeringflowPoisonPer} Offeringflow steps`);
  if (d.offeringflowDrawAt) offerBits.push(`at ${d.offeringflowDrawAt}+ Offeringflow draw 1 more card`);
  if (d.offeringflowEnergyAt) offerBits.push(`at ${d.offeringflowEnergyAt} Offeringflow gain 1 Energy`);
  if (d.offeringflowAsh) offerBits.push(`then breathe the ash and gain Block equal to your Offeringflow, recalling no departed spirit`);
  const offerLine = !d.offeringflow || d.offeringflowPower ? ""
    : ` <b style="color:#ffd76a">🧧 Offeringflow — paper money burned for a departing spirit is a weapon (1 Offeringflow step per 5 gold paid in a Paper Offering this combat, up to 8; gold merely held, gold staked on the Lantern Wager and gold spent in a shop burn no offering): ${offerBits.join(", ")}. Unburned paper pays only their printed line.</b>`;
  const wagerBits = [];
  if (d.wagerflowDmgPer === 1) wagerBits.push(`+1 damage per Wagerflow step`);
  if (d.wagerflowDmgPer === 2) wagerBits.push(`+1 damage per 2 Wagerflow steps`);
  if (d.wagerflowBlkPer) wagerBits.push(`+1 Block per Wagerflow step`);
  if (d.wagerflowPoisonPer) wagerBits.push(`+1 Poison per ${d.wagerflowPoisonPer} Wagerflow steps`);
  if (d.wagerflowDrawAt) wagerBits.push(`at ${d.wagerflowDrawAt}+ Wagerflow draw 1 more card`);
  if (d.wagerflowEnergyAt) wagerBits.push(`at ${d.wagerflowEnergyAt} Wagerflow gain 1 Energy`);
  if (d.wagerflowOdds) wagerBits.push(`then ride the odds and gain Block equal to your Wagerflow, settling no bet`);
  const wagerLine = !d.wagerflow || d.wagerflowPower ? ""
    : ` <b style="color:#ffd98a">🎰 Wagerflow — gold staked on your own tempo is a weapon (1 Wagerflow step per 10 gold the tower promised when this combat's Lantern Wager was laid, up to 8; gold merely held, gold burned in a Paper Offering and gold spent in a shop stake no wager): ${wagerBits.join(", ")}. No bet laid pays only their printed line.</b>`;
  const pinBits = [];
  if (d.pinflowDmgPer === 1) pinBits.push(`+1 damage per Pinflow step`);
  if (d.pinflowDmgPer === 2) pinBits.push(`+1 damage per 2 Pinflow steps`);
  if (d.pinflowBlkPer) pinBits.push(`+1 Block per Pinflow step`);
  if (d.pinflowPoisonPer) pinBits.push(`+1 Poison per ${d.pinflowPoisonPer} Pinflow steps`);
  if (d.pinflowDrawAt) pinBits.push(`at ${d.pinflowDrawAt}+ Pinflow draw 1 more card`);
  if (d.pinflowEnergyAt) pinBits.push(`at ${d.pinflowEnergyAt} Pinflow gain 1 Energy`);
  if (d.pinflowGather) pinBits.push(`then gather the light and gain Block equal to your Pinflow, moving no mark`);
  const pinLine = !d.pinflow || d.pinflowPower ? ""
    : ` <b style="color:#ffe9a8">🔆 Pinflow — a lantern light pinned onto a spirit is a weapon (3 Pinflow steps per spirit truly pinned this combat, up to 8; a mark merely standing, re-clicking the lit spirit and a locked same-turn move pin nothing): ${pinBits.join(", ")}. An unpinned lantern pays only their printed line.</b>`;
  const kneeBits = [];
  if (d.kneelflowDmgPer === 1) kneeBits.push(`+1 damage per Kneelflow step`);
  if (d.kneelflowDmgPer === 2) kneeBits.push(`+1 damage per 2 Kneelflow steps`);
  if (d.kneelflowBlkPer) kneeBits.push(`+1 Block per Kneelflow step`);
  if (d.kneelflowPoisonPer) kneeBits.push(`+1 Poison per ${d.kneelflowPoisonPer} Kneelflow steps`);
  if (d.kneelflowDrawAt) kneeBits.push(`at ${d.kneelflowDrawAt}+ Kneelflow draw 1 more card`);
  if (d.kneelflowEnergyAt) kneeBits.push(`at ${d.kneelflowEnergyAt} Kneelflow gain 1 Energy`);
  if (d.kneelflowStand) kneeBits.push(`then stand over them and gain Block equal to your Kneelflow, setting no spirit upright`);
  const kneeLine = !d.kneelflow || d.kneelflowPower ? ""
    : ` <b style="color:#7ce7ff">🧎 Kneelflow — a spirit brought to its knees is a weapon (4 Kneelflow steps per spirit truly staggered this combat, up to 8; wearing poise down without breaking it, a killing blow and a spirit already kneeling kneel nothing): ${kneeBits.join(", ")}. Steady feet pay only their printed line.</b>`;
  const shufBits = [];
  if (d.shuffleflowDmgPer === 1) shufBits.push(`+1 damage per Shuffleflow step`);
  if (d.shuffleflowDmgPer === 2) shufBits.push(`+1 damage per 2 Shuffleflow steps`);
  if (d.shuffleflowBlkPer) shufBits.push(`+1 Block per Shuffleflow step`);
  if (d.shuffleflowPoisonPer) shufBits.push(`+1 Poison per ${d.shuffleflowPoisonPer} Shuffleflow steps`);
  if (d.shuffleflowDrawAt) shufBits.push(`at ${d.shuffleflowDrawAt}+ Shuffleflow draw 1 more card`);
  if (d.shuffleflowEnergyAt) shufBits.push(`at ${d.shuffleflowEnergyAt} Shuffleflow gain 1 Energy`);
  if (d.shuffleflowRide) shufBits.push(`then ride the cycle and gain Block equal to your Shuffleflow, shuffling nothing`);
  const shufLine = !d.shuffleflow || d.shuffleflowPower ? ""
    : ` <b style="color:#8affd1">🔀 Shuffleflow — the deck turning over is a weapon (4 Shuffleflow steps per true reshuffle of your discard pile this combat, up to 8; the opening shuffle, a Second Deal mulligan and drawing without emptying the pile reshuffle nothing): ${shufBits.join(", ")}. An unturned deck pays only their printed line.</b>`;
  const summBits = [];
  if (d.summonflowDmgPer === 1) summBits.push(`+1 damage per Summonflow step`);
  if (d.summonflowDmgPer === 2) summBits.push(`+1 damage per 2 Summonflow steps`);
  if (d.summonflowBlkPer) summBits.push(`+1 Block per Summonflow step`);
  if (d.summonflowPoisonPer) summBits.push(`+1 Poison per ${d.summonflowPoisonPer} Summonflow steps`);
  if (d.summonflowDrawAt) summBits.push(`at ${d.summonflowDrawAt}+ Summonflow draw 1 more card`);
  if (d.summonflowEnergyAt) summBits.push(`at ${d.summonflowEnergyAt} Summonflow gain 1 Energy`);
  if (d.summonflowBow) summBits.push(`then bow to the household and gain Block equal to your Summonflow, folding nothing`);
  const summLine = !d.summonflow || d.summonflowPower ? ""
    : ` <b style="color:#ffe3a3">🎎 Summonflow — a paper servant folded into the fight is a weapon (3 Summonflow steps per servant truly folded or empowered this combat, up to 8; the household already standing when the fight opens, a bound soul and a servant merely acting fold nothing): ${summBits.join(", ")}. Unfolded paper pays only their printed line.</b>`;
  const mirrBits = [];
  if (d.mirrorflowDmgPer === 1) mirrBits.push(`+1 damage per Mirrorflow step`);
  if (d.mirrorflowDmgPer === 2) mirrBits.push(`+1 damage per 2 Mirrorflow steps`);
  if (d.mirrorflowBlkPer) mirrBits.push(`+1 Block per Mirrorflow step`);
  if (d.mirrorflowPoisonPer) mirrBits.push(`+1 Poison per ${d.mirrorflowPoisonPer} Mirrorflow steps`);
  if (d.mirrorflowDrawAt) mirrBits.push(`at ${d.mirrorflowDrawAt}+ Mirrorflow draw 1 more card`);
  if (d.mirrorflowEnergyAt) mirrBits.push(`at ${d.mirrorflowEnergyAt} Mirrorflow gain 1 Energy`);
  if (d.mirrorflowGlass) mirrBits.push(`then step through the glass and gain Block equal to your Mirrorflow, mirroring nothing`);
  const mirrLine = !d.mirrorflow || d.mirrorflowPower ? ""
    : ` <b style="color:#cfe8ff">🪩 Mirrorflow — a talisman mirrored is a weapon (3 Mirrorflow steps per Ephemeral copy truly mirrored into your hand this combat, up to 8; a copy already standing in hand, a copy played and a mirror that finds nothing to reflect mirror nothing): ${mirrBits.join(", ")}. Unmirrored glass pays only their printed line.</b>`;
  const crownBits = [];
  if (d.crownflowDmgPer === 1) crownBits.push(`+1 damage per Crownflow step`);
  if (d.crownflowDmgPer === 2) crownBits.push(`+1 damage per 2 Crownflow steps`);
  if (d.crownflowBlkPer) crownBits.push(`+1 Block per Crownflow step`);
  if (d.crownflowPoisonPer) crownBits.push(`+1 Poison per ${d.crownflowPoisonPer} Crownflow steps`);
  if (d.crownflowDrawAt) crownBits.push(`at ${d.crownflowDrawAt}+ Crownflow draw 1 more card`);
  if (d.crownflowEnergyAt) crownBits.push(`at ${d.crownflowEnergyAt} Crownflow gain 1 Energy`);
  if (d.crownflowWear) crownBits.push(`then wear the crowns and gain Block equal to your Crownflow, crowning nothing`);
  const crownLine = !d.crownflow || d.crownflowPower ? ""
    : ` <b style="color:#ffd98a">👑 Crownflow — a crown taken is a weapon (3 Crownflow steps per crowned victory this run — elite, Gate Warden, secret guardian, mimic or fallen echo — up to 8; ordinary rooms and a crowned fight still unwon crown nothing): ${crownBits.join(", ")}. An uncrowned climb pays only their printed line.</b>`;
  const roadBits = [];
  if (d.roadflowDmgPer === 1) roadBits.push(`+1 damage per Roadflow step`);
  if (d.roadflowDmgPer === 2) roadBits.push(`+1 damage per 2 Roadflow steps`);
  if (d.roadflowBlkPer) roadBits.push(`+1 Block per Roadflow step`);
  if (d.roadflowPoisonPer) roadBits.push(`+1 Poison per ${d.roadflowPoisonPer} Roadflow steps`);
  if (d.roadflowDrawAt) roadBits.push(`at ${d.roadflowDrawAt}+ Roadflow draw 1 more card`);
  if (d.roadflowEnergyAt) roadBits.push(`at ${d.roadflowEnergyAt} Roadflow gain 1 Energy`);
  if (d.roadflowWalk) roadBits.push(`then walk the road home and gain Block equal to your Roadflow, entering nothing`);
  const roadLine = !d.roadflow || d.roadflowPower ? ""
    : ` <b style="color:#b8e6c9">👣 Roadflow — the road behind you is a weapon (1 Roadflow step per 2 rooms truly entered this run, up to 8; floors leapt by the secret stair were never walked and walk nothing): ${roadBits.join(", ")}. An unwalked road pays only their printed line.</b>`;
  const relBits = [];
  if (d.relicflowDmgPer === 1) relBits.push(`+1 damage per Relicflow step`);
  if (d.relicflowDmgPer === 2) relBits.push(`+1 damage per 2 Relicflow steps`);
  if (d.relicflowBlkPer) relBits.push(`+1 Block per Relicflow step`);
  if (d.relicflowPoisonPer) relBits.push(`+1 Poison per ${d.relicflowPoisonPer} Relicflow steps`);
  if (d.relicflowDrawAt) relBits.push(`at ${d.relicflowDrawAt}+ Relicflow draw 1 more card`);
  if (d.relicflowEnergyAt) relBits.push(`at ${d.relicflowEnergyAt} Relicflow gain 1 Energy`);
  if (d.relicflowBow) relBits.push(`then bow to the shelf and gain Block equal to your Relicflow, gaining nothing`);
  const relLine = !d.relicflow || d.relicflowPower ? ""
    : ` <b style="color:#f2c48d">🏺 Relicflow — a relic taken is a weapon (2 Relicflow steps per relic truly gained this run, up to 8; a relic skipped for gold was never taken and takes nothing, and welding two relics into one never shrinks it): ${relBits.join(", ")}. A bare shelf pays only their printed line.</b>`;
  const brewBits = [];
  if (d.brewflowDmgPer === 1) brewBits.push(`+1 damage per Brewflow step`);
  if (d.brewflowDmgPer === 2) brewBits.push(`+1 damage per 2 Brewflow steps`);
  if (d.brewflowBlkPer) brewBits.push(`+1 Block per Brewflow step`);
  if (d.brewflowPoisonPer) brewBits.push(`+1 Poison per ${d.brewflowPoisonPer} Brewflow steps`);
  if (d.brewflowDrawAt) brewBits.push(`at ${d.brewflowDrawAt}+ Brewflow draw 1 more card`);
  if (d.brewflowEnergyAt) brewBits.push(`at ${d.brewflowEnergyAt} Brewflow gain 1 Energy`);
  if (d.brewflowSip) brewBits.push(`then sip the steam and gain Block equal to your Brewflow, brewing nothing`);
  const brewLine = !d.brewflow || d.brewflowPower ? ""
    : ` <b style="color:#9fe8c0">⚗️ Brewflow — a brew finished is a weapon (4 Brewflow steps per Grand Elixir truly brewed this run, up to 8; bottles merely held or drunk brew nothing, and the still is sealed in trials and the gauntlet): ${brewBits.join(", ")}. A cold still pays only their printed line.</b>`;
  const weldBits = [];
  if (d.weldflowDmgPer === 1) weldBits.push(`+1 damage per Weldflow step`);
  if (d.weldflowDmgPer === 2) weldBits.push(`+1 damage per 2 Weldflow steps`);
  if (d.weldflowBlkPer) weldBits.push(`+1 Block per Weldflow step`);
  if (d.weldflowPoisonPer) weldBits.push(`+1 Poison per ${d.weldflowPoisonPer} Weldflow steps`);
  if (d.weldflowDrawAt) weldBits.push(`at ${d.weldflowDrawAt}+ Weldflow draw 1 more card`);
  if (d.weldflowEnergyAt) weldBits.push(`at ${d.weldflowEnergyAt} Weldflow gain 1 Energy`);
  if (d.weldflowLean) weldBits.push(`then lean on the seam and gain Block equal to your Weldflow, welding nothing`);
  const weldLine = !d.weldflow || d.weldflowPower ? ""
    : ` <b style="color:#ffd98a">⚒️ Weldflow — a seam welded is a weapon (4 Weldflow steps per relic pair truly soldered this run, up to 8; relics merely carried or newly gained weld nothing): ${weldBits.join(", ")}. An unwelded shelf pays only their printed line.</b>`;
  const inkBits = [];
  if (d.inkflowDmgPer === 1) inkBits.push(`+1 damage per Inkflow step`);
  if (d.inkflowDmgPer === 2) inkBits.push(`+1 damage per 2 Inkflow steps`);
  if (d.inkflowBlkPer) inkBits.push(`+1 Block per Inkflow step`);
  if (d.inkflowPoisonPer) inkBits.push(`+1 Poison per ${d.inkflowPoisonPer} Inkflow steps`);
  if (d.inkflowDrawAt) inkBits.push(`at ${d.inkflowDrawAt}+ Inkflow draw 1 more card`);
  if (d.inkflowEnergyAt) inkBits.push(`at ${d.inkflowEnergyAt} Inkflow gain 1 Energy`);
  if (d.inkflowRead) inkBits.push(`then read the page back and gain Block equal to your Inkflow, inscribing nothing`);
  const inkLine = !d.inkflow || d.inkflowPower ? ""
    : ` <b style="color:#c9b8ff">✍️ Inkflow — your own hand is a weapon (4 Inkflow steps per talisman truly inscribed and folded into your deck this run, up to 8; a talisman merely drafted, bought or carried in as an Ancestral Echo was never written by you and writes nothing): ${inkBits.join(", ")}. A blank page pays only their printed line.</b>`;
  const fuseBits = [];
  if (d.fuseflowDmgPer === 1) fuseBits.push(`+1 damage per Fuseflow step`);
  if (d.fuseflowDmgPer === 2) fuseBits.push(`+1 damage per 2 Fuseflow steps`);
  if (d.fuseflowBlkPer) fuseBits.push(`+1 Block per Fuseflow step`);
  if (d.fuseflowPoisonPer) fuseBits.push(`+1 Poison per ${d.fuseflowPoisonPer} Fuseflow steps`);
  if (d.fuseflowDrawAt) fuseBits.push(`at ${d.fuseflowDrawAt}+ Fuseflow draw 1 more card`);
  if (d.fuseflowEnergyAt) fuseBits.push(`at ${d.fuseflowEnergyAt} Fuseflow gain 1 Energy`);
  if (d.fuseflowAsh) fuseBits.push(`then stand in the ash and gain Block equal to your Fuseflow, fusing nothing`);
  const fuseLine = !d.fuseflow || d.fuseflowPower ? ""
    : ` <b style="color:#ffb3d9">🌀 Fuseflow — two burned, one born (4 Fuseflow steps per pair truly burned together in the brazier this run, up to 8; choosing a talisman or backing out burns nothing, and a rare merely drafted or bought was never fused by you): ${fuseBits.join(", ")}. A cold brazier pays only their printed line.</b>`;
  const enchBits = [];
  if (d.enchflowDmgPer === 1) enchBits.push(`+1 damage per Enchflow step`);
  if (d.enchflowDmgPer === 2) enchBits.push(`+1 damage per 2 Enchflow steps`);
  if (d.enchflowBlkPer) enchBits.push(`+1 Block per Enchflow step`);
  if (d.enchflowPoisonPer) enchBits.push(`+1 Poison per ${d.enchflowPoisonPer} Enchflow steps`);
  if (d.enchflowDrawAt) enchBits.push(`at ${d.enchflowDrawAt}+ Enchflow draw 1 more card`);
  if (d.enchflowEnergyAt) enchBits.push(`at ${d.enchflowEnergyAt} Enchflow gain 1 Energy`);
  if (d.enchflowTouch) enchBits.push(`then touch the seals and gain Block equal to your Enchflow, sealing nothing`);
  const enchLine = !d.enchflow || d.enchflowPower ? ""
    : ` <b style="color:#b8f0ff">🔮 Enchflow — a seal pressed is a weapon (4 Enchflow steps per talisman truly sealed by your own hand at a rest site this run, up to 8; a talisman that arrives pre-enchanted from a draft or the Shard Forge was never sealed by you and seals nothing): ${enchBits.join(", ")}. An unpressed seal pays only their printed line.</b>`;
  const forkBits = [];
  if (d.branchflowDmgPer === 1) forkBits.push(`+1 damage per Branchflow step`);
  if (d.branchflowDmgPer === 2) forkBits.push(`+1 damage per 2 Branchflow steps`);
  if (d.branchflowBlkPer) forkBits.push(`+1 Block per Branchflow step`);
  if (d.branchflowPoisonPer) forkBits.push(`+1 Poison per ${d.branchflowPoisonPer} Branchflow steps`);
  if (d.branchflowDrawAt) forkBits.push(`at ${d.branchflowDrawAt}+ Branchflow draw 1 more card`);
  if (d.branchflowEnergyAt) forkBits.push(`at ${d.branchflowEnergyAt} Branchflow gain 1 Energy`);
  if (d.branchflowWalk) forkBits.push(`then walk both roads and gain Block equal to your Branchflow, forking nothing`);
  const forkLine = !d.branchflow || d.branchflowPower ? ""
    : ` <b style="color:#b8ffc9">🌿 Branchflow — a fork chosen is a weapon (4 Branchflow steps per talisman truly forked at the smith's brazier this run, up to 8; reading the two futures and walking away forks nothing, and a talisman that arrives already forked was never forked by you): ${forkBits.join(", ")}. An unforked road pays only their printed line.</b>`;
  const anvilBits = [];
  if (d.forgeflowDmgPer === 1) anvilBits.push(`+1 damage per Forgeflow step`);
  if (d.forgeflowDmgPer === 2) anvilBits.push(`+1 damage per 2 Forgeflow steps`);
  if (d.forgeflowBlkPer) anvilBits.push(`+1 Block per Forgeflow step`);
  if (d.forgeflowPoisonPer) anvilBits.push(`+1 Poison per ${d.forgeflowPoisonPer} Forgeflow steps`);
  if (d.forgeflowDrawAt) anvilBits.push(`at ${d.forgeflowDrawAt}+ Forgeflow draw 1 more card`);
  if (d.forgeflowEnergyAt) anvilBits.push(`at ${d.forgeflowEnergyAt} Forgeflow gain 1 Energy`);
  if (d.forgeflowStrike) anvilBits.push(`then strike the anvil and gain Block equal to your Forgeflow, forging nothing`);
  const anvilLine = !d.forgeflow || d.forgeflowPower ? ""
    : ` <b style="color:#a8e6ff">💎 Forgeflow — shards melted are a weapon (4 Forgeflow steps per talisman truly forged from Soul Shards at the Shard Forge this run, up to 8; opening the forge and backing out keeps every shard and forges nothing, and a talisman that arrives already forged was never forged by you): ${anvilBits.join(", ")}. A cold forge pays only their printed line.</b>`;
  const purgeBits = [];
  if (d.purgeflowDmgPer === 1) purgeBits.push(`+1 damage per Purgeflow step`);
  if (d.purgeflowDmgPer === 2) purgeBits.push(`+1 damage per 2 Purgeflow steps`);
  if (d.purgeflowBlkPer) purgeBits.push(`+1 Block per Purgeflow step`);
  if (d.purgeflowPoisonPer) purgeBits.push(`+1 Poison per ${d.purgeflowPoisonPer} Purgeflow steps`);
  if (d.purgeflowDrawAt) purgeBits.push(`at ${d.purgeflowDrawAt}+ Purgeflow draw 1 more card`);
  if (d.purgeflowEnergyAt) purgeBits.push(`at ${d.purgeflowEnergyAt} Purgeflow gain 1 Energy`);
  if (d.purgeflowWash) purgeBits.push(`then wash clean and gain Block equal to your Purgeflow, purging nothing`);
  const purgeLine = !d.purgeflow || d.purgeflowPower ? ""
    : ` <b style="color:#c8ffd8">🫧 Purgeflow — dead weight cut is a weapon (4 Purgeflow steps per talisman deliberately purged this run — at the Paper Shop, burned at the Blood Altar, or a curse fed to its flame — up to 8; selling to the Peddler is a sale, not a purge, and fusing belongs to Fuseflow): ${purgeBits.join(", ")}. An unpurged deck pays only their printed line.</b>`;
  const sellBits = [];
  if (d.sellflowDmgPer === 1) sellBits.push(`+1 damage per Sellflow step`);
  if (d.sellflowDmgPer === 2) sellBits.push(`+1 damage per 2 Sellflow steps`);
  if (d.sellflowBlkPer) sellBits.push(`+1 Block per Sellflow step`);
  if (d.sellflowPoisonPer) sellBits.push(`+1 Poison per ${d.sellflowPoisonPer} Sellflow steps`);
  if (d.sellflowDrawAt) sellBits.push(`at ${d.sellflowDrawAt}+ Sellflow draw 1 more card`);
  if (d.sellflowEnergyAt) sellBits.push(`at ${d.sellflowEnergyAt} Sellflow gain 1 Energy`);
  if (d.sellflowCount) sellBits.push(`then count the coins and gain Block equal to your Sellflow, selling nothing`);
  const sellLine = !d.sellflow || d.sellflowPower ? ""
    : ` <b style="color:#ffe9a8">🧳 Sellflow — a talisman sold is a weapon (4 Sellflow steps per talisman truly sold to the Wandering Peddler this run, up to 8; purging is a cut, not a sale, and buying from his blanket spends gold the other way): ${sellBits.join(", ")}. An unsold blanket pays only their printed line.</b>`;
  const restBits = [];
  if (d.restflowDmgPer === 1) restBits.push(`+1 damage per Restflow step`);
  if (d.restflowDmgPer === 2) restBits.push(`+1 damage per 2 Restflow steps`);
  if (d.restflowBlkPer) restBits.push(`+1 Block per Restflow step`);
  if (d.restflowPoisonPer) restBits.push(`+1 Poison per ${d.restflowPoisonPer} Restflow steps`);
  if (d.restflowDrawAt) restBits.push(`at ${d.restflowDrawAt}+ Restflow draw 1 more card`);
  if (d.restflowEnergyAt) restBits.push(`at ${d.restflowEnergyAt} Restflow gain 1 Energy`);
  if (d.restflowBank) restBits.push(`then bank the quiet and gain Block equal to your Restflow, resting nothing`);
  const restLine = !d.restflow || d.restflowPower ? ""
    : ` <b style="color:#b8c8ff">😴 Restflow — a rest taken is a weapon (4 Restflow steps per rest truly taken at a rest site this run, up to 8; smithing, fusing, enchanting, forging, inscribing and welding spend the brazier on work, not rest, and a potion or event heal mends without resting): ${restBits.join(", ")}. An unrested climb pays only their printed line.</b>`;
  const haggleBits = [];
  if (d.haggleflowDmgPer === 1) haggleBits.push(`+1 damage per Haggleflow step`);
  if (d.haggleflowDmgPer === 2) haggleBits.push(`+1 damage per 2 Haggleflow steps`);
  if (d.haggleflowBlkPer) haggleBits.push(`+1 Block per Haggleflow step`);
  if (d.haggleflowPoisonPer) haggleBits.push(`+1 Poison per ${d.haggleflowPoisonPer} Haggleflow steps`);
  if (d.haggleflowDrawAt) haggleBits.push(`at ${d.haggleflowDrawAt}+ Haggleflow draw 1 more card`);
  if (d.haggleflowEnergyAt) haggleBits.push(`at ${d.haggleflowEnergyAt} Haggleflow gain 1 Energy`);
  if (d.haggleflowBank) haggleBits.push(`then pocket the difference and gain Block equal to your Haggleflow, haggling nothing`);
  const haggleLine = !d.haggleflow || d.haggleflowPower ? ""
    : ` <b style="color:#ffb3d9">🗣️ Haggleflow — a discount won is a weapon (4 Haggleflow steps per haggle truly won at a Paper Shop this run, up to 8; a haggle that gives offence wins nothing, and buying, renting, restocking or credit spend gold the other way): ${haggleBits.join(", ")}. An unhaggled shelf pays only their printed line.</b>`;
  const leaseBits = [];
  if (d.leaseflowDmgPer === 1) leaseBits.push(`+1 damage per Leaseflow step`);
  if (d.leaseflowDmgPer === 2) leaseBits.push(`+1 damage per 2 Leaseflow steps`);
  if (d.leaseflowBlkPer) leaseBits.push(`+1 Block per Leaseflow step`);
  if (d.leaseflowPoisonPer) leaseBits.push(`+1 Poison per ${d.leaseflowPoisonPer} Leaseflow steps`);
  if (d.leaseflowDrawAt) leaseBits.push(`at ${d.leaseflowDrawAt}+ Leaseflow draw 1 more card`);
  if (d.leaseflowEnergyAt) leaseBits.push(`at ${d.leaseflowEnergyAt} Leaseflow gain 1 Energy`);
  if (d.leaseflowBank) leaseBits.push(`then count the keys and gain Block equal to your Leaseflow, renting nothing`);
  const leaseLine = !d.leaseflow || d.leaseflowPower ? ""
    : ` <b style="color:#f4c95d">🔑 Leaseflow — a lease signed is a weapon (4 Leaseflow steps per talisman truly rented from a Paper Shop this run, up to 8; buying outright, buying a lease out and handing one back sign nothing): ${leaseBits.join(", ")}. An unleased shelf pays only their printed line.</b>`;
  const buyBits = [];
  if (d.buyflowDmgPer === 1) buyBits.push(`+1 damage per Buyflow step`);
  if (d.buyflowDmgPer === 2) buyBits.push(`+1 damage per 2 Buyflow steps`);
  if (d.buyflowBlkPer) buyBits.push(`+1 Block per Buyflow step`);
  if (d.buyflowPoisonPer) buyBits.push(`+1 Poison per ${d.buyflowPoisonPer} Buyflow steps`);
  if (d.buyflowDrawAt) buyBits.push(`at ${d.buyflowDrawAt}+ Buyflow draw 1 more card`);
  if (d.buyflowEnergyAt) buyBits.push(`at ${d.buyflowEnergyAt} Buyflow gain 1 Energy`);
  if (d.buyflowBank) buyBits.push(`then count the receipts and gain Block equal to your Buyflow, buying nothing`);
  const buyLine = !d.buyflow || d.buyflowPower ? ""
    : ` <b style="color:#ffe9a8">🧾 Buyflow — paper bought outright is a weapon (4 Buyflow steps per talisman truly bought off a Paper Shop shelf this run, up to 8; renting, buying a lease out, the peddler's blanket, relics, potions and drafted rewards sign no receipt): ${buyBits.join(", ")}. An unbought shelf pays only their printed line.</b>`;
  const draftBits = [];
  if (d.draftflowDmgPer === 1) draftBits.push(`+1 damage per Draftflow step`);
  if (d.draftflowDmgPer === 2) draftBits.push(`+1 damage per 2 Draftflow steps`);
  if (d.draftflowBlkPer) draftBits.push(`+1 Block per Draftflow step`);
  if (d.draftflowPoisonPer) draftBits.push(`+1 Poison per ${d.draftflowPoisonPer} Draftflow steps`);
  if (d.draftflowDrawAt) draftBits.push(`at ${d.draftflowDrawAt}+ Draftflow draw 1 more card`);
  if (d.draftflowEnergyAt) draftBits.push(`at ${d.draftflowEnergyAt} Draftflow gain 1 Energy`);
  if (d.draftflowBank) draftBits.push(`then fan the picks and gain Block equal to your Draftflow, drafting nothing`);
  const draftLine = !d.draftflow || d.draftflowPower ? ""
    : ` <b style="color:#a8e6ff">🎴 Draftflow — a talisman drafted is a weapon (2 Draftflow steps per talisman truly drafted into the deck from a victory reward this run, up to 8; skipping, casing, buying, renting and relic drafts pick nothing): ${draftBits.join(", ")}. An undrafted reward pays only their printed line.</b>`;
  const skipBits = [];
  if (d.skipflowDmgPer === 1) skipBits.push(`+1 damage per Skipflow step`);
  if (d.skipflowDmgPer === 2) skipBits.push(`+1 damage per 2 Skipflow steps`);
  if (d.skipflowBlkPer) skipBits.push(`+1 Block per Skipflow step`);
  if (d.skipflowPoisonPer) skipBits.push(`+1 Poison per ${d.skipflowPoisonPer} Skipflow steps`);
  if (d.skipflowDrawAt) skipBits.push(`at ${d.skipflowDrawAt}+ Skipflow draw 1 more card`);
  if (d.skipflowEnergyAt) skipBits.push(`at ${d.skipflowEnergyAt} Skipflow gain 1 Energy`);
  if (d.skipflowBank) skipBits.push(`then walk past the refused paper and gain Block equal to your Skipflow, skipping nothing`);
  const skipLine = !d.skipflow || d.skipflowPower ? ""
    : ` <b style="color:#c8f7c5">🚶 Skipflow — a reward refused is a weapon (2 Skipflow steps per victory-reward draft truly skipped this run, up to 8; drafting, casing, skipping a relic for gold and walking away from other choices refuse nothing here): ${skipBits.join(", ")}. An unskipped reward pays only their printed line.</b>`;
  const caseBits = [];
  if (d.caseflowDmgPer === 1) caseBits.push(`+1 damage per Caseflow step`);
  if (d.caseflowDmgPer === 2) caseBits.push(`+1 damage per 2 Caseflow steps`);
  if (d.caseflowBlkPer) caseBits.push(`+1 Block per Caseflow step`);
  if (d.caseflowPoisonPer) caseBits.push(`+1 Poison per ${d.caseflowPoisonPer} Caseflow steps`);
  if (d.caseflowDrawAt) caseBits.push(`at ${d.caseflowDrawAt}+ Caseflow draw 1 more card`);
  if (d.caseflowEnergyAt) caseBits.push(`at ${d.caseflowEnergyAt} Caseflow gain 1 Energy`);
  if (d.caseflowBank) caseBits.push(`then close the lid and gain Block equal to your Caseflow, casing nothing`);
  const caseLine = !d.caseflow || d.caseflowPower ? ""
    : ` <b style="color:#ffd9a8">🧳 Caseflow — an answer set aside is a weapon (3 Caseflow steps per talisman truly cased in the sideboard this run, up to 8; drafting, skipping, swapping the case and a full case case nothing here): ${caseBits.join(", ")}. An unopened case pays only their printed line.</b>`;
  const swapBits = [];
  if (d.swapflowDmgPer === 1) swapBits.push(`+1 damage per Swapflow step`);
  if (d.swapflowDmgPer === 2) swapBits.push(`+1 damage per 2 Swapflow steps`);
  if (d.swapflowBlkPer) swapBits.push(`+1 Block per Swapflow step`);
  if (d.swapflowPoisonPer) swapBits.push(`+1 Poison per ${d.swapflowPoisonPer} Swapflow steps`);
  if (d.swapflowDrawAt) swapBits.push(`at ${d.swapflowDrawAt}+ Swapflow draw 1 more card`);
  if (d.swapflowEnergyAt) swapBits.push(`at ${d.swapflowEnergyAt} Swapflow gain 1 Energy`);
  if (d.swapflowBank) swapBits.push(`then trade places and gain Block equal to your Swapflow, swapping nothing`);
  const swapLine = !d.swapflow || d.swapflowPower ? ""
    : ` <b style="color:#b8f7d4">🔁 Swapflow — the answer traded in is a weapon (3 Swapflow steps per sideboard swap truly made on the map this run, up to 8; casing, drafting, skipping and a refused swap swap nothing here): ${swapBits.join(", ")}. An unswapped case pays only their printed line.</b>`;
  const refBits = [];
  if (d.refuseflowDmgPer === 1) refBits.push(`+1 damage per Refuseflow step`);
  if (d.refuseflowDmgPer === 2) refBits.push(`+1 damage per 2 Refuseflow steps`);
  if (d.refuseflowBlkPer) refBits.push(`+1 Block per Refuseflow step`);
  if (d.refuseflowPoisonPer) refBits.push(`+1 Poison per ${d.refuseflowPoisonPer} Refuseflow steps`);
  if (d.refuseflowDrawAt) refBits.push(`at ${d.refuseflowDrawAt}+ Refuseflow draw 1 more card`);
  if (d.refuseflowEnergyAt) refBits.push(`at ${d.refuseflowEnergyAt} Refuseflow gain 1 Energy`);
  if (d.refuseflowBank) refBits.push(`then weigh the refusal and gain Block equal to your Refuseflow, refusing nothing`);
  const refLine = !d.refuseflow || d.refuseflowPower ? ""
    : ` <b style="color:#ffd98a">🙅 Refuseflow — the relic refused is a weapon (4 Refuseflow steps per relic draft truly skipped for its 40 gold this run, up to 8; claiming a relic, skipping a card draft and refusing the boss hoard refuse nothing here): ${refBits.join(", ")}. An unrefused draft pays only their printed line.</b>`;
  const chestBits = [];
  if (d.chestflowDmgPer === 1) chestBits.push(`+1 damage per Chestflow step`);
  if (d.chestflowDmgPer === 2) chestBits.push(`+1 damage per 2 Chestflow steps`);
  if (d.chestflowBlkPer) chestBits.push(`+1 Block per Chestflow step`);
  if (d.chestflowPoisonPer) chestBits.push(`+1 Poison per ${d.chestflowPoisonPer} Chestflow steps`);
  if (d.chestflowDrawAt) chestBits.push(`at ${d.chestflowDrawAt}+ Chestflow draw 1 more card`);
  if (d.chestflowEnergyAt) chestBits.push(`at ${d.chestflowEnergyAt} Chestflow gain 1 Energy`);
  if (d.chestflowBank) chestBits.push(`then rattle the empty box and gain Block equal to your Chestflow, opening nothing`);
  const chestLine = !d.chestflow || d.chestflowPower ? ""
    : ` <b style="color:#ffb3c8">🎁 Chestflow — the box opened is a weapon (4 Chestflow steps per treasure box truly opened this run, up to 8, quiet or breathing alike; leaving a box sealed, claiming the relic inside and skipping that draft open nothing here): ${chestBits.join(", ")}. A sealed box pays only their printed line.</b>`;
  const pactBits = [];
  if (d.pactflowDmgPer === 1) pactBits.push(`+1 damage per Pactflow step`);
  if (d.pactflowDmgPer === 2) pactBits.push(`+1 damage per 2 Pactflow steps`);
  if (d.pactflowBlkPer) pactBits.push(`+1 Block per Pactflow step`);
  if (d.pactflowPoisonPer) pactBits.push(`+1 Poison per ${d.pactflowPoisonPer} Pactflow steps`);
  if (d.pactflowDrawAt) pactBits.push(`at ${d.pactflowDrawAt}+ Pactflow draw 1 more card`);
  if (d.pactflowEnergyAt) pactBits.push(`at ${d.pactflowEnergyAt} Pactflow gain 1 Energy`);
  if (d.pactflowBank) pactBits.push(`then read the fine print and gain Block equal to your Pactflow, signing nothing`);
  const pactLine = !d.pactflow || d.pactflowPower ? ""
    : ` <b style="color:#ffab91">📜 Pactflow — the contract signed is a weapon (4 Pactflow steps per Soul Pact truly signed this run, up to 8; refusing the contract, signing a Tower Decree and a pact merely standing sign nothing here): ${pactBits.join(", ")}. An unsigned soul pays only their printed line.</b>`;
  const edictBits = [];
  if (d.edictflowDmgPer === 1) edictBits.push(`+1 damage per Edictflow step`);
  if (d.edictflowDmgPer === 2) edictBits.push(`+1 damage per 2 Edictflow steps`);
  if (d.edictflowBlkPer) edictBits.push(`+1 Block per Edictflow step`);
  if (d.edictflowPoisonPer) edictBits.push(`+1 Poison per ${d.edictflowPoisonPer} Edictflow steps`);
  if (d.edictflowDrawAt) edictBits.push(`at ${d.edictflowDrawAt}+ Edictflow draw 1 more card`);
  if (d.edictflowEnergyAt) edictBits.push(`at ${d.edictflowEnergyAt} Edictflow gain 1 Energy`);
  if (d.edictflowBank) edictBits.push(`then proclaim the law aloud and gain Block equal to your Edictflow, posting no board`);
  const edictLine = !d.edictflow || d.edictflowPower ? ""
    : ` <b style="color:#ffe9a8">🏛️ Edictflow — the law proclaimed is a weapon (4 Edictflow steps per Tower Decree truly proclaimed this run, up to 8; signing a Soul Pact, refusing the contract and a decree merely standing proclaim nothing here): ${edictBits.join(", ")}. An unposted stair pays only their printed line.</b>`;
  const storyBits = [];
  if (d.storyflowDmgPer === 1) storyBits.push(`+1 damage per Storyflow step`);
  if (d.storyflowDmgPer === 2) storyBits.push(`+1 damage per 2 Storyflow steps`);
  if (d.storyflowBlkPer) storyBits.push(`+1 Block per Storyflow step`);
  if (d.storyflowPoisonPer) storyBits.push(`+1 Poison per ${d.storyflowPoisonPer} Storyflow steps`);
  if (d.storyflowDrawAt) storyBits.push(`at ${d.storyflowDrawAt}+ Storyflow draw 1 more card`);
  if (d.storyflowEnergyAt) storyBits.push(`at ${d.storyflowEnergyAt} Storyflow gain 1 Energy`);
  if (d.storyflowBank) storyBits.push(`then tell the tale aloud and gain Block equal to your Storyflow, advancing no chapter`);
  const storyLine = !d.storyflow || d.storyflowPower ? ""
    : ` <b style="color:#c8e6c9">📖 Storyflow — the tale told is a weapon (2 Storyflow steps per story-arc chapter choice truly made this run, up to 8; one-off event choices, signing a pact and a tale merely standing part-told tell nothing here): ${storyBits.join(", ")}. An untold tale pays only their printed line.</b>`;
  const eventBits = [];
  if (d.eventflowDmgPer === 1) eventBits.push(`+1 damage per Eventflow step`);
  if (d.eventflowDmgPer === 2) eventBits.push(`+1 damage per 2 Eventflow steps`);
  if (d.eventflowBlkPer) eventBits.push(`+1 Block per Eventflow step`);
  if (d.eventflowPoisonPer) eventBits.push(`+1 Poison per ${d.eventflowPoisonPer} Eventflow steps`);
  if (d.eventflowDrawAt) eventBits.push(`at ${d.eventflowDrawAt}+ Eventflow draw 1 more card`);
  if (d.eventflowEnergyAt) eventBits.push(`at ${d.eventflowEnergyAt} Eventflow gain 1 Energy`);
  if (d.eventflowBank) eventBits.push(`then walk the road not taken and gain Block equal to your Eventflow, answering no event`);
  const eventLine = !d.eventflow || d.eventflowPower ? ""
    : ` <b style="color:#ffe0b2">🧭 Eventflow — the strange bargain struck is a weapon (2 Eventflow steps per one-off event choice truly made this run, up to 8; story-arc chapters, signing a pact, bidding at auction and an event merely standing unanswered bargain nothing here): ${eventBits.join(", ")}. An unanswered room pays only their printed line.</b>`;
  const auctionBits = [];
  if (d.auctionflowDmgPer === 1) auctionBits.push(`+1 damage per Auctionflow step`);
  if (d.auctionflowDmgPer === 2) auctionBits.push(`+1 damage per 2 Auctionflow steps`);
  if (d.auctionflowBlkPer) auctionBits.push(`+1 Block per Auctionflow step`);
  if (d.auctionflowPoisonPer) auctionBits.push(`+1 Poison per ${d.auctionflowPoisonPer} Auctionflow steps`);
  if (d.auctionflowDrawAt) auctionBits.push(`at ${d.auctionflowDrawAt}+ Auctionflow draw 1 more card`);
  if (d.auctionflowEnergyAt) auctionBits.push(`at ${d.auctionflowEnergyAt} Auctionflow gain 1 Energy`);
  if (d.auctionflowBank) auctionBits.push(`then hear the gavel and gain Block equal to your Auctionflow, dropping no hammer`);
  const auctionLine = !d.auctionflow || d.auctionflowPower ? ""
    : ` <b style="color:#ffd98a">🔨 Auctionflow — the paddle raised is a weapon (2 Auctionflow steps per bid truly raised at the Ghost Auction this run, up to 8, bluffs included; the rival's answers, folding, winning the lot and gold merely held bid nothing here): ${auctionBits.join(", ")}. A silent paddle pays only their printed line.</b>`;
  const creditBits = [];
  if (d.creditflowDmgPer === 1) creditBits.push(`+1 damage per Creditflow step`);
  if (d.creditflowDmgPer === 2) creditBits.push(`+1 damage per 2 Creditflow steps`);
  if (d.creditflowBlkPer) creditBits.push(`+1 Block per Creditflow step`);
  if (d.creditflowPoisonPer) creditBits.push(`+1 Poison per ${d.creditflowPoisonPer} Creditflow steps`);
  if (d.creditflowDrawAt) creditBits.push(`at ${d.creditflowDrawAt}+ Creditflow draw 1 more card`);
  if (d.creditflowEnergyAt) creditBits.push(`at ${d.creditflowEnergyAt} Creditflow gain 1 Energy`);
  if (d.creditflowBank) creditBits.push(`then read the ledger and gain Block equal to your Creditflow, borrowing nothing`);
  const creditLine = !d.creditflow || d.creditflowPower ? ""
    : ` <b style="color:#b2dfdb">📜 Creditflow — the name signed in the ledger is a weapon (1 Creditflow step per 25 debt truly written when Paper Credit covers a shortfall this run, up to 8; cash sales, arming credit without borrowing, repaying and interest write nothing here): ${creditBits.join(", ")}. An unsigned ledger pays only their printed line.</b>`;
  const stockBits = [];
  if (d.restockflowDmgPer === 1) stockBits.push(`+1 damage per Restockflow step`);
  if (d.restockflowDmgPer === 2) stockBits.push(`+1 damage per 2 Restockflow steps`);
  if (d.restockflowBlkPer) stockBits.push(`+1 Block per Restockflow step`);
  if (d.restockflowPoisonPer) stockBits.push(`+1 Poison per ${d.restockflowPoisonPer} Restockflow steps`);
  if (d.restockflowDrawAt) stockBits.push(`at ${d.restockflowDrawAt}+ Restockflow draw 1 more card`);
  if (d.restockflowEnergyAt) stockBits.push(`at ${d.restockflowEnergyAt} Restockflow gain 1 Energy`);
  if (d.restockflowBank) stockBits.push(`then shuffle the shelf and gain Block equal to your Restockflow, restocking nothing`);
  const stockLine = !d.restockflow || d.restockflowPower ? ""
    : ` <b style="color:#a5d6a7">🔄 Restockflow — the shelf turned over is a weapon (3 Restockflow steps per Paper Shop shelf truly restocked this run, up to 8; browsing, buying, renting, haggling and a restock refused for want of gold turn nothing here): ${stockBits.join(", ")}. An unturned shelf pays only their printed line.</b>`;
  const claimBits = [];
  if (d.bountyflowDmgPer === 1) claimBits.push(`+1 damage per Bountyflow step`);
  if (d.bountyflowDmgPer === 2) claimBits.push(`+1 damage per 2 Bountyflow steps`);
  if (d.bountyflowBlkPer) claimBits.push(`+1 Block per Bountyflow step`);
  if (d.bountyflowPoisonPer) claimBits.push(`+1 Poison per ${d.bountyflowPoisonPer} Bountyflow steps`);
  if (d.bountyflowDrawAt) claimBits.push(`at ${d.bountyflowDrawAt}+ Bountyflow draw 1 more card`);
  if (d.bountyflowEnergyAt) claimBits.push(`at ${d.bountyflowEnergyAt} Bountyflow gain 1 Energy`);
  if (d.bountyflowBank) claimBits.push(`then tear the poster down and gain Block equal to your Bountyflow, claiming nothing`);
  const claimLine = !d.bountyflow || d.bountyflowPower ? ""
    : ` <b style="color:#ffe082">📜 Bountyflow — the condition met is a weapon (2 Bountyflow steps per Bounty Board condition truly claimed at victory this run, up to 8; a bounty merely posted, a condition that slipped away, the wanted poster and the nemesis bounty claim nothing here): ${claimBits.join(", ")}. An unclaimed board pays only their printed line.</b>`;
  const markBits = [];
  if (d.markflowDmgPer === 1) markBits.push(`+1 damage per Markflow step`);
  if (d.markflowDmgPer === 2) markBits.push(`+1 damage per 2 Markflow steps`);
  if (d.markflowBlkPer) markBits.push(`+1 Block per Markflow step`);
  if (d.markflowPoisonPer) markBits.push(`+1 Poison per ${d.markflowPoisonPer} Markflow steps`);
  if (d.markflowDrawAt) markBits.push(`at ${d.markflowDrawAt}+ Markflow draw 1 more card`);
  if (d.markflowEnergyAt) markBits.push(`at ${d.markflowEnergyAt} Markflow gain 1 Energy`);
  if (d.markflowBank) markBits.push(`then read the new road and gain Block equal to your Markflow, rewriting nothing`);
  const markLine = !d.markflow || d.markflowPower ? ""
    : ` <b style="color:#ffcc80">🏮 Markflow — the room rewritten is a weapon (8 Markflow steps per future room truly rewritten by the Lantern Mark this run, up to 8; arming the Mark, keeping it, a rewrite refused and a room merely standing ahead rewrite nothing here): ${markBits.join(", ")}. An unspent Mark pays only their printed line.</b>`;
  const grudgeBits = [];
  if (d.nemesisflowDmgPer === 1) grudgeBits.push(`+1 damage per Nemesisflow step`);
  if (d.nemesisflowDmgPer === 2) grudgeBits.push(`+1 damage per 2 Nemesisflow steps`);
  if (d.nemesisflowBlkPer) grudgeBits.push(`+1 Block per Nemesisflow step`);
  if (d.nemesisflowPoisonPer) grudgeBits.push(`+1 Poison per ${d.nemesisflowPoisonPer} Nemesisflow steps`);
  if (d.nemesisflowDrawAt) grudgeBits.push(`at ${d.nemesisflowDrawAt}+ Nemesisflow draw 1 more card`);
  if (d.nemesisflowEnergyAt) grudgeBits.push(`at ${d.nemesisflowEnergyAt} Nemesisflow gain 1 Energy`);
  if (d.nemesisflowBank) grudgeBits.push(`then rest on the settled grudge and gain Block equal to your Nemesisflow, settling nothing`);
  const grudgeLine = !d.nemesisflow || d.nemesisflowPower ? ""
    : ` <b style="color:#ce93d8">👻 Nemesisflow — the grudge settled is a weapon (4 Nemesisflow steps per Nemesis level truly settled — banished or bottled after it escaped and returned — this run, up to 8; a spirit merely fleeing, a Nemesis merely standing returned and an ordinary banish or bottle settle nothing here): ${grudgeBits.join(", ")}. An unsettled grudge pays only their printed line.</b>`;
  const posterBits = [];
  if (d.wantedflowDmgPer === 1) posterBits.push(`+1 damage per Wantedflow step`);
  if (d.wantedflowDmgPer === 2) posterBits.push(`+1 damage per 2 Wantedflow steps`);
  if (d.wantedflowBlkPer) posterBits.push(`+1 Block per Wantedflow step`);
  if (d.wantedflowPoisonPer) posterBits.push(`+1 Poison per ${d.wantedflowPoisonPer} Wantedflow steps`);
  if (d.wantedflowDrawAt) posterBits.push(`at ${d.wantedflowDrawAt}+ Wantedflow draw 1 more card`);
  if (d.wantedflowEnergyAt) posterBits.push(`at ${d.wantedflowEnergyAt} Wantedflow gain 1 Energy`);
  if (d.wantedflowBank) posterBits.push(`then tear the poster off the wall and gain Block equal to your Wantedflow, claiming nothing`);
  const posterLine = !d.wantedflow || d.wantedflowPower ? ""
    : ` <b style="color:#ff8a65">🎯 Wantedflow — the poster claimed is a weapon (8 Wantedflow steps per wanted poster truly claimed this run, up to 8; a poster merely pinned, an ordinary elite victory, a Bounty Board condition and the nemesis bounty claim nothing here): ${posterBits.join(", ")}. An unclaimed poster pays only their printed line.</b>`;
  const questBits = [];
  if (d.questflowDmgPer === 1) questBits.push(`+1 damage per Questflow step`);
  if (d.questflowDmgPer === 2) questBits.push(`+1 damage per 2 Questflow steps`);
  if (d.questflowBlkPer) questBits.push(`+1 Block per Questflow step`);
  if (d.questflowPoisonPer) questBits.push(`+1 Poison per ${d.questflowPoisonPer} Questflow steps`);
  if (d.questflowDrawAt) questBits.push(`at ${d.questflowDrawAt}+ Questflow draw 1 more card`);
  if (d.questflowEnergyAt) questBits.push(`at ${d.questflowEnergyAt} Questflow gain 1 Energy`);
  if (d.questflowBank) questBits.push(`then tick the errand off and gain Block equal to your Questflow, advancing nothing`);
  const questLine = !d.questflow || d.questflowPower ? ""
    : ` <b style="color:#aed581">📋 Questflow — the errand finished is a weapon (4 Questflow steps per Hero's Errand stage truly completed this run, up to 8; progress merely standing short of the target, a stage merely standing complete from before and frozen trials complete nothing here): ${questBits.join(", ")}. An unfinished errand pays only their printed line.</b>`;
  const blanketBits = [];
  if (d.blanketflowDmgPer === 1) blanketBits.push(`+1 damage per Blanketflow step`);
  if (d.blanketflowDmgPer === 2) blanketBits.push(`+1 damage per 2 Blanketflow steps`);
  if (d.blanketflowBlkPer) blanketBits.push(`+1 Block per Blanketflow step`);
  if (d.blanketflowPoisonPer) blanketBits.push(`+1 Poison per ${d.blanketflowPoisonPer} Blanketflow steps`);
  if (d.blanketflowDrawAt) blanketBits.push(`at ${d.blanketflowDrawAt}+ Blanketflow draw 1 more card`);
  if (d.blanketflowEnergyAt) blanketBits.push(`at ${d.blanketflowEnergyAt} Blanketflow gain 1 Energy`);
  if (d.blanketflowBank) blanketBits.push(`then shake the blanket out and gain Block equal to your Blanketflow, buying nothing`);
  const blanketLine = !d.blanketflow || d.blanketflowPower ? ""
    : ` <b style="color:#ffccbc">🧺 Blanketflow — paper bought off the road is a weapon (4 Blanketflow steps per talisman truly bought off the Wandering Peddler's blanket this run, up to 8; selling to him, buying off a Paper Shop shelf, renting and gold merely standing in hand buy nothing here): ${blanketBits.join(", ")}. An unrolled blanket pays only their printed line.</b>`;
  const stairBits = [];
  if (d.stairflowDmgPer === 1) stairBits.push(`+1 damage per Stairflow step`);
  if (d.stairflowDmgPer === 2) stairBits.push(`+1 damage per 2 Stairflow steps`);
  if (d.stairflowBlkPer) stairBits.push(`+1 Block per Stairflow step`);
  if (d.stairflowPoisonPer) stairBits.push(`+1 Poison per ${d.stairflowPoisonPer} Stairflow steps`);
  if (d.stairflowDrawAt) stairBits.push(`at ${d.stairflowDrawAt}+ Stairflow draw 1 more card`);
  if (d.stairflowEnergyAt) stairBits.push(`at ${d.stairflowEnergyAt} Stairflow gain 1 Energy`);
  if (d.stairflowBank) stairBits.push(`then stand on the landing and gain Block equal to your Stairflow, leaping nowhere`);
  const stairLine = !d.stairflow || d.stairflowPower ? ""
    : ` <b style="color:#ffe082">🪜 Stairflow — the leap taken is a weapon (8 Stairflow steps per Secret Stair truly leapt this run, up to 8; taking the ordinary road, a guardian fight still unwon and floors merely standing above leap nothing here): ${stairBits.join(", ")}. An unleapt stair pays only their printed line.</b>`;
  const altarBits = [];
  if (d.altarflowDmgPer === 1) altarBits.push(`+1 damage per Altarflow step`);
  if (d.altarflowDmgPer === 2) altarBits.push(`+1 damage per 2 Altarflow steps`);
  if (d.altarflowBlkPer) altarBits.push(`+1 Block per Altarflow step`);
  if (d.altarflowPoisonPer) altarBits.push(`+1 Poison per ${d.altarflowPoisonPer} Altarflow steps`);
  if (d.altarflowDrawAt) altarBits.push(`at ${d.altarflowDrawAt}+ Altarflow draw 1 more card`);
  if (d.altarflowEnergyAt) altarBits.push(`at ${d.altarflowEnergyAt} Altarflow gain 1 Energy`);
  if (d.altarflowBank) altarBits.push(`then kneel at the basin and gain Block equal to your Altarflow, offering nothing`);
  const altarLine = !d.altarflow || d.altarflowPower ? ""
    : ` <b style="color:#ff8a80">⛩️ Altarflow — the sacrifice made is a weapon (4 Altarflow steps per sacrifice truly made at the Blood Altar this run, up to 8; walking away whole, a price merely read on the stone and HP merely missing offer nothing here): ${altarBits.join(", ")}. An unbloodied basin pays only their printed line.</b>`;
  const echoBits = [];
  if (d.echoflowDmgPer === 1) echoBits.push(`+1 damage per Echoflow step`);
  if (d.echoflowDmgPer === 2) echoBits.push(`+1 damage per 2 Echoflow steps`);
  if (d.echoflowBlkPer) echoBits.push(`+1 Block per Echoflow step`);
  if (d.echoflowPoisonPer) echoBits.push(`+1 Poison per ${d.echoflowPoisonPer} Echoflow steps`);
  if (d.echoflowDrawAt) echoBits.push(`at ${d.echoflowDrawAt}+ Echoflow draw 1 more card`);
  if (d.echoflowEnergyAt) echoBits.push(`at ${d.echoflowEnergyAt} Echoflow gain 1 Energy`);
  if (d.echoflowBank) echoBits.push(`then answer in kind and gain Block equal to your Echoflow, hearing no lesson`);
  const echoLine = !d.echoflow || d.echoflowPower ? ""
    : ` <b style="color:#b39ddb">👻 Echoflow — the echo answered is a weapon (4 Echoflow steps per Fallen Echo truly answered this run — dueled and banished, or sat with and heard to its last lesson — up to 8; leaving it in the dark, an echo merely standing in the room and a duel still unwon answer nothing here): ${echoBits.join(", ")}. An unanswered echo pays only their printed line.</b>`;
  const keptBits = [];
  if (d.vowflowDmgPer === 1) keptBits.push(`+1 damage per Vowflow step`);
  if (d.vowflowDmgPer === 2) keptBits.push(`+1 damage per 2 Vowflow steps`);
  if (d.vowflowBlkPer) keptBits.push(`+1 Block per Vowflow step`);
  if (d.vowflowPoisonPer) keptBits.push(`+1 Poison per ${d.vowflowPoisonPer} Vowflow steps`);
  if (d.vowflowDrawAt) keptBits.push(`at ${d.vowflowDrawAt}+ Vowflow draw 1 more card`);
  if (d.vowflowEnergyAt) keptBits.push(`at ${d.vowflowEnergyAt} Vowflow gain 1 Energy`);
  if (d.vowflowBank) keptBits.push(`then stand on the kept word and gain Block equal to your Vowflow, promising nothing`);
  const keptLine = !d.vowflow || d.vowflowPower ? ""
    : ` <b style="color:#ffe9a8">📜 Vowflow — the promise kept is a weapon (4 Vowflow steps per vow truly fulfilled this run, up to 8; a vow merely riding in the deck, progress standing short of its goal, a vow paused in the sideboard case and a mirror copy carrying no vow keep nothing here): ${keptBits.join(", ")}. An unkept promise pays only their printed line.</b>`;
  const evoBits = [];
  if (d.evoflowDmgPer === 1) evoBits.push(`+1 damage per Evoflow step`);
  if (d.evoflowDmgPer === 2) evoBits.push(`+1 damage per 2 Evoflow steps`);
  if (d.evoflowBlkPer) evoBits.push(`+1 Block per Evoflow step`);
  if (d.evoflowPoisonPer) evoBits.push(`+1 Poison per ${d.evoflowPoisonPer} Evoflow steps`);
  if (d.evoflowDrawAt) evoBits.push(`at ${d.evoflowDrawAt}+ Evoflow draw 1 more card`);
  if (d.evoflowEnergyAt) evoBits.push(`at ${d.evoflowEnergyAt} Evoflow gain 1 Energy`);
  if (d.evoflowBank) evoBits.push(`then shed the old skin and gain Block equal to your Evoflow, evolving nothing`);
  const evoLine = !d.evoflow || d.evoflowPower ? ""
    : ` <b style="color:#a5d6a7">🧬 Evoflow — the form chosen is a weapon (4 Evoflow steps per talisman truly evolved this run, up to 8; mastery kills standing at tier II, a form deferred to the next tier, an evolved talisman merely carried in from an earlier climb and a mirror copy of an evolved talisman choose nothing here): ${evoBits.join(", ")}. An unchosen form pays only their printed line.</b>`;
  const dealBits = [];
  if (d.dealflowDmgPer === 1) dealBits.push(`+1 damage per Dealflow step`);
  if (d.dealflowDmgPer === 2) dealBits.push(`+1 damage per 2 Dealflow steps`);
  if (d.dealflowBlkPer) dealBits.push(`+1 Block per Dealflow step`);
  if (d.dealflowPoisonPer) dealBits.push(`+1 Poison per ${d.dealflowPoisonPer} Dealflow steps`);
  if (d.dealflowDrawAt) dealBits.push(`at ${d.dealflowDrawAt}+ Dealflow draw 1 more card`);
  if (d.dealflowEnergyAt) dealBits.push(`at ${d.dealflowEnergyAt} Dealflow gain 1 Energy`);
  if (d.dealflowBank) dealBits.push(`then fan the fresh hand and gain Block equal to your Dealflow, redealing nothing`);
  const dealLine = !d.dealflow || d.dealflowPower ? ""
    : ` <b style="color:#8fe3ae">🂠 Dealflow — the second deal is a weapon (1 Dealflow step per talisman truly shuffled back by the Second Deal this combat, up to 8; keeping the first hand, Paper Darts kept in hand, a sealed fate that forbids the redeal and every later draw deal nothing here): ${dealBits.join(", ")}. A kept first hand pays only their printed line.</b>`;
  const bankBits = [];
  if (d.bankflowDmgPer === 1) bankBits.push(`+1 damage per Bankflow step`);
  if (d.bankflowDmgPer === 2) bankBits.push(`+1 damage per 2 Bankflow steps`);
  if (d.bankflowBlkPer) bankBits.push(`+1 Block per Bankflow step`);
  if (d.bankflowPoisonPer) bankBits.push(`+1 Poison per ${d.bankflowPoisonPer} Bankflow steps`);
  if (d.bankflowDrawAt) bankBits.push(`at ${d.bankflowDrawAt}+ Bankflow draw 1 more card`);
  if (d.bankflowEnergyAt) bankBits.push(`at ${d.bankflowEnergyAt} Bankflow gain 1 Energy`);
  if (d.bankflowBank) bankBits.push(`then draw on the savings and gain Block equal to your Bankflow, banking nothing`);
  const bankLine = !d.bankflow || d.bankflowPower ? ""
    : ` <b style="color:#ffb35c">🪔 Bankflow — the ember saved is a weapon (4 Bankflow steps per ember truly banked by the Ember Bank this combat, up to 8; Energy merely held in the orb, a turn ended with 0–1 Energy and the payout ember lighting this turn bank nothing here): ${bankBits.join(", ")}. An empty bank pays only their printed line.</b>`;
  const earnBits = [];
  if (d.earnflowDmgPer === 1) earnBits.push(`+1 damage per Earnflow step`);
  if (d.earnflowDmgPer === 2) earnBits.push(`+1 damage per 2 Earnflow steps`);
  if (d.earnflowBlkPer) earnBits.push(`+1 Block per Earnflow step`);
  if (d.earnflowPoisonPer) earnBits.push(`+1 Poison per ${d.earnflowPoisonPer} Earnflow steps`);
  if (d.earnflowDrawAt) earnBits.push(`at ${d.earnflowDrawAt}+ Earnflow draw 1 more card`);
  if (d.earnflowEnergyAt) earnBits.push(`at ${d.earnflowEnergyAt} Earnflow gain 1 Energy`);
  if (d.earnflowBank) earnBits.push(`then count the takings and gain Block equal to your Earnflow, earning nothing`);
  const earnLine = !d.earnflow || d.earnflowPower ? ""
    : ` <b style="color:#ffd98a">🪙 Earnflow — the gold earned is a weapon (1 Earnflow step per 40 gold of spoils truly earned this run, up to 8; gold merely held, gold borrowed on paper credit and gold handed over a counter earn nothing here): ${earnBits.join(", ")}. An unearned climb pays only their printed line.</b>`;
  const spendBits = [];
  if (d.spendflowDmgPer === 1) spendBits.push(`+1 damage per Spendflow step`);
  if (d.spendflowDmgPer === 2) spendBits.push(`+1 damage per 2 Spendflow steps`);
  if (d.spendflowBlkPer) spendBits.push(`+1 Block per Spendflow step`);
  if (d.spendflowPoisonPer) spendBits.push(`+1 Poison per ${d.spendflowPoisonPer} Spendflow steps`);
  if (d.spendflowDrawAt) spendBits.push(`at ${d.spendflowDrawAt}+ Spendflow draw 1 more card`);
  if (d.spendflowEnergyAt) spendBits.push(`at ${d.spendflowEnergyAt} Spendflow gain 1 Energy`);
  if (d.spendflowBank) spendBits.push(`then turn out the empty purse and gain Block equal to your Spendflow, spending nothing`);
  const spendLine = !d.spendflow || d.spendflowPower ? ""
    : ` <b style="color:#ffd98a">💸 Spendflow — the gold spent is a weapon (1 Spendflow step per 40 gold of cash truly handed over Paper Shop counters this run, up to 8; gold merely held, gold earned in spoils and the borrowed share of a credit sale spend nothing here): ${spendBits.join(", ")}. An unspent purse pays only their printed line.</b>`;
  const repayBits = [];
  if (d.repayflowDmgPer === 1) repayBits.push(`+1 damage per Repayflow step`);
  if (d.repayflowDmgPer === 2) repayBits.push(`+1 damage per 2 Repayflow steps`);
  if (d.repayflowBlkPer) repayBits.push(`+1 Block per Repayflow step`);
  if (d.repayflowPoisonPer) repayBits.push(`+1 Poison per ${d.repayflowPoisonPer} Repayflow steps`);
  if (d.repayflowDrawAt) repayBits.push(`at ${d.repayflowDrawAt}+ Repayflow draw 1 more card`);
  if (d.repayflowEnergyAt) repayBits.push(`at ${d.repayflowEnergyAt} Repayflow gain 1 Energy`);
  if (d.repayflowBank) repayBits.push(`then stamp the receipt and gain Block equal to your Repayflow, repaying nothing`);
  const repayLine = !d.repayflow || d.repayflowPower ? ""
    : ` <b style="color:#a7f3d0">🧾 Repayflow — the debt repaid is a weapon (1 Repayflow step per 25 gold of Paper Credit truly repaid this run, up to 8; borrowing, interest and the Collector's struck share repay nothing here): ${repayBits.join(", ")}. An unrepaid ledger pays only their printed line.</b>`;
  const bangBits = [];
  if (d.fusefireDmgPer === 1) bangBits.push(`+1 damage per Fusefire step`);
  if (d.fusefireDmgPer === 2) bangBits.push(`+1 damage per 2 Fusefire steps`);
  if (d.fusefireBlkPer) bangBits.push(`+1 Block per Fusefire step`);
  if (d.fusefirePoisonPer) bangBits.push(`+1 Poison per ${d.fusefirePoisonPer} Fusefire steps`);
  if (d.fusefireDrawAt) bangBits.push(`at ${d.fusefireDrawAt}+ Fusefire draw 1 more card`);
  if (d.fusefireEnergyAt) bangBits.push(`at ${d.fusefireEnergyAt} Fusefire gain 1 Energy`);
  if (d.fusefireBank) bangBits.push(`then ride the aftershock and gain Block equal to your Fusefire, firing nothing`);
  const bangLine = !d.fusefire || d.fusefirePower ? ""
    : ` <b style="color:#ff8a5c">🎇 Fusefire — the fuse already fired is a weapon (4 Fusefire steps per fuse talisman truly fired this combat, up to 8; lighting a fuse, a fuse still ticking and a Venomflame detonation fire nothing here): ${bangBits.join(", ")}. An unfired room pays only their printed line.</b>`;
  const gemBits = [];
  if (d.shardflowDmgPer === 1) gemBits.push(`+1 damage per Shardflow step`);
  if (d.shardflowDmgPer === 2) gemBits.push(`+1 damage per 2 Shardflow steps`);
  if (d.shardflowBlkPer) gemBits.push(`+1 Block per Shardflow step`);
  if (d.shardflowPoisonPer) gemBits.push(`+1 Poison per ${d.shardflowPoisonPer} Shardflow steps`);
  if (d.shardflowDrawAt) gemBits.push(`at ${d.shardflowDrawAt}+ Shardflow draw 1 more card`);
  if (d.shardflowEnergyAt) gemBits.push(`at ${d.shardflowEnergyAt} Shardflow gain 1 Energy`);
  if (d.shardflowBank) gemBits.push(`then count the shards and gain Block equal to your Shardflow, taking nothing`);
  const gemLine = !d.shardflow || d.shardflowPower ? ""
    : ` <b style="color:#7dd3fc">💎 Shardflow — the shards already taken are a weapon (1 Shardflow step per Soul Shard truly left by a banished or bottled spirit this run, up to 8; shards merely carried, shards handed over by an event and shards spent at the forge take nothing here): ${gemBits.join(", ")}. An untaken climb pays only their printed line.</b>`;
  const flaskBits = [];
  if (d.oilgainDmgPer === 1) flaskBits.push(`+1 damage per Oilgain step`);
  if (d.oilgainDmgPer === 2) flaskBits.push(`+1 damage per 2 Oilgain steps`);
  if (d.oilgainBlkPer) flaskBits.push(`+1 Block per Oilgain step`);
  if (d.oilgainPoisonPer) flaskBits.push(`+1 Poison per ${d.oilgainPoisonPer} Oilgain steps`);
  if (d.oilgainDrawAt) flaskBits.push(`at ${d.oilgainDrawAt}+ Oilgain draw 1 more card`);
  if (d.oilgainEnergyAt) flaskBits.push(`at ${d.oilgainEnergyAt} Oilgain gain 1 Energy`);
  if (d.oilgainBank) flaskBits.push(`then raise the flask and gain Block equal to your Oilgain, pouring nothing`);
  const flaskLine = !d.oilgain || d.oilgainPower ? ""
    : ` <b style="color:#ffb86b">🪔 Oilgain — the oil already poured in is a weapon (2 Oilgain steps per bottle of Lantern Oil truly gained this run, up to 8; oil merely held, oil burned on arts and oil spilled off a full reserve gain nothing here): ${flaskBits.join(", ")}. An unpoured climb pays only their printed line.</b>`;
  const vialBits = [];
  if (d.vialgainDmgPer === 1) vialBits.push(`+1 damage per Vialgain step`);
  if (d.vialgainDmgPer === 2) vialBits.push(`+1 damage per 2 Vialgain steps`);
  if (d.vialgainBlkPer) vialBits.push(`+1 Block per Vialgain step`);
  if (d.vialgainPoisonPer) vialBits.push(`+1 Poison per ${d.vialgainPoisonPer} Vialgain steps`);
  if (d.vialgainDrawAt) vialBits.push(`at ${d.vialgainDrawAt}+ Vialgain draw 1 more card`);
  if (d.vialgainEnergyAt) vialBits.push(`at ${d.vialgainEnergyAt} Vialgain gain 1 Energy`);
  if (d.vialgainBank) vialBits.push(`then raise the belt and gain Block equal to your Vialgain, belting nothing`);
  const vialLine = !d.vialgain || d.vialgainPower ? ""
    : ` <b style="color:#a7f3d0">🧪 Vialgain — the elixir already belted is a weapon (2 Vialgain steps per elixir truly gained into the belt this run, up to 8; an elixir sold off a full belt, elixirs merely riding, brewing and drinking gain nothing here): ${vialBits.join(", ")}. An unbottled climb pays only their printed line.</b>`;
  const deedBits = [];
  if (d.buyoutflowDmgPer === 1) deedBits.push(`+1 damage per Buyoutflow step`);
  if (d.buyoutflowDmgPer === 2) deedBits.push(`+1 damage per 2 Buyoutflow steps`);
  if (d.buyoutflowBlkPer) deedBits.push(`+1 Block per Buyoutflow step`);
  if (d.buyoutflowPoisonPer) deedBits.push(`+1 Poison per ${d.buyoutflowPoisonPer} Buyoutflow steps`);
  if (d.buyoutflowDrawAt) deedBits.push(`at ${d.buyoutflowDrawAt}+ Buyoutflow draw 1 more card`);
  if (d.buyoutflowEnergyAt) deedBits.push(`at ${d.buyoutflowEnergyAt} Buyoutflow gain 1 Energy`);
  if (d.buyoutflowBank) deedBits.push(`then tear the lease and gain Block equal to your Buyoutflow, buying nothing out`);
  const deedLine = !d.buyoutflow || d.buyoutflowPower ? ""
    : ` <b style="color:#ffd98a">🔑 Buyoutflow — the lease already bought out is a weapon (4 Buyoutflow steps per rented talisman truly bought out this run, up to 8; renting, buying outright, handing a lease back and an uncovered buyout deed nothing here): ${deedBits.join(", ")}. An undeeded climb pays only their printed line.</b>`;
  const gateBits = [];
  if (d.gateflowDmgPer === 1) gateBits.push(`+1 damage per Gateflow step`);
  if (d.gateflowDmgPer === 2) gateBits.push(`+1 damage per 2 Gateflow steps`);
  if (d.gateflowBlkPer) gateBits.push(`+1 Block per Gateflow step`);
  if (d.gateflowPoisonPer) gateBits.push(`+1 Poison per ${d.gateflowPoisonPer} Gateflow steps`);
  if (d.gateflowDrawAt) gateBits.push(`at ${d.gateflowDrawAt}+ Gateflow draw 1 more card`);
  if (d.gateflowEnergyAt) gateBits.push(`at ${d.gateflowEnergyAt} Gateflow gain 1 Energy`);
  if (d.gateflowBank) gateBits.push(`then plant the flag and gain Block equal to your Gateflow, winning no gate`);
  const gateLine = !d.gateflow || d.gateflowPower ? ""
    : ` <b style="color:#ffe28a">🏁 Gateflow — the race gate already won is a weapon (3 Gateflow steps per race gate truly beaten to this run, up to 8; leading the rival, a gate the rival claimed first and a speedrun split gate nothing here): ${gateBits.join(", ")}. An ungated climb pays only their printed line.</b>`;
  const riteBits = [];
  if (d.riteflowDmgPer === 1) riteBits.push(`+1 damage per Riteflow step`);
  if (d.riteflowDmgPer === 2) riteBits.push(`+1 damage per 2 Riteflow steps`);
  if (d.riteflowBlkPer) riteBits.push(`+1 Block per Riteflow step`);
  if (d.riteflowPoisonPer) riteBits.push(`+1 Poison per ${d.riteflowPoisonPer} Riteflow steps`);
  if (d.riteflowDrawAt) riteBits.push(`at ${d.riteflowDrawAt}+ Riteflow draw 1 more card`);
  if (d.riteflowEnergyAt) riteBits.push(`at ${d.riteflowEnergyAt} Riteflow gain 1 Energy`);
  if (d.riteflowBank) riteBits.push(`then ring the three bells and gain Block equal to your Riteflow, completing no rite`);
  const riteLine = !d.riteflow || d.riteflowPower ? ""
    : ` <b style="color:#9fe8dd">🪔 Riteflow — the Trinity Rite already completed is a weapon (4 Riteflow steps per rite truly completed this run, up to 8; lighting one or two types, repeating a lit type and a rite standing two-thirds lit complete nothing here): ${riteBits.join(", ")}. An unrited climb pays only their printed line.</b>`;
  const tollBits = [];
  if (d.tollflowDmgPer === 1) tollBits.push(`+1 damage per Tollflow step`);
  if (d.tollflowDmgPer === 2) tollBits.push(`+1 damage per 2 Tollflow steps`);
  if (d.tollflowBlkPer) tollBits.push(`+1 Block per Tollflow step`);
  if (d.tollflowPoisonPer) tollBits.push(`+1 Poison per ${d.tollflowPoisonPer} Tollflow steps`);
  if (d.tollflowDrawAt) tollBits.push(`at ${d.tollflowDrawAt}+ Tollflow draw 1 more card`);
  if (d.tollflowEnergyAt) tollBits.push(`at ${d.tollflowEnergyAt} Tollflow gain 1 Energy`);
  if (d.tollflowBank) tollBits.push(`then stand under the bell and gain Block equal to your Tollflow, ringing no toll`);
  const tollLine = !d.tollflow || d.tollflowPower ? ""
    : ` <b style="color:#c9b8ff">⏳ Tollflow — the Midnight Toll already endured is a weapon (2 Tollflow steps per toll truly rung over you this run, up to 8; turns survived before the bell, Strength standing on spirits and a toll merely warned of toll nothing here): ${tollBits.join(", ")}. An untolled climb pays only their printed line.</b>`;
  const chainBits = [];
  if (d.chainflowDmgPer === 1) chainBits.push(`+1 damage per Chainflow step`);
  if (d.chainflowDmgPer === 2) chainBits.push(`+1 damage per 2 Chainflow steps`);
  if (d.chainflowBlkPer) chainBits.push(`+1 Block per Chainflow step`);
  if (d.chainflowPoisonPer) chainBits.push(`+1 Poison per ${d.chainflowPoisonPer} Chainflow steps`);
  if (d.chainflowDrawAt) chainBits.push(`at ${d.chainflowDrawAt}+ Chainflow draw 1 more card`);
  if (d.chainflowEnergyAt) chainBits.push(`at ${d.chainflowEnergyAt} Chainflow gain 1 Energy`);
  if (d.chainflowBank) chainBits.push(`then answer the bell and gain Block equal to your Chainflow, ringing no chain`);
  const chainLine = !d.chainflow || d.chainflowPower ? ""
    : ` <b style="color:#ffe9a8">🔔 Chainflow — the Echo Chain already rung is a weapon (4 Chainflow steps per chain truly rung this run, up to 8; one or two of a type standing, a chain broken by another type and the Trinity Rite completed chain nothing here): ${chainBits.join(", ")}. An unrung climb pays only their printed line.</b>`;
  const threadBits = [];
  if (d.bondflowDmgPer === 1) threadBits.push(`+1 damage per Bondflow step`);
  if (d.bondflowDmgPer === 2) threadBits.push(`+1 damage per 2 Bondflow steps`);
  if (d.bondflowBlkPer) threadBits.push(`+1 Block per Bondflow step`);
  if (d.bondflowPoisonPer) threadBits.push(`+1 Poison per ${d.bondflowPoisonPer} Bondflow steps`);
  if (d.bondflowDrawAt) threadBits.push(`at ${d.bondflowDrawAt}+ Bondflow draw 1 more card`);
  if (d.bondflowEnergyAt) threadBits.push(`at ${d.bondflowEnergyAt} Bondflow gain 1 Energy`);
  if (d.bondflowBank) threadBits.push(`then pull the thread taut and gain Block equal to your Bondflow, singing no bond`);
  const threadLine = !d.bondflow || d.bondflowPower ? ""
    : ` <b style="color:#ff8fb3">🧵 Bondflow — the Twin Bond already sung is a weapon (4 Bondflow steps per bond truly sung this run, up to 8; one half standing alone, a partner merely in hand and a bond already fired this turn sing nothing here): ${threadBits.join(", ")}. An unsung climb pays only their printed line.</b>`;
  const phaseBits = [];
  if (d.phaseflowDmgPer === 1) phaseBits.push(`+1 damage per Phaseflow step`);
  if (d.phaseflowDmgPer === 2) phaseBits.push(`+1 damage per 2 Phaseflow steps`);
  if (d.phaseflowBlkPer) phaseBits.push(`+1 Block per Phaseflow step`);
  if (d.phaseflowPoisonPer) phaseBits.push(`+1 Poison per ${d.phaseflowPoisonPer} Phaseflow steps`);
  if (d.phaseflowDrawAt) phaseBits.push(`at ${d.phaseflowDrawAt}+ Phaseflow draw 1 more card`);
  if (d.phaseflowEnergyAt) phaseBits.push(`at ${d.phaseflowEnergyAt} Phaseflow gain 1 Energy`);
  if (d.phaseflowBank) phaseBits.push(`then stand in the turned light and gain Block equal to your Phaseflow, turning no phase`);
  const phaseLine = !d.phaseflow || d.phaseflowPower ? ""
    : ` <b style="color:#cfa8ff">🌑 Phaseflow — the boss phase already turned is a weapon (4 Phaseflow steps per phase truly turned this run, up to 8; a boss merely standing enraged, an ordinary spirit below half and a threshold not yet crossed turn nothing here): ${phaseBits.join(", ")}. An unturned climb pays only their printed line.</b>`;
  const trickBits = [];
  if (d.trickflowDmgPer === 1) trickBits.push(`+1 damage per Trickflow step`);
  if (d.trickflowDmgPer === 2) trickBits.push(`+1 damage per 2 Trickflow steps`);
  if (d.trickflowBlkPer) trickBits.push(`+1 Block per Trickflow step`);
  if (d.trickflowPoisonPer) trickBits.push(`+1 Poison per ${d.trickflowPoisonPer} Trickflow steps`);
  if (d.trickflowDrawAt) trickBits.push(`at ${d.trickflowDrawAt}+ Trickflow draw 1 more card`);
  if (d.trickflowEnergyAt) trickBits.push(`at ${d.trickflowEnergyAt} Trickflow gain 1 Energy`);
  if (d.trickflowBank) trickBits.push(`then pocket the lesson and gain Block equal to your Trickflow, suffering no trick`);
  const trickLine = !d.trickflow || d.trickflowPower ? ""
    : ` <b style="color:#ffb3d9">🎭 Trickflow — the trick already suffered is a weapon (3 Trickflow steps per spirit trick truly landed on you this run, up to 8; a trick merely telegraphed, a schemer merely whispering and a trick that takes nothing suffer nothing here): ${trickBits.join(", ")}. An untricked climb pays only their printed line.</b>`;
  const tearBits = [];
  if (d.splitflowDmgPer === 1) tearBits.push(`+1 damage per Splitflow step`);
  if (d.splitflowDmgPer === 2) tearBits.push(`+1 damage per 2 Splitflow steps`);
  if (d.splitflowBlkPer) tearBits.push(`+1 Block per Splitflow step`);
  if (d.splitflowPoisonPer) tearBits.push(`+1 Poison per ${d.splitflowPoisonPer} Splitflow steps`);
  if (d.splitflowDrawAt) tearBits.push(`at ${d.splitflowDrawAt}+ Splitflow draw 1 more card`);
  if (d.splitflowEnergyAt) tearBits.push(`at ${d.splitflowEnergyAt} Splitflow gain 1 Energy`);
  if (d.splitflowBank) tearBits.push(`then stand on the seam and gain Block equal to your Splitflow, tearing no paper`);
  const tearLine = !d.splitflow || d.splitflowPower ? ""
    : ` <b style="color:#ffd9a0">✂️ Splitflow — the seam already torn is a weapon (4 Splitflow steps per Paper Twin truly torn in two this run, up to 8; a Twin merely standing, a Twin bottled whole, a Torn Twin banished and a room too crowded to tear tear nothing here): ${tearBits.join(", ")}. An untorn climb pays only their printed line.</b>`;
  const mimicBits = [];
  if (d.mimicflowDmgPer === 1) mimicBits.push(`+1 damage per Mimicflow step`);
  if (d.mimicflowDmgPer === 2) mimicBits.push(`+1 damage per 2 Mimicflow steps`);
  if (d.mimicflowBlkPer) mimicBits.push(`+1 Block per Mimicflow step`);
  if (d.mimicflowPoisonPer) mimicBits.push(`+1 Poison per ${d.mimicflowPoisonPer} Mimicflow steps`);
  if (d.mimicflowDrawAt) mimicBits.push(`at ${d.mimicflowDrawAt}+ Mimicflow draw 1 more card`);
  if (d.mimicflowEnergyAt) mimicBits.push(`at ${d.mimicflowEnergyAt} Mimicflow gain 1 Energy`);
  if (d.mimicflowBank) mimicBits.push(`then grin back and gain Block equal to your Mimicflow, unmasking nothing`);
  const mimicLine = !d.mimicflow || d.mimicflowPower ? ""
    : ` <b style="color:#ffb3d9">🎁 Mimicflow — the teeth already shown are a weapon (8 Mimicflow steps per Treasure Mimic truly unmasked this run, up to 8; a box left sealed, a quiet box, a mimic merely standing and a mimic banished unmask nothing here): ${mimicBits.join(", ")}. An unbitten climb pays only their printed line.</b>`;
  const clerkBits = [];
  if (d.collectorflowDmgPer === 1) clerkBits.push(`+1 damage per Collectorflow step`);
  if (d.collectorflowDmgPer === 2) clerkBits.push(`+1 damage per 2 Collectorflow steps`);
  if (d.collectorflowBlkPer) clerkBits.push(`+1 Block per Collectorflow step`);
  if (d.collectorflowPoisonPer) clerkBits.push(`+1 Poison per ${d.collectorflowPoisonPer} Collectorflow steps`);
  if (d.collectorflowDrawAt) clerkBits.push(`at ${d.collectorflowDrawAt}+ Collectorflow draw 1 more card`);
  if (d.collectorflowEnergyAt) clerkBits.push(`at ${d.collectorflowEnergyAt} Collectorflow gain 1 Energy`);
  if (d.collectorflowBank) clerkBits.push(`then close the book and gain Block equal to your Collectorflow, striking no debt`);
  const clerkLine = !d.collectorflow || d.collectorflowPower ? ""
    : ` <b style="color:#a7f3d0">⚖️ Collectorflow — the debt struck off is a weapon (1 Collectorflow step per 25 gold of debt the Debt Collector truly struck from your ledger this run, up to 8; debt merely owed, the Collector merely standing, borrowing, interest and honest repayment strike nothing here): ${clerkBits.join(", ")}. An unstruck climb pays only their printed line.</b>`;
  const meritBits = [];
  if (d.gradeflowDmgPer === 1) meritBits.push(`+1 damage per Gradeflow step`);
  if (d.gradeflowDmgPer === 2) meritBits.push(`+1 damage per 2 Gradeflow steps`);
  if (d.gradeflowBlkPer) meritBits.push(`+1 Block per Gradeflow step`);
  if (d.gradeflowPoisonPer) meritBits.push(`+1 Poison per ${d.gradeflowPoisonPer} Gradeflow steps`);
  if (d.gradeflowDrawAt) meritBits.push(`at ${d.gradeflowDrawAt}+ Gradeflow draw 1 more card`);
  if (d.gradeflowEnergyAt) meritBits.push(`at ${d.gradeflowEnergyAt} Gradeflow gain 1 Energy`);
  if (d.gradeflowBank) meritBits.push(`then hold up the report card and gain Block equal to your Gradeflow, grading nothing`);
  const meritLine = !d.gradeflow || d.gradeflowPower ? ""
    : ` <b style="color:#ffe98a">🌟 Gradeflow — the report card is a weapon (2 Gradeflow steps per S or A battle grade truly earned this run, up to 8; a B, C or D win, a flawless streak merely standing and a grade merely hoped for earn nothing here): ${meritBits.join(", ")}. An ungraded climb pays only their printed line.</b>`;
  const triumphBits = [];
  if (d.victoryflowDmgPer === 1) triumphBits.push(`+1 damage per Victoryflow step`);
  if (d.victoryflowDmgPer === 2) triumphBits.push(`+1 damage per 2 Victoryflow steps`);
  if (d.victoryflowBlkPer) triumphBits.push(`+1 Block per Victoryflow step`);
  if (d.victoryflowPoisonPer) triumphBits.push(`+1 Poison per ${d.victoryflowPoisonPer} Victoryflow steps`);
  if (d.victoryflowDrawAt) triumphBits.push(`at ${d.victoryflowDrawAt}+ Victoryflow draw 1 more card`);
  if (d.victoryflowEnergyAt) triumphBits.push(`at ${d.victoryflowEnergyAt} Victoryflow gain 1 Energy`);
  if (d.victoryflowBank) triumphBits.push(`then raise the banner and gain Block equal to your Victoryflow, winning nothing`);
  const triumphLine = !d.victoryflow || d.victoryflowPower ? ""
    : ` <b style="color:#ffd98a">🏆 Victoryflow — the banner already raised is a weapon (1 Victoryflow step per battle truly won this run, up to 8, every victory S or D, ordinary or crowned; spirits merely banished mid-fight, a flawless streak merely standing and a grade merely hoped for win nothing here): ${triumphBits.join(", ")}. A winless climb pays only their printed line.</b>`;
  const stormBits = [];
  if (d.comboflowDmgPer === 1) stormBits.push(`+1 damage per Comboflow step`);
  if (d.comboflowDmgPer === 2) stormBits.push(`+1 damage per 2 Comboflow steps`);
  if (d.comboflowBlkPer) stormBits.push(`+1 Block per Comboflow step`);
  if (d.comboflowPoisonPer) stormBits.push(`+1 Poison per ${d.comboflowPoisonPer} Comboflow steps`);
  if (d.comboflowDrawAt) stormBits.push(`at ${d.comboflowDrawAt}+ Comboflow draw 1 more card`);
  if (d.comboflowEnergyAt) stormBits.push(`at ${d.comboflowEnergyAt} Comboflow gain 1 Energy`);
  if (d.comboflowBank) stormBits.push(`then ride the aftershock and gain Block equal to your Comboflow, striking no flare`);
  const stormLine = !d.comboflow || d.comboflowPower ? ""
    : ` <b style="color:#ffb3d9">🎴 Comboflow — the flare already struck is a weapon (2 Comboflow steps per combo flare truly struck this run, up to 8; only an Attack landing as every fourth talisman of the turn, when the +4 combo bonus truly rides its damage, writes it — a combo merely standing at three, a Skill or Power landing fourth and a flare merely hoped for strike nothing here): ${stormBits.join(", ")}. An unflared climb pays only their printed line.</b>`;
  const huntBits = [];
  if (d.baneflowDmgPer === 1) huntBits.push(`+1 damage per Baneflow step`);
  if (d.baneflowDmgPer === 2) huntBits.push(`+1 damage per 2 Baneflow steps`);
  if (d.baneflowBlkPer) huntBits.push(`+1 Block per Baneflow step`);
  if (d.baneflowPoisonPer) huntBits.push(`+1 Poison per ${d.baneflowPoisonPer} Baneflow steps`);
  if (d.baneflowDrawAt) huntBits.push(`at ${d.baneflowDrawAt}+ Baneflow draw 1 more card`);
  if (d.baneflowEnergyAt) huntBits.push(`at ${d.baneflowEnergyAt} Baneflow gain 1 Energy`);
  if (d.baneflowBank) huntBits.push(`then rest on the marked weakness and gain Block equal to your Baneflow`);
  const huntLine = !d.baneflow || d.baneflowPower ? ""
    : ` <b style="color:#ffd23c">🎯 Baneflow — the weakness already struck is a weapon (2 Baneflow steps per spirit truly struck through its bane this run, up to 8, once per spirit per play; only an Attack whose school truly matches the spirit's bane, with the +50% truly riding its damage, writes it — a bane merely shown, a wrong-school hit and a Skill or Power aimed at the weakness strike nothing here): ${huntBits.join(", ")}. An unmarked climb pays only their printed line.</b>`;
  const rareBits = [];
  if (d.rareflowDmgPer === 1) rareBits.push(`+1 damage per Rareflow step`);
  if (d.rareflowDmgPer === 2) rareBits.push(`+1 damage per 2 Rareflow steps`);
  if (d.rareflowBlkPer) rareBits.push(`+1 Block per Rareflow step`);
  if (d.rareflowPoisonPer) rareBits.push(`+1 Poison per ${d.rareflowPoisonPer} Rareflow steps`);
  if (d.rareflowDrawAt) rareBits.push(`at ${d.rareflowDrawAt}+ Rareflow draw 1 more card`);
  if (d.rareflowEnergyAt) rareBits.push(`at ${d.rareflowEnergyAt} Rareflow gain 1 Energy`);
  if (d.rareflowBank) rareBits.push(`then show the gem and gain Block equal to your Rareflow, playing no rare`);
  const rareLine = !d.rareflow || d.rareflowPower ? ""
    : ` <b style="color:#7ae7ff">💠 Rareflow — the rarity already played is a weapon (2 Rareflow steps per rare talisman truly played this run, up to 8; only a rare truly played writes it — a rare merely drafted, bought, cased or standing in hand or deck, a common or uncommon play and an ephemeral mirror copy of a rare write nothing here): ${rareBits.join(", ")}. An unplayed-rarity climb pays only their printed line.</b>`;
  const temperBits = [];
  if (d.temperflowDmgPer === 1) temperBits.push(`+1 damage per Temperflow step`);
  if (d.temperflowDmgPer === 2) temperBits.push(`+1 damage per 2 Temperflow steps`);
  if (d.temperflowBlkPer) temperBits.push(`+1 Block per Temperflow step`);
  if (d.temperflowPoisonPer) temperBits.push(`+1 Poison per ${d.temperflowPoisonPer} Temperflow steps`);
  if (d.temperflowDrawAt) temperBits.push(`at ${d.temperflowDrawAt}+ Temperflow draw 1 more card`);
  if (d.temperflowEnergyAt) temperBits.push(`at ${d.temperflowEnergyAt} Temperflow gain 1 Energy`);
  if (d.temperflowBank) temperBits.push(`then rest on the temper and gain Block equal to your Temperflow, tempering nothing`);
  const temperLine = !d.temperflow || d.temperflowPower ? ""
    : ` <b style="color:#ffb066">⚒️ Temperflow — the temper already struck is a weapon (2 Temperflow steps per upgraded talisman truly played this run, up to 8; only an upgraded talisman truly played writes it — upgraded paper merely standing in hand, deck or sideboard, an unupgraded play and an ephemeral mirror copy of upgraded paper write nothing here): ${temperBits.join(", ")}. An untempered climb pays only their printed line.</b>`;
  const foilBits = [];
  if (d.foilflowDmgPer === 1) foilBits.push(`+1 damage per Foilflow step`);
  if (d.foilflowDmgPer === 2) foilBits.push(`+1 damage per 2 Foilflow steps`);
  if (d.foilflowBlkPer) foilBits.push(`+1 Block per Foilflow step`);
  if (d.foilflowPoisonPer) foilBits.push(`+1 Poison per ${d.foilflowPoisonPer} Foilflow steps`);
  if (d.foilflowDrawAt) foilBits.push(`at ${d.foilflowDrawAt}+ Foilflow draw 1 more card`);
  if (d.foilflowEnergyAt) foilBits.push(`at ${d.foilflowEnergyAt} Foilflow gain 1 Energy`);
  if (d.foilflowBank) foilBits.push(`then turn the leaf outward and gain Block equal to your Foilflow, playing no foil`);
  const foilLine = !d.foilflow || d.foilflowPower ? ""
    : ` <b style="color:#ffe98a">🌟 Foilflow — the gold leaf already played is a weapon (2 Foilflow steps per foil talisman truly played this run, up to 8; only a foil talisman truly played writes it — foil paper merely standing in hand, deck or sideboard, a matte play and an ephemeral mirror copy of foil paper write nothing here): ${foilBits.join(", ")}. A matte climb pays only their printed line.</b>`;
  const runeBits = [];
  if (d.runeflowDmgPer === 1) runeBits.push(`+1 damage per Runeflow step`);
  if (d.runeflowDmgPer === 2) runeBits.push(`+1 damage per 2 Runeflow steps`);
  if (d.runeflowBlkPer) runeBits.push(`+1 Block per Runeflow step`);
  if (d.runeflowPoisonPer) runeBits.push(`+1 Poison per ${d.runeflowPoisonPer} Runeflow steps`);
  if (d.runeflowDrawAt) runeBits.push(`at ${d.runeflowDrawAt}+ Runeflow draw 1 more card`);
  if (d.runeflowEnergyAt) runeBits.push(`at ${d.runeflowEnergyAt} Runeflow gain 1 Energy`);
  if (d.runeflowBank) runeBits.push(`then read the seals aloud and gain Block equal to your Runeflow, playing no enchanted talisman`);
  const runeLine = !d.runeflow || d.runeflowPower ? ""
    : ` <b style="color:#d9b8ff">🔮 Runeflow — the seal already played is a weapon (2 Runeflow steps per enchanted talisman truly played this run, up to 8; only an enchanted talisman truly played writes it — enchanted paper merely standing in hand, deck or sideboard, an unenchanted play and an ephemeral mirror copy of enchanted paper write nothing here): ${runeBits.join(", ")}. An unsealed climb pays only their printed line.</b>`;
  const pathBits = [];
  if (d.pathflowDmgPer === 1) pathBits.push(`+1 damage per Pathflow step`);
  if (d.pathflowDmgPer === 2) pathBits.push(`+1 damage per 2 Pathflow steps`);
  if (d.pathflowBlkPer) pathBits.push(`+1 Block per Pathflow step`);
  if (d.pathflowPoisonPer) pathBits.push(`+1 Poison per ${d.pathflowPoisonPer} Pathflow steps`);
  if (d.pathflowDrawAt) pathBits.push(`at ${d.pathflowDrawAt}+ Pathflow draw 1 more card`);
  if (d.pathflowEnergyAt) pathBits.push(`at ${d.pathflowEnergyAt} Pathflow gain 1 Energy`);
  if (d.pathflowBank) pathBits.push(`then walk the road back and gain Block equal to your Pathflow, playing no branched talisman`);
  const pathLine = !d.pathflow || d.pathflowPower ? ""
    : ` <b style="color:#a8e6a1">🛤️ Pathflow — the road already walked is a weapon (2 Pathflow steps per branched talisman truly played this run, up to 8; only a branched talisman truly played writes it — branched paper merely standing in hand, deck or sideboard, an unbranched play and an ephemeral mirror copy of branched paper write nothing here): ${pathBits.join(", ")}. An unwalked climb pays only their printed line.</b>`;
  const apexBits = [];
  if (d.apexflowDmgPer === 1) apexBits.push(`+1 damage per Apexflow step`);
  if (d.apexflowDmgPer === 2) apexBits.push(`+1 damage per 2 Apexflow steps`);
  if (d.apexflowBlkPer) apexBits.push(`+1 Block per Apexflow step`);
  if (d.apexflowPoisonPer) apexBits.push(`+1 Poison per ${d.apexflowPoisonPer} Apexflow steps`);
  if (d.apexflowDrawAt) apexBits.push(`at ${d.apexflowDrawAt}+ Apexflow draw 1 more card`);
  if (d.apexflowEnergyAt) apexBits.push(`at ${d.apexflowEnergyAt} Apexflow gain 1 Energy`);
  if (d.apexflowBank) apexBits.push(`then stand on the summit and gain Block equal to your Apexflow, playing no evolved talisman`);
  const apexLine = !d.apexflow || d.apexflowPower ? ""
    : ` <b style="color:#ffb3d9">⛰️ Apexflow — the evolved form already played is a weapon (2 Apexflow steps per evolved talisman truly played this run, up to 8; only an evolved talisman truly played writes it — evolved paper merely standing in hand, deck or sideboard, an unevolved play and an ephemeral mirror copy of evolved paper write nothing here): ${apexBits.join(", ")}. An unevolved climb pays only their printed line.</b>`;
  const turnBits = [];
  if (d.flipflowDmgPer === 1) turnBits.push(`+1 damage per Flipflow step`);
  if (d.flipflowDmgPer === 2) turnBits.push(`+1 damage per 2 Flipflow steps`);
  if (d.flipflowBlkPer) turnBits.push(`+1 Block per Flipflow step`);
  if (d.flipflowPoisonPer) turnBits.push(`+1 Poison per ${d.flipflowPoisonPer} Flipflow steps`);
  if (d.flipflowDrawAt) turnBits.push(`at ${d.flipflowDrawAt}+ Flipflow draw 1 more card`);
  if (d.flipflowEnergyAt) turnBits.push(`at ${d.flipflowEnergyAt} Flipflow gain 1 Energy`);
  if (d.flipflowBank) turnBits.push(`then show the other face and gain Block equal to your Flipflow, playing no back face`);
  const turnLine = !d.flipflow || d.flipflowPower ? ""
    : ` <b style="color:#ffd98a">🪙 Flipflow — the turned face already played is a weapon (2 Flipflow steps per back face of a two-faced talisman truly played this run, up to 8; only a back face truly played writes it — a back face merely standing in hand, deck or sideboard, a front-face play and an ephemeral mirror copy of a back face write nothing here): ${turnBits.join(", ")}. An unturned climb pays only their printed line.</b>`;
  const scriptBits = [];
  if (d.scriptflowDmgPer === 1) scriptBits.push(`+1 damage per Scriptflow step`);
  if (d.scriptflowDmgPer === 2) scriptBits.push(`+1 damage per 2 Scriptflow steps`);
  if (d.scriptflowBlkPer) scriptBits.push(`+1 Block per Scriptflow step`);
  if (d.scriptflowPoisonPer) scriptBits.push(`+1 Poison per ${d.scriptflowPoisonPer} Scriptflow steps`);
  if (d.scriptflowDrawAt) scriptBits.push(`at ${d.scriptflowDrawAt}+ Scriptflow draw 1 more card`);
  if (d.scriptflowEnergyAt) scriptBits.push(`at ${d.scriptflowEnergyAt} Scriptflow gain 1 Energy`);
  if (d.scriptflowBank) scriptBits.push(`then read the draft aloud and gain Block equal to your Scriptflow, playing no inscribed talisman`);
  const scriptLine = !d.scriptflow || d.scriptflowPower ? ""
    : ` <b style="color:#ffe9bb">🖋️ Scriptflow — the inscribed talisman already played is a weapon (2 Scriptflow steps per inscribed talisman truly played this run, up to 8; only an inscribed talisman truly played writes it — authored paper merely standing in hand, deck or sideboard, an ordinary play and an ephemeral mirror copy of authored paper write nothing here): ${scriptBits.join(", ")}. An unwritten climb pays only their printed line.</b>`;
  const oathBits = [];
  if (d.oathflowDmgPer === 1) oathBits.push(`+1 damage per Oathflow step`);
  if (d.oathflowDmgPer === 2) oathBits.push(`+1 damage per 2 Oathflow steps`);
  if (d.oathflowBlkPer) oathBits.push(`+1 Block per Oathflow step`);
  if (d.oathflowPoisonPer) oathBits.push(`+1 Poison per ${d.oathflowPoisonPer} Oathflow steps`);
  if (d.oathflowDrawAt) oathBits.push(`at ${d.oathflowDrawAt}+ Oathflow draw 1 more card`);
  if (d.oathflowEnergyAt) oathBits.push(`at ${d.oathflowEnergyAt} Oathflow gain 1 Energy`);
  if (d.oathflowBank) oathBits.push(`then swear it again and gain Block equal to your Oathflow, playing no vow talisman`);
  const oathLine = !d.oathflow || d.oathflowPower ? ""
    : ` <b style="color:#ffe9a8">🤞 Oathflow — the vow talisman already played is a weapon (2 Oathflow steps per vow talisman truly played this run, up to 8; only a vow talisman truly played writes it — sworn paper merely standing in hand, deck or sideboard, an unsworn play and an ephemeral mirror copy of sworn paper write nothing here): ${oathBits.join(", ")}. An unsworn climb pays only their printed line.</b>`;
  const rentBits = [];
  if (d.rentflowDmgPer === 1) rentBits.push(`+1 damage per Rentflow step`);
  if (d.rentflowDmgPer === 2) rentBits.push(`+1 damage per 2 Rentflow steps`);
  if (d.rentflowBlkPer) rentBits.push(`+1 Block per Rentflow step`);
  if (d.rentflowPoisonPer) rentBits.push(`+1 Poison per ${d.rentflowPoisonPer} Rentflow steps`);
  if (d.rentflowDrawAt) rentBits.push(`at ${d.rentflowDrawAt}+ Rentflow draw 1 more card`);
  if (d.rentflowEnergyAt) rentBits.push(`at ${d.rentflowEnergyAt} Rentflow gain 1 Energy`);
  if (d.rentflowBank) rentBits.push(`then show the receipt and gain Block equal to your Rentflow`);
  const rentLine = !d.rentflow || d.rentflowPower ? ""
    : ` <b style="color:#ffd98a">🧾 Rentflow — the rented talisman already played is a weapon (2 Rentflow steps per rented talisman truly played this run, up to 8; only a rented talisman truly played writes it — borrowed paper merely standing in hand, deck or sideboard, an owned play and an ephemeral mirror copy of borrowed paper write nothing here): ${rentBits.join(", ")}. An unrented climb pays only their printed line.</b>`;
  const vetBits = [];
  if (d.vetflowDmgPer === 1) vetBits.push(`+1 damage per Vetflow step`);
  if (d.vetflowDmgPer === 2) vetBits.push(`+1 damage per 2 Vetflow steps`);
  if (d.vetflowBlkPer) vetBits.push(`+1 Block per Vetflow step`);
  if (d.vetflowPoisonPer) vetBits.push(`+1 Poison per ${d.vetflowPoisonPer} Vetflow steps`);
  if (d.vetflowDrawAt) vetBits.push(`at ${d.vetflowDrawAt}+ Vetflow draw 1 more card`);
  if (d.vetflowEnergyAt) vetBits.push(`at ${d.vetflowEnergyAt} Vetflow gain 1 Energy`);
  if (d.vetflowBank) vetBits.push(`then salute the veterans and gain Block equal to your Vetflow, playing no veteran talisman`);
  const vetLine = !d.vetflow || d.vetflowPower ? ""
    : ` <b style="color:#ffe9a8">🎖️ Vetflow — the veteran talisman already played is a weapon (2 Vetflow steps per veteran talisman truly played this run, up to 8; only a talisman with a mastery tier truly played writes it — inscribed paper merely standing in hand, deck or sideboard, a green play and an ephemeral mirror copy of inscribed paper write nothing here): ${vetBits.join(", ")}. A green climb pays only their printed line.</b>`;
  const schoolBits = [];
  if (d.schoolflowDmgPer === 1) schoolBits.push(`+1 damage per Schoolflow step`);
  if (d.schoolflowDmgPer === 2) schoolBits.push(`+1 damage per 2 Schoolflow steps`);
  if (d.schoolflowBlkPer) schoolBits.push(`+1 Block per Schoolflow step`);
  if (d.schoolflowPoisonPer) schoolBits.push(`+1 Poison per ${d.schoolflowPoisonPer} Schoolflow steps`);
  if (d.schoolflowDrawAt) schoolBits.push(`at ${d.schoolflowDrawAt}+ Schoolflow draw 1 more card`);
  if (d.schoolflowEnergyAt) schoolBits.push(`at ${d.schoolflowEnergyAt} Schoolflow gain 1 Energy`);
  if (d.schoolflowBank) schoolBits.push(`then conduct the choir and gain Block equal to your Schoolflow, waking no resonance`);
  const schoolLine = !d.schoolflow || d.schoolflowPower ? ""
    : ` <b style="color:#b8e6ff">🎼 Schoolflow — the school resonance already woken is a weapon (2 Schoolflow steps per resonance truly woken at the combat door this run, up to 8; only a school of 4 or more truly waking writes it — three of a school merely standing, a resonance merely hoped for and a school thinned below four write nothing here): ${schoolBits.join(", ")}. An uncommitted climb pays only their printed line.</b>`;
  const setBits = [];
  if (d.setflowDmgPer === 1) setBits.push(`+1 damage per Setflow step`);
  if (d.setflowDmgPer === 2) setBits.push(`+1 damage per 2 Setflow steps`);
  if (d.setflowBlkPer) setBits.push(`+1 Block per Setflow step`);
  if (d.setflowPoisonPer) setBits.push(`+1 Poison per ${d.setflowPoisonPer} Setflow steps`);
  if (d.setflowDrawAt) setBits.push(`at ${d.setflowDrawAt}+ Setflow draw 1 more card`);
  if (d.setflowEnergyAt) setBits.push(`at ${d.setflowEnergyAt} Setflow gain 1 Energy`);
  if (d.setflowBank) setBits.push(`then fit the last piece and gain Block equal to your Setflow, waking no set`);
  const setLine = !d.setflow || d.setflowPower ? ""
    : ` <b style="color:#e6c8ff">🧩 Setflow — the relic set resonance already woken is a weapon (2 Setflow steps per waking truly woken at the combat door this run, up to 8; only a family of 2 or more carried into combat truly waking writes it, and a full family of three wakes twice — one piece merely standing on the shelf, a set merely hoped for and a family broken below two write nothing here): ${setBits.join(", ")}. A piecemeal climb pays only their printed line.</b>`;
  const pairBits = [];
  if (d.pairflowDmgPer === 1) pairBits.push(`+1 damage per Pairflow step`);
  if (d.pairflowDmgPer === 2) pairBits.push(`+1 damage per 2 Pairflow steps`);
  if (d.pairflowBlkPer) pairBits.push(`+1 Block per Pairflow step`);
  if (d.pairflowPoisonPer) pairBits.push(`+1 Poison per ${d.pairflowPoisonPer} Pairflow steps`);
  if (d.pairflowDrawAt) pairBits.push(`at ${d.pairflowDrawAt}+ Pairflow draw 1 more card`);
  if (d.pairflowEnergyAt) pairBits.push(`at ${d.pairflowEnergyAt} Pairflow gain 1 Energy`);
  if (d.pairflowBank) pairBits.push(`then strike the seam and gain Block equal to your Pairflow, humming no pair`);
  const pairLine = !d.pairflow || d.pairflowPower ? ""
    : ` <b style="color:#ffd98a">🔗 Pairflow — the fused pair already hummed is a weapon (2 Pairflow steps per hum truly hummed at the combat door this run, up to 8; only a fused pair carried into combat truly humming writes it — a pair merely welded and standing on the shelf, two relics merely carried side by side and a hum merely hoped for write nothing here): ${pairBits.join(", ")}. An unhummed climb pays only their printed line.</b>`;
  const throneBits = [];
  if (d.throneflowDmgPer === 1) throneBits.push(`+1 damage per Throneflow step`);
  if (d.throneflowDmgPer === 2) throneBits.push(`+1 damage per 2 Throneflow steps`);
  if (d.throneflowBlkPer) throneBits.push(`+1 Block per Throneflow step`);
  if (d.throneflowPoisonPer) throneBits.push(`+1 Poison per ${d.throneflowPoisonPer} Throneflow steps`);
  if (d.throneflowDrawAt) throneBits.push(`at ${d.throneflowDrawAt}+ Throneflow draw 1 more card`);
  if (d.throneflowEnergyAt) throneBits.push(`at ${d.throneflowEnergyAt} Throneflow gain 1 Energy`);
  if (d.throneflowBank) throneBits.push(`then bow to the throne and gain Block equal to your Throneflow, waking no relic`);
  const throneLine = !d.throneflow || d.throneflowPower ? ""
    : ` <b style="color:#ffe9a8">👑 Throneflow — the boss relic already woken is a weapon (2 Throneflow steps per waking truly woken at the combat door this run, up to 8; only a boss relic carried into combat truly waking, price and all, writes it — a boss relic merely drafted and standing on the shelf, an ordinary relic carried in and a waking merely hoped for write nothing here): ${throneBits.join(", ")}. An uncrowned climb pays only their printed line.</b>`;
  const affixBits = [];
  if (d.affixflowDmgPer === 1) affixBits.push(`+1 damage per Affixflow step`);
  if (d.affixflowDmgPer === 2) affixBits.push(`+1 damage per 2 Affixflow steps`);
  if (d.affixflowBlkPer) affixBits.push(`+1 Block per Affixflow step`);
  if (d.affixflowPoisonPer) affixBits.push(`+1 Poison per ${d.affixflowPoisonPer} Affixflow steps`);
  if (d.affixflowDrawAt) affixBits.push(`at ${d.affixflowDrawAt}+ Affixflow draw 1 more card`);
  if (d.affixflowEnergyAt) affixBits.push(`at ${d.affixflowEnergyAt} Affixflow gain 1 Energy`);
  if (d.affixflowBank) affixBits.push(`then read the marks and gain Block equal to your Affixflow, facing no new mark`);
  const affixLine = !d.affixflow || d.affixflowPower ? ""
    : ` <b style="color:#9ad1ff">🧿 Affixflow — the curse-mark already faced is a weapon (2 Affixflow steps per distinct elite curse-mark truly faced at the combat door this run, up to 8; only a marked spirit truly standing before you writes it — a mark merely scouted on the map, the same mark faced again and an unmarked spirit write nothing here): ${affixBits.join(", ")}. An unmarked climb pays only their printed line.</b>`;
  const terrBits = [];
  if (d.terrainflowDmgPer === 1) terrBits.push(`+1 damage per Terrainflow step`);
  if (d.terrainflowDmgPer === 2) terrBits.push(`+1 damage per 2 Terrainflow steps`);
  if (d.terrainflowBlkPer) terrBits.push(`+1 Block per Terrainflow step`);
  if (d.terrainflowPoisonPer) terrBits.push(`+1 Poison per ${d.terrainflowPoisonPer} Terrainflow steps`);
  if (d.terrainflowDrawAt) terrBits.push(`at ${d.terrainflowDrawAt}+ Terrainflow draw 1 more card`);
  if (d.terrainflowEnergyAt) terrBits.push(`at ${d.terrainflowEnergyAt} Terrainflow gain 1 Energy`);
  if (d.terrainflowBank) terrBits.push(`then read the ground and gain Block equal to your Terrainflow, standing on no new terrain`);
  const terrLine = !d.terrainflow || d.terrainflowPower ? ""
    : ` <b style="color:#b8e6a0">🧭 Terrainflow — the ground already stood on is a weapon (2 Terrainflow steps per distinct feng-shui terrain truly fought on this run, up to 8; only a combat truly fought on that ground writes it — a terrain merely scouted on the map, the same ground fought on again and a room merely passed through write nothing here): ${terrBits.join(", ")}. An unstood climb pays only their printed line.</b>`;
  const skyBits = [];
  if (d.weatherflowDmgPer === 1) skyBits.push(`+1 damage per Weatherflow step`);
  if (d.weatherflowDmgPer === 2) skyBits.push(`+1 damage per 2 Weatherflow steps`);
  if (d.weatherflowBlkPer) skyBits.push(`+1 Block per Weatherflow step`);
  if (d.weatherflowPoisonPer) skyBits.push(`+1 Poison per ${d.weatherflowPoisonPer} Weatherflow steps`);
  if (d.weatherflowDrawAt) skyBits.push(`at ${d.weatherflowDrawAt}+ Weatherflow draw 1 more card`);
  if (d.weatherflowEnergyAt) skyBits.push(`at ${d.weatherflowEnergyAt} Weatherflow gain 1 Energy`);
  if (d.weatherflowBank) skyBits.push(`then read the sky and gain Block equal to your Weatherflow, weathering no new sky`);
  const skyLine = !d.weatherflow || d.weatherflowPower ? ""
    : ` <b style="color:#a8d8ff">🌦️ Weatherflow — the sky already weathered is a weapon (3 Weatherflow steps per distinct tower weather truly fought under this run, up to 8; only a combat truly fought under that sky writes it — a weather merely scouted ahead, the same sky fought under again and a room merely passed through write nothing here): ${skyBits.join(", ")}. An unweathered climb pays only their printed line.</b>`;
  const doorBits = [];
  if (d.roomflowDmgPer === 1) doorBits.push(`+1 damage per Roomflow step`);
  if (d.roomflowDmgPer === 2) doorBits.push(`+1 damage per 2 Roomflow steps`);
  if (d.roomflowBlkPer) doorBits.push(`+1 Block per Roomflow step`);
  if (d.roomflowPoisonPer) doorBits.push(`+1 Poison per ${d.roomflowPoisonPer} Roomflow steps`);
  if (d.roomflowDrawAt) doorBits.push(`at ${d.roomflowDrawAt}+ Roomflow draw 1 more card`);
  if (d.roomflowEnergyAt) doorBits.push(`at ${d.roomflowEnergyAt} Roomflow gain 1 Energy`);
  if (d.roomflowBank) doorBits.push(`then read the doors and gain Block equal to your Roomflow, entering no new kind of room`);
  const doorLine = !d.roomflow || d.roomflowPower ? ""
    : ` <b style="color:#ffc8a8">🚪 Roomflow — every kind of room already entered is a weapon (1 Roomflow step per distinct kind of room truly entered this run, up to 8; only entering that room writes it — a kind merely scouted on the map, the same kind entered again and a floor leapt over by the secret stair write nothing here): ${doorBits.join(", ")}. A one-door climb pays only their printed line.</b>`;
  const ghostBits = [];
  if (d.ghostflowDmgPer === 1) ghostBits.push(`+1 damage per Ghostflow step`);
  if (d.ghostflowDmgPer === 2) ghostBits.push(`+1 damage per 2 Ghostflow steps`);
  if (d.ghostflowBlkPer) ghostBits.push(`+1 Block per Ghostflow step`);
  if (d.ghostflowPoisonPer) ghostBits.push(`+1 Poison per ${d.ghostflowPoisonPer} Ghostflow steps`);
  if (d.ghostflowDrawAt) ghostBits.push(`at ${d.ghostflowDrawAt}+ Ghostflow draw 1 more card`);
  if (d.ghostflowEnergyAt) ghostBits.push(`at ${d.ghostflowEnergyAt} Ghostflow gain 1 Energy`);
  if (d.ghostflowBank) ghostBits.push(`then name the ghosts and gain Block equal to your Ghostflow, facing no new kind of ghost`);
  const ghostLine = !d.ghostflow || d.ghostflowPower ? ""
    : ` <b style="color:#d8ccff">👻 Ghostflow — every kind of ghost already faced is a weapon (1 Ghostflow step per distinct kind of ghost truly faced this run, up to 8; only a combat truly stood against that kind writes it — a kind merely scouted on the map and the same kind faced again write nothing here): ${ghostBits.join(", ")}. An unmet climb pays only their printed line.</b>`;
  const tasteBits = [];
  if (d.tasteflowDmgPer === 1) tasteBits.push(`+1 damage per Tasteflow step`);
  if (d.tasteflowDmgPer === 2) tasteBits.push(`+1 damage per 2 Tasteflow steps`);
  if (d.tasteflowBlkPer) tasteBits.push(`+1 Block per Tasteflow step`);
  if (d.tasteflowPoisonPer) tasteBits.push(`+1 Poison per ${d.tasteflowPoisonPer} Tasteflow steps`);
  if (d.tasteflowDrawAt) tasteBits.push(`at ${d.tasteflowDrawAt}+ Tasteflow draw 1 more card`);
  if (d.tasteflowEnergyAt) tasteBits.push(`at ${d.tasteflowEnergyAt} Tasteflow gain 1 Energy`);
  if (d.tasteflowBank) tasteBits.push(`then savour the aftertaste and gain Block equal to your Tasteflow, drinking nothing`);
  const tasteLine = !d.tasteflow || d.tasteflowPower ? ""
    : ` <b style="color:#ffb8d8">👅 Tasteflow — every flavour already drunk is a weapon (1 Tasteflow step per distinct potion kind truly drunk this run, up to 8; only truly drinking writes it, a Grand Elixir writing both flavours — a bottle merely belted, brewed or bought and the same flavour drunk again write nothing here): ${tasteBits.join(", ")}. An untasted climb pays only their printed line.</b>`;
  const techBits = [];
  if (d.techflowDmgPer === 1) techBits.push(`+1 damage per Techflow step`);
  if (d.techflowDmgPer === 2) techBits.push(`+1 damage per 2 Techflow steps`);
  if (d.techflowBlkPer) techBits.push(`+1 Block per Techflow step`);
  if (d.techflowPoisonPer) techBits.push(`+1 Poison per ${d.techflowPoisonPer} Techflow steps`);
  if (d.techflowDrawAt) techBits.push(`at ${d.techflowDrawAt}+ Techflow draw 1 more card`);
  if (d.techflowEnergyAt) techBits.push(`at ${d.techflowEnergyAt} Techflow gain 1 Energy`);
  if (d.techflowBank) techBits.push(`then show the toolkit and gain Block equal to your Techflow, burning no oil`);
  const techLine = !d.techflow || d.techflowPower ? ""
    : ` <b style="color:#ffd98a">🔧 Techflow — every oil technique already worked is a weapon (3 Techflow steps per distinct lantern-oil technique truly worked this run, up to 8; only truly burning oil on Rekindle, Brighten or Ward writes it — oil merely held or gained and the same technique worked again write nothing here): ${techBits.join(", ")}. An unworked climb pays only their printed line.</b>`;
  const kindBits = [];
  if (d.kindflowDmgPer === 1) kindBits.push(`+1 damage per Kindflow step`);
  if (d.kindflowDmgPer === 2) kindBits.push(`+1 damage per 2 Kindflow steps`);
  if (d.kindflowBlkPer) kindBits.push(`+1 Block per Kindflow step`);
  if (d.kindflowPoisonPer) kindBits.push(`+1 Poison per ${d.kindflowPoisonPer} Kindflow steps`);
  if (d.kindflowDrawAt) kindBits.push(`at ${d.kindflowDrawAt}+ Kindflow draw 1 more card`);
  if (d.kindflowEnergyAt) kindBits.push(`at ${d.kindflowEnergyAt} Kindflow gain 1 Energy`);
  if (d.kindflowBank) kindBits.push(`then fan the rack open and gain Block equal to your Kindflow, unleashing nothing`);
  const kindLine = !d.kindflow || d.kindflowPower ? ""
    : ` <b style="color:#a8e6ff">🪭 Kindflow — every relic art already shown is a weapon (1 Kindflow step per distinct relic art truly unleashed this run, up to 8; only truly spending an art writes it — an art merely ready, cooling or carried and the same art unleashed again write nothing here): ${kindBits.join(", ")}. An unshown climb pays only their printed line.</b>`;
  const specBits = [];
  if (d.spectrumflowDmgPer === 1) specBits.push(`+1 damage per Spectrumflow step`);
  if (d.spectrumflowDmgPer === 2) specBits.push(`+1 damage per 2 Spectrumflow steps`);
  if (d.spectrumflowBlkPer) specBits.push(`+1 Block per Spectrumflow step`);
  if (d.spectrumflowPoisonPer) specBits.push(`+1 Poison per ${d.spectrumflowPoisonPer} Spectrumflow steps`);
  if (d.spectrumflowDrawAt) specBits.push(`at ${d.spectrumflowDrawAt}+ Spectrumflow draw 1 more card`);
  if (d.spectrumflowEnergyAt) specBits.push(`at ${d.spectrumflowEnergyAt} Spectrumflow gain 1 Energy`);
  if (d.spectrumflowBank) specBits.push(`then unfurl the spectrum and gain Block equal to your Spectrumflow, sounding no school`);
  const specLine = !d.spectrumflow || d.spectrumflowPower ? ""
    : ` <b style="color:#ffb8e6">🌈 Spectrumflow — every school already sounded is a weapon (2 Spectrumflow steps per distinct school truly played this run, up to 8; only truly playing a talisman of that school writes it — a school merely drafted or standing, a school-less basic, a mirror copy and the same school played again write nothing here): ${specBits.join(", ")}. A monochrome climb pays only their printed line.</b>`;
  const sigilBits = [];
  if (d.sigilflowDmgPer === 1) sigilBits.push(`+1 damage per Sigilflow step`);
  if (d.sigilflowDmgPer === 2) sigilBits.push(`+1 damage per 2 Sigilflow steps`);
  if (d.sigilflowBlkPer) sigilBits.push(`+1 Block per Sigilflow step`);
  if (d.sigilflowPoisonPer) sigilBits.push(`+1 Poison per ${d.sigilflowPoisonPer} Sigilflow steps`);
  if (d.sigilflowDrawAt) sigilBits.push(`at ${d.sigilflowDrawAt}+ Sigilflow draw 1 more card`);
  if (d.sigilflowEnergyAt) sigilBits.push(`at ${d.sigilflowEnergyAt} Sigilflow gain 1 Energy`);
  if (d.sigilflowBank) sigilBits.push(`then read the four marks and gain Block equal to your Sigilflow, laying no mark`);
  const sigilLine = !d.sigilflow || d.sigilflowPower ? ""
    : ` <b style="color:#c8ffb8">✴️ Sigilflow — every mark already laid is a weapon (2 Sigilflow steps per distinct mark truly laid this run, up to 8; only truly laying Poison, Burn, Weak or Vulnerable through its door writes it — a mark merely standing and the same mark laid again write nothing here): ${sigilBits.join(", ")}. An unmarked climb pays only their printed line.</b>`;
  const beastBits = [];
  if (d.menagerieflowDmgPer === 1) beastBits.push(`+1 damage per Menagerieflow step`);
  if (d.menagerieflowDmgPer === 2) beastBits.push(`+1 damage per 2 Menagerieflow steps`);
  if (d.menagerieflowBlkPer) beastBits.push(`+1 Block per Menagerieflow step`);
  if (d.menagerieflowPoisonPer) beastBits.push(`+1 Poison per ${d.menagerieflowPoisonPer} Menagerieflow steps`);
  if (d.menagerieflowDrawAt) beastBits.push(`at ${d.menagerieflowDrawAt}+ Menagerieflow draw 1 more card`);
  if (d.menagerieflowEnergyAt) beastBits.push(`at ${d.menagerieflowEnergyAt} Menagerieflow gain 1 Energy`);
  if (d.menagerieflowBank) beastBits.push(`then call the roll of beasts and gain Block equal to your Menagerieflow, folding nothing`);
  const beastLine = !d.menagerieflow || d.menagerieflowPower ? ""
    : ` <b style="color:#ffd9a8">🐾 Menagerieflow — every servant kind already kept is a weapon (2 Menagerieflow steps per distinct kind truly folded or bound this run, up to 8; only truly folding a Paper Crane, Stone Lion or Ink Serpent, or binding a bottled soul, writes it — a servant merely standing or acting and the same kind folded again write nothing here): ${beastBits.join(", ")}. An unbefriended climb pays only their printed line.</b>`;
  const loreBits = [];
  if (d.loreflowDmgPer === 1) loreBits.push(`+1 damage per Loreflow step`);
  if (d.loreflowDmgPer === 2) loreBits.push(`+1 damage per 2 Loreflow steps`);
  if (d.loreflowBlkPer) loreBits.push(`+1 Block per Loreflow step`);
  if (d.loreflowPoisonPer) loreBits.push(`+1 Poison per ${d.loreflowPoisonPer} Loreflow steps`);
  if (d.loreflowDrawAt) loreBits.push(`at ${d.loreflowDrawAt}+ Loreflow draw 1 more card`);
  if (d.loreflowEnergyAt) loreBits.push(`at ${d.loreflowEnergyAt} Loreflow gain 1 Energy`);
  if (d.loreflowBank) loreBits.push(`then retell the tales and gain Block equal to your Loreflow, answering nothing`);
  const loreLine = !d.loreflow || d.loreflowPower ? ""
    : ` <b style="color:#ffe9b8">📚 Loreflow — every strange tale already answered is a weapon (2 Loreflow steps per distinct kind truly answered this run, up to 8; only truly answering the Shrine, Merchant, Well or Gambler writes it — a tale merely standing unanswered, a story chapter and the same tale answered again write nothing here): ${loreBits.join(", ")}. An unheard climb pays only their printed line.</b>`;
  const sealkindBits = [];
  if (d.sealkindflowDmgPer === 1) sealkindBits.push(`+1 damage per Sealkindflow step`);
  if (d.sealkindflowDmgPer === 2) sealkindBits.push(`+1 damage per 2 Sealkindflow steps`);
  if (d.sealkindflowBlkPer) sealkindBits.push(`+1 Block per Sealkindflow step`);
  if (d.sealkindflowPoisonPer) sealkindBits.push(`+1 Poison per ${d.sealkindflowPoisonPer} Sealkindflow steps`);
  if (d.sealkindflowDrawAt) sealkindBits.push(`at ${d.sealkindflowDrawAt}+ Sealkindflow draw 1 more card`);
  if (d.sealkindflowEnergyAt) sealkindBits.push(`at ${d.sealkindflowEnergyAt} Sealkindflow gain 1 Energy`);
  if (d.sealkindflowBank) sealkindBits.push(`then fan the seals and gain Block equal to your Sealkindflow, pressing nothing`);
  const sealkindLine = !d.sealkindflow || d.sealkindflowPower ? ""
    : ` <b style="color:#ffc8e8">🪬 Sealkindflow — every seal already pressed is a weapon (2 Sealkindflow steps per distinct kind truly pressed by your own hand this run, up to 8; only the enchantPanel rune click writes it — a seal merely riding a talisman, a pre-enchanted gift and the same seal pressed again write nothing here): ${sealkindBits.join(", ")}. A one-seal climb pays only their printed line.</b>`;
  const arcBits = [];
  if (d.arcflowDmgPer === 1) arcBits.push(`+1 damage per Arcflow step`);
  if (d.arcflowDmgPer === 2) arcBits.push(`+1 damage per 2 Arcflow steps`);
  if (d.arcflowBlkPer) arcBits.push(`+1 Block per Arcflow step`);
  if (d.arcflowPoisonPer) arcBits.push(`+1 Poison per ${d.arcflowPoisonPer} Arcflow steps`);
  if (d.arcflowDrawAt) arcBits.push(`at ${d.arcflowDrawAt}+ Arcflow draw 1 more card`);
  if (d.arcflowEnergyAt) arcBits.push(`at ${d.arcflowEnergyAt} Arcflow gain 1 Energy`);
  if (d.arcflowBank) arcBits.push(`then recite the chapters and gain Block equal to your Arcflow, answering nothing`);
  const arcLine = !d.arcflow || d.arcflowPower ? ""
    : ` <b style="color:#d8c8ff">📜 Arcflow — every tale already answered is a weapon (3 Arcflow steps per distinct arc truly answered this run, up to 8; only a storyPanel choice truly made writes it — a tale merely standing part-told, a one-off event and the same arc answered again write nothing here): ${arcBits.join(", ")}. An untold climb pays only their printed line.</b>`;
  const costBits = [];
  if (d.costflowDmgPer === 1) costBits.push(`+1 damage per Costflow step`);
  if (d.costflowDmgPer === 2) costBits.push(`+1 damage per 2 Costflow steps`);
  if (d.costflowBlkPer) costBits.push(`+1 Block per Costflow step`);
  if (d.costflowPoisonPer) costBits.push(`+1 Poison per ${d.costflowPoisonPer} Costflow steps`);
  if (d.costflowDrawAt) costBits.push(`at ${d.costflowDrawAt}+ Costflow draw 1 more card`);
  if (d.costflowEnergyAt) costBits.push(`at ${d.costflowEnergyAt} Costflow gain 1 Energy`);
  if (d.costflowBank) costBits.push(`then climb the ladder and gain Block equal to your Costflow, pricing nothing`);
  const costLine = !d.costflow || d.costflowPower ? ""
    : ` <b style="color:#b8e8c8">🪜 Costflow — every price already paid is a weapon (2 Costflow steps per distinct printed cost tier truly played this run — 0, 1, 2, 3 or more, and All-In X — up to 8; only truly playing that tier writes it — a tier merely standing in hand or deck, the same tier played again and an ephemeral mirror copy write nothing here): ${costBits.join(", ")}. An unpriced climb pays only their printed line.</b>`;
  const typeBits = [];
  if (d.typeflowDmgPer === 1) typeBits.push(`+1 damage per Typeflow step`);
  if (d.typeflowDmgPer === 2) typeBits.push(`+1 damage per 2 Typeflow steps`);
  if (d.typeflowBlkPer) typeBits.push(`+1 Block per Typeflow step`);
  if (d.typeflowPoisonPer) typeBits.push(`+1 Poison per ${d.typeflowPoisonPer} Typeflow steps`);
  if (d.typeflowDrawAt) typeBits.push(`at ${d.typeflowDrawAt}+ Typeflow draw 1 more card`);
  if (d.typeflowEnergyAt) typeBits.push(`at ${d.typeflowEnergyAt} Typeflow gain 1 Energy`);
  if (d.typeflowBank) typeBits.push(`then shuffle the kinds and gain Block equal to your Typeflow, sounding nothing`);
  const typeLine = !d.typeflow || d.typeflowPower ? ""
    : ` <b style="color:#a8d8ff">🔀 Typeflow — every kind already sounded is a weapon (3 Typeflow steps per distinct card type truly played this run — attack, skill and power — up to 8; only truly playing that type writes it — a type merely standing in hand or deck, the same type played again and an ephemeral mirror copy write nothing here): ${typeBits.join(", ")}. A one-kind climb pays only their printed line.</b>`;
  const tierBits = [];
  if (d.tierflowDmgPer === 1) tierBits.push(`+1 damage per Tierflow step`);
  if (d.tierflowDmgPer === 2) tierBits.push(`+1 damage per 2 Tierflow steps`);
  if (d.tierflowBlkPer) tierBits.push(`+1 Block per Tierflow step`);
  if (d.tierflowPoisonPer) tierBits.push(`+1 Poison per ${d.tierflowPoisonPer} Tierflow steps`);
  if (d.tierflowDrawAt) tierBits.push(`at ${d.tierflowDrawAt}+ Tierflow draw 1 more card`);
  if (d.tierflowEnergyAt) tierBits.push(`at ${d.tierflowEnergyAt} Tierflow gain 1 Energy`);
  if (d.tierflowBank) tierBits.push(`then count the medals and gain Block equal to your Tierflow, climbing nothing`);
  const tierLine = !d.tierflow || d.tierflowPower ? ""
    : ` <b style="color:#ffe2a8">🥇 Tierflow — every tier already climbed is a weapon (3 Tierflow steps per distinct rarity tier truly played this run — common, uncommon and rare — up to 8; only truly playing that tier writes it — a tier merely standing in hand or deck, the same tier played again and an ephemeral mirror copy write nothing here): ${tierBits.join(", ")}. A one-tier climb pays only their printed line.</b>`;
  const keyBits = [];
  if (d.keywordflowDmgPer === 1) keyBits.push(`+1 damage per Keywordflow step`);
  if (d.keywordflowDmgPer === 2) keyBits.push(`+1 damage per 2 Keywordflow steps`);
  if (d.keywordflowBlkPer) keyBits.push(`+1 Block per Keywordflow step`);
  if (d.keywordflowPoisonPer) keyBits.push(`+1 Poison per ${d.keywordflowPoisonPer} Keywordflow steps`);
  if (d.keywordflowDrawAt) keyBits.push(`at ${d.keywordflowDrawAt}+ Keywordflow draw 1 more card`);
  if (d.keywordflowEnergyAt) keyBits.push(`at ${d.keywordflowEnergyAt} Keywordflow gain 1 Energy`);
  if (d.keywordflowBank) keyBits.push(`then turn the key and gain Block equal to your Keywordflow, sounding no new keyword`);
  const keyLine = !d.keywordflow || d.keywordflowPower ? ""
    : ` <b style="color:#c8ffd9">🔑 Keywordflow — every keyword already sounded is a weapon (2 Keywordflow steps per distinct keyword truly played this run — Retain, Exhaust, Sealed and Dance — up to 8; only truly playing a talisman bearing that keyword writes it — a keyword merely standing in hand or deck, the same keyword played again and an ephemeral mirror copy write nothing here): ${keyBits.join(", ")}. A one-word climb pays only their printed line.</b>`;
  const moonBits = [];
  if (d.moonflowDmgPer === 1) moonBits.push(`+1 damage per Moonflow step`);
  if (d.moonflowDmgPer === 2) moonBits.push(`+1 damage per 2 Moonflow steps`);
  if (d.moonflowBlkPer) moonBits.push(`+1 Block per Moonflow step`);
  if (d.moonflowPoisonPer) moonBits.push(`+1 Poison per ${d.moonflowPoisonPer} Moonflow steps`);
  if (d.moonflowDrawAt) moonBits.push(`at ${d.moonflowDrawAt}+ Moonflow draw 1 more card`);
  if (d.moonflowEnergyAt) moonBits.push(`at ${d.moonflowEnergyAt} Moonflow gain 1 Energy`);
  if (d.moonflowBank) moonBits.push(`then watch the moon and gain Block equal to your Moonflow, living under no new phase`);
  const moonLine = !d.moonflow || d.moonflowPower ? ""
    : ` <b style="color:#d9d2ff">🌙 Moonflow — every phase already lived under is a weapon (4 Moonflow steps per distinct moon phase truly played under this run — Moonlit on odd turns and Deep Night on even — up to 8; only truly playing a talisman under that phase writes it — a phase merely standing over the hand, the same phase played under again and an ephemeral mirror copy write nothing here): ${moonBits.join(", ")}. A one-moon climb pays only their printed line.</b>`;
  const intentBits = [];
  if (d.intentflowDmgPer === 1) intentBits.push(`+1 damage per Intentflow step`);
  if (d.intentflowDmgPer === 2) intentBits.push(`+1 damage per 2 Intentflow steps`);
  if (d.intentflowBlkPer) intentBits.push(`+1 Block per Intentflow step`);
  if (d.intentflowPoisonPer) intentBits.push(`+1 Poison per ${d.intentflowPoisonPer} Intentflow steps`);
  if (d.intentflowDrawAt) intentBits.push(`at ${d.intentflowDrawAt}+ Intentflow draw 1 more card`);
  if (d.intentflowEnergyAt) intentBits.push(`at ${d.intentflowEnergyAt} Intentflow gain 1 Energy`);
  if (d.intentflowBank) intentBits.push(`then read the room and gain Block equal to your Intentflow, telegraphing nothing`);
  const intentLine = !d.intentflow || d.intentflowPower ? ""
    : ` <b style="color:#ffd9c8">👁️ Intentflow — every intent already read is a weapon (2 Intentflow steps per distinct intent kind truly telegraphed this run — attack, block, buff, debuff, trick and flee — up to 8; only an intent truly rolled and shown writes it — a forecast merely quoting odds, an intent merely standing over a spirit, and the same kind shown again write nothing here): ${intentBits.join(", ")}. An unread climb pays only their printed line.</b>`;
  const glowBits = [];
  if (d.glowflowDmgPer === 1) glowBits.push(`+1 damage per Glowflow step`);
  if (d.glowflowDmgPer === 2) glowBits.push(`+1 damage per 2 Glowflow steps`);
  if (d.glowflowBlkPer) glowBits.push(`+1 Block per Glowflow step`);
  if (d.glowflowPoisonPer) glowBits.push(`+1 Poison per ${d.glowflowPoisonPer} Glowflow steps`);
  if (d.glowflowDrawAt) glowBits.push(`at ${d.glowflowDrawAt}+ Glowflow draw 1 more card`);
  if (d.glowflowEnergyAt) glowBits.push(`at ${d.glowflowEnergyAt} Glowflow gain 1 Energy`);
  if (d.glowflowBank) glowBits.push(`then watch the lamp and gain Block equal to your Glowflow, living under no new stance`);
  const glowLine = !d.glowflow || d.glowflowPower ? ""
    : ` <b style="color:#ffe9b8">🪔 Glowflow — every stance already lived under is a weapon (4 Glowflow steps per distinct lantern stance truly played under this run — Bright and Dim — up to 8; only truly playing a talisman under that stance writes it — a stance merely standing over the hand, the same stance played under again and an ephemeral mirror copy write nothing here): ${glowBits.join(", ")}. A one-glow climb pays only their printed line.</b>`;
  const vitalBits = [];
  if (d.vitalflowDmgPer === 1) vitalBits.push(`+1 damage per Vitalflow step`);
  if (d.vitalflowDmgPer === 2) vitalBits.push(`+1 damage per 2 Vitalflow steps`);
  if (d.vitalflowBlkPer) vitalBits.push(`+1 Block per Vitalflow step`);
  if (d.vitalflowPoisonPer) vitalBits.push(`+1 Poison per ${d.vitalflowPoisonPer} Vitalflow steps`);
  if (d.vitalflowDrawAt) vitalBits.push(`at ${d.vitalflowDrawAt}+ Vitalflow draw 1 more card`);
  if (d.vitalflowEnergyAt) vitalBits.push(`at ${d.vitalflowEnergyAt} Vitalflow gain 1 Energy`);
  if (d.vitalflowBank) vitalBits.push(`then pace every band and gain Block equal to your Vitalflow, living in no new band`);
  const vitalLine = !d.vitalflow || d.vitalflowPower ? ""
    : ` <b style="color:#ffc4c4">🩸 Vitalflow — every vitality band already played at is a weapon (2 Vitalflow steps per distinct band truly played at this run — hale, sound, hurt, grave and dying — up to 8; only truly playing a talisman while standing in that band writes it — a band merely stood in, the same band played at again, a curse and an ephemeral mirror copy write nothing here): ${vitalBits.join(", ")}. A one-band climb pays only their printed line.</b>`;
  const energyBits = [];
  if (d.energyflowDmgPer === 1) energyBits.push(`+1 damage per Energyflow step`);
  if (d.energyflowDmgPer === 2) energyBits.push(`+1 damage per 2 Energyflow steps`);
  if (d.energyflowBlkPer) energyBits.push(`+1 Block per Energyflow step`);
  if (d.energyflowPoisonPer) energyBits.push(`+1 Poison per ${d.energyflowPoisonPer} Energyflow steps`);
  if (d.energyflowDrawAt) energyBits.push(`at ${d.energyflowDrawAt}+ Energyflow draw 1 more card`);
  if (d.energyflowEnergyAt) energyBits.push(`at ${d.energyflowEnergyAt} Energyflow gain 1 Energy`);
  if (d.energyflowBank) energyBits.push(`then bank the charge and gain Block equal to your Energyflow, spending no new energy level`);
  const energyLine = !d.energyflow || d.energyflowPower ? ""
    : ` <b style="color:#b8e6c9">🔋 Energyflow — every energy level already played at is a weapon (2 Energyflow steps per distinct energy level truly played at this run — zero, one, two and three or more — up to 8; only truly playing a talisman while holding that much energy writes it — a level merely standing in the lantern, the same level played at again, a curse and an ephemeral mirror copy write nothing here): ${energyBits.join(", ")}. A one-level climb pays only their printed line.</b>`;
  const spanBits = [];
  if (d.spanflowDmgPer === 1) spanBits.push(`+1 damage per Spanflow step`);
  if (d.spanflowDmgPer === 2) spanBits.push(`+1 damage per 2 Spanflow steps`);
  if (d.spanflowBlkPer) spanBits.push(`+1 Block per Spanflow step`);
  if (d.spanflowPoisonPer) spanBits.push(`+1 Poison per ${d.spanflowPoisonPer} Spanflow steps`);
  if (d.spanflowDrawAt) spanBits.push(`at ${d.spanflowDrawAt}+ Spanflow draw 1 more card`);
  if (d.spanflowEnergyAt) spanBits.push(`at ${d.spanflowEnergyAt} Spanflow gain 1 Energy`);
  if (d.spanflowBank) spanBits.push(`then spread the hand wide and gain Block equal to your Spanflow, spending no new hand size`);
  const spanLine = !d.spanflow || d.spanflowPower ? ""
    : ` <b style="color:#b8e6c9">🖐️ Spanflow — every hand size already played at is a weapon (2 Spanflow steps per distinct hand size truly played at this run — one, two, three, four and five or more — up to 8; only truly playing a talisman at that hand size writes it — a size merely standing in hand, the same size played at again, a curse and an ephemeral mirror copy write nothing here): ${spanBits.join(", ")}. A one-span climb pays only their printed line.</b>`;
  const slotBits = [];
  if (d.slotflowDmgPer === 1) slotBits.push(`+1 damage per Slotflow step`);
  if (d.slotflowDmgPer === 2) slotBits.push(`+1 damage per 2 Slotflow steps`);
  if (d.slotflowBlkPer) slotBits.push(`+1 Block per Slotflow step`);
  if (d.slotflowPoisonPer) slotBits.push(`+1 Poison per ${d.slotflowPoisonPer} Slotflow steps`);
  if (d.slotflowDrawAt) slotBits.push(`at ${d.slotflowDrawAt}+ Slotflow draw 1 more card`);
  if (d.slotflowEnergyAt) slotBits.push(`at ${d.slotflowEnergyAt} Slotflow gain 1 Energy`);
  if (d.slotflowBank) slotBits.push(`then pace all three slots and gain Block equal to your Slotflow, spending no new slot`);
  const slotLine = !d.slotflow || d.slotflowPower ? ""
    : ` <b style="color:#b8e6c9">🗂️ Slotflow — every slot already played from is a weapon (3 Slotflow steps per distinct hand slot truly played from this run — first, middle and last — up to 8; only truly playing a talisman from that slot writes it — a slot merely standing in hand, the same slot played from again, a curse and an ephemeral mirror copy write nothing here): ${slotBits.join(", ")}. A one-slot climb pays only their printed line.</b>`;
  const rowBits = [];
  if (d.rowflowDmgPer === 1) rowBits.push(`+1 damage per Rowflow step`);
  if (d.rowflowDmgPer === 2) rowBits.push(`+1 damage per 2 Rowflow steps`);
  if (d.rowflowBlkPer) rowBits.push(`+1 Block per Rowflow step`);
  if (d.rowflowPoisonPer) rowBits.push(`+1 Poison per ${d.rowflowPoisonPer} Rowflow steps`);
  if (d.rowflowDrawAt) rowBits.push(`at ${d.rowflowDrawAt}+ Rowflow draw 1 more card`);
  if (d.rowflowEnergyAt) rowBits.push(`at ${d.rowflowEnergyAt} Rowflow gain 1 Energy`);
  if (d.rowflowBank) rowBits.push(`then pace both ranks and gain Block equal to your Rowflow, aiming at no new row`);
  const rowLine = !d.rowflow || d.rowflowPower ? ""
    : ` <b style="color:#ffc9a3">🧱 Rowflow — every rank already reached is a weapon (4 Rowflow steps per distinct enemy row truly aimed at this run — front and back — up to 8; only truly playing a single-target talisman at a spirit in that row writes it — a row merely standing across the room, the same row aimed at again, an all-spirits sweep, a self talisman and an ephemeral mirror copy write nothing here): ${rowBits.join(", ")}. A one-rank climb pays only their printed line.</b>`;
  const aimBits = [];
  if (d.aimflowDmgPer === 1) aimBits.push(`+1 damage per Aimflow step`);
  if (d.aimflowDmgPer === 2) aimBits.push(`+1 damage per 2 Aimflow steps`);
  if (d.aimflowBlkPer) aimBits.push(`+1 Block per Aimflow step`);
  if (d.aimflowPoisonPer) aimBits.push(`+1 Poison per ${d.aimflowPoisonPer} Aimflow steps`);
  if (d.aimflowDrawAt) aimBits.push(`at ${d.aimflowDrawAt}+ Aimflow draw 1 more card`);
  if (d.aimflowEnergyAt) aimBits.push(`at ${d.aimflowEnergyAt} Aimflow gain 1 Energy`);
  if (d.aimflowBank) aimBits.push(`then lower the bow and gain Block equal to your Aimflow, aiming nothing new`);
  const aimLine = !d.aimflow || d.aimflowPower ? ""
    : ` <b style="color:#ffd9a8">🏹 Aimflow — every aim already taken is a weapon (3 Aimflow steps per distinct aim truly taken this run — one ghost, every ghost and yourself — up to 8; only truly playing a talisman aimed that way writes it — an aim merely standing in hand or deck, the same aim played again and an ephemeral mirror copy write nothing here): ${aimBits.join(", ")}. A one-aim climb pays only their printed line.</b>`;
  return base + shedLine + flipLine + vowLine + sealLine + danceLine + edgeLine + bloodLine + xLine + finaleLine + archiveLine + openingLine + wallLine + lastLine + purseLine + cabinetLine + altitudeLine + handfulLine + leanLine + ashfallLine + borrowedLine + apothLine + shardLine + kindledLine + brimLine + crescLine + miasmaLine + scarLine + pyreLine + unravelLine + throngLine + reserveLine + patienceLine + wellLine + craftLine + tallyLine + gleamLine + prismLine + breachLine + hexLine + debtLine + briarLine + mightLine + graceLine + tyrantLine + burdenLine + plateLine + householdLine + toppleLine + decreeLine + ordealLine + flawLine + paceLine + arsenalLine + spotlightLine + casedLine + seasonedLine + momentumLine + flowLine + retortLine + litwickLine + glassLine + quiverLine + bannerLine + reapLine + chorusLine + shieldLine + mendLine + furnaceLine + crossfireLine + reelLine + schemeLine + afflictLine + rearLine + cullLine + vigilLine + harmonyLine + titheLine + quaffLine + omenLine + shedfallLine + venomflowLine + burnflowLine + blastLine + thornflowLine + servantflowLine + riposteflowLine + oilflowLine + artflowLine + afterglowLine + stanceflowLine + weakflowLine + vulnflowLine + poisonflowLine + brandflowLine + overflowLine + diceLine + jarLine + dartLine + releaseLine + bindLine + offerLine + wagerLine + pinLine + kneeLine + shufLine + summLine + mirrLine + crownLine + roadLine + relLine + brewLine + weldLine + inkLine + fuseLine + enchLine + forkLine + anvilLine + purgeLine + sellLine + restLine + haggleLine + leaseLine + buyLine + draftLine + skipLine + caseLine + swapLine + refLine + chestLine + pactLine + edictLine + storyLine + eventLine + auctionLine + creditLine + stockLine + claimLine + markLine + grudgeLine + posterLine + questLine + blanketLine + stairLine + altarLine + echoLine + keptLine + evoLine + dealLine + bankLine + earnLine + spendLine + repayLine + bangLine + gemLine + flaskLine + vialLine + deedLine + gateLine + riteLine + tollLine + chainLine + threadLine + phaseLine + trickLine + tearLine + mimicLine + clerkLine + meritLine + triumphLine + stormLine + huntLine + rareLine + temperLine + foilLine + runeLine + pathLine + apexLine + turnLine + scriptLine + oathLine + rentLine + vetLine + schoolLine + setLine + pairLine + throneLine + affixLine + terrLine + skyLine + doorLine + ghostLine + tasteLine + techLine + kindLine + specLine + sigilLine + beastLine + loreLine + sealkindLine + arcLine + costLine + typeLine + tierLine + aimLine + keyLine + moonLine + intentLine + glowLine + rowLine + slotLine + spanLine + energyLine + vitalLine +
    (rune ? ` <b style="color:#8a4b08;font-size:13px">✍️ ${rune.text}</b>` : "") +
    (c.foil ? ` <b style="color:#ffe98a">🌟 FOIL +2</b>` : "") +
    (ev ? ` <b style="color:${ev.color}">🧬 ${ev.icon} ${ev.name}</b>` : "") +
    (b ? ` <b style="color:${b.color}">${b.icon} ${b.name}</b>` : "") +
    (e ? ` <b style="color:${e.color}">${e.icon} ${e.text}</b>` : "") +
    (c.kills ? ` <b style="color:#ffd98a">✒️ ${c.kills} banished${mt ? " · +" + mt : ""}</b>` : "");
}
function randomCardId(rarity) {
  const pool = Object.keys(CARDS).filter(id => CARDS[id].rarity === rarity);
  return pool[Math.floor(Math.random() * pool.length)];
}
/* Hero resonance: each climber bends the draft toward a coherent build.
   Bearer = flame / combo / stance, Widow = poison + kindling,
   Monk = retain + scry. Every draft of 3+ guarantees one resonant talisman. */
const AFFINITIES = {
  bearer: {
    label: "Flame Resonance", icon: "🏮",
    cards: ["vitalblade", "vitalward", "vitaltoxin",
      "vitalstep", "vitalsweep", "vitalheart",
      "energyblade", "energyward", "energytoxin",
      "energystep", "energysweep", "energyheart",
      "spanblade", "spanward", "spantoxin",
      "spanstep", "spansweep", "spanheart",
      "slotblade", "slotward", "slottoxin",
      "slotstep", "slotsweep", "slotheart",
      "rowblade", "rowward", "rowtoxin",
      "rowstep", "rowsweep", "rowheart",
      "glowblade", "glowward", "glowtoxin",
      "glowstep", "glowsweep", "glowheart",
      "intentblade", "intentward", "intenttoxin",
      "intentstep", "intentsweep", "intentheart",
      "moonblade", "moonward", "moontoxin",
      "moonstep", "moonsweep", "moonheart",
      "keyblade", "keyward", "keytoxin",
      "keystep", "keysweep", "keyheart",
      "aimblade", "aimward", "aimtoxin",
      "aimstep", "aimsweep", "aimheart",
      "tierblade", "tierward", "tiertoxin",
      "tierstep", "tiersweep", "tierheart",
      "typeblade", "typeward", "typetoxin",
      "typestep", "typesweep", "typeheart",
      "costblade", "costward", "costtoxin",
      "coststep", "costsweep", "costheart",
      "arcblade", "arcward", "arctoxin",
      "arcstep", "arcsweep", "archeart",
      "sealkindblade", "sealkindward", "sealkindtoxin",
      "sealkindstep", "sealkindsweep", "sealkindheart",
      "loreblade", "loreward", "loretoxin",
      "lorestep", "loresweep", "loreheart",
      "beastblade", "beastward", "beasttoxin",
      "beaststep", "beastsweep", "beastheart",
      "sigilblade", "sigilward", "sigiltoxin",
      "sigilstep", "sigilsweep", "sigilheart",
      "specblade", "specward", "spectoxin",
      "specstep", "specsweep", "specheart",
      "kindblade", "kindward", "kindtoxin",
      "kindstep", "kindsweep", "kindheart",
      "techblade", "techward", "techtoxin",
      "techstep", "techsweep", "techheart",
      "tasteblade", "tasteward", "tastetoxin",
      "tastestep", "tastesweep", "tasteheart",
      "ghostblade", "ghostward", "ghosttoxin",
      "ghoststep", "ghostsweep", "ghostheart",
      "doorblade", "doorward", "doortoxin",
      "doorstep", "doorsweep", "doorheart",
      "skyblade", "skyward", "skytoxin",
      "skystep", "skysweep", "skyheart",
      "terrblade", "terrward", "terrtoxin",
      "terrstep", "terrsweep", "terrheart",
      "affixblade", "affixward", "affixtoxin",
      "affixstep", "affixsweep", "affixheart",
      "throneblade", "throneward", "thronetoxin",
      "thronestep", "thronesweep", "throneheart",
      "pairblade", "pairward", "pairtoxin",
      "pairstep", "pairsweep", "pairheart",
      "setblade", "setward", "settoxin",
      "setstep", "setsweep", "setheart",
      "schoolblade", "schoolward", "schooltoxin",
      "schoolstep", "schoolsweep", "schoolheart",
      "vetblade", "vetward", "vettoxin",
      "vetstep", "vetsweep", "vetheart",
      "rentblade", "rentward", "renttoxin",
      "rentstep", "rentsweep", "rentheart",
      "oathblade", "oathward", "oathtoxin",
      "oathstep", "oathsweep", "oathheart",
      "scriptblade", "scriptward", "scripttoxin",
      "scriptstep", "scriptsweep", "scriptheart",
      "flipblade", "flipward", "fliptoxin",
      "flipstep", "flipsweep", "flipheart",
      "apexblade", "apexward", "apextoxin",
      "apexstep", "apexsweep", "apexheart",
      "pathblade", "pathward", "pathtoxin",
      "pathstep", "pathsweep", "pathheart",
      "runeblade", "runeward", "runetoxin",
      "runestep", "runesweep", "runeheart",
      "foilblade", "foilward", "foilvenom",
      "foilstep", "foilsweep", "foilheart",
      "temperblade", "temperward", "tempervenom",
      "temperstep", "tempersweep", "temperheart",
      "rareblade", "rareward", "rarevenom",
      "rarestep", "raresweep", "rareheart",
      "huntblade", "huntward", "huntvenom",
      "huntstep", "huntsweep", "huntheart",
      "stormblade", "stormward", "stormvenom",
      "stormstep", "stormsweep", "stormheart",
      "triumphblade", "triumphward", "triumphvenom",
      "triumphstep", "triumphsweep", "triumphheart",
      "meritblade", "meritward", "meritvenom",
      "meritstep", "meritsweep", "meritheart",
      "clerkblade", "clerkward", "clerkvenom",
      "clerkstep", "clerksweep", "clerkheart",
      "mimicblade", "mimicward", "mimicvenom",
      "mimicstep", "mimicsweep", "mimicheart",
      "tearblade", "tearward", "tearvenom",
      "tearstep", "tearsweep", "tearheart",
      "trickblade", "trickward", "trickvenom",
      "trickstep", "tricksweep", "trickheart",
      "phaseblade", "phaseward", "phasevenom",
      "phasestep", "phasesweep", "phaseheart",
      "threadblade", "threadward", "threadvenom",
      "threadstep", "threadsweep", "threadheart",
      "chainblade", "chainward", "chainvenom",
      "chainstep", "chainsweep", "chainheart",
      "tollblade", "tollward", "tollvenom",
      "tollstep", "tollsweep", "tollheart",
      "riteblade", "riteward", "ritevenom",
      "ritestep", "ritesweep", "riteheart",
      "gateblade", "gateward", "gatevenom",
      "gatestep", "gatesweep", "gateheart",
      "deedblade", "deedward", "deedvenom",
      "deedstep", "deedsweep", "deedheart",
      "vialblade", "vialward", "vialvenom",
      "vialstep", "vialsweep", "vialheart",
      "ember", "twin", "sweep", "mirror", "pyre", "rally", "aegis", "inferno", "supernova", "lioncall", "dartfold", "dartpierce", "shardstorm", "reflectededge", "slowbell", "hundredbells", "coinface", "vowashes",
      "sealedsweep", "grandseal", "flaredance", "emberwaltz", "edgeblade", "edgesweep",
      "bloodblade", "bloodtide", "allinblade", "allintide",
      "finaleblade", "finalesweep", "ledgerblade", "ledgersweep",
      "dawnblade", "dawnsweep", "wallblade", "wallsweep",
      "lastblade", "lastsweep", "purseblade", "pursesweep",
      "cabinetblade", "cabinetsweep", "altitudeblade", "altitudesweep",
      "handfulblade", "handfulsweep", "leanblade", "leansweep",
      "ashfallblade", "ashfallsweep",
      "borrowedblade", "borrowedsweep",
      "apothblade", "apothsweep",
      "shardblade", "shardsweep",
      "kindledblade", "kindledsweep",
      "brimblade", "brimsweep",
      "crescblade", "crescsweep",
      "miasmablade", "miasmasweep",
      "scarblade", "scarsweep",
      "pyreblade", "pyresweep",
      "unravelblade", "unravelsweep",
      "throngblade", "throngsweep",
      "reserveblade", "reservesweep",
      "patienceblade", "patiencesweep",
      "wellblade", "wellsweep",
      "craftblade", "craftsweep",
      "tallyblade", "tallysweep",
      "gleamblade", "gleamsweep",
      "prismblade", "prismsweep",
      "breachblade", "breachsweep",
      "hexblade", "hexsweep",
      "debtblade", "debtsweep",
      "briarblade", "briarsweep",
      "mightblade", "mightsweep",
      "graceblade", "gracesweep",
      "tyrantblade", "tyrantsweep",
      "burdenblade", "burdensweep",
      "plateblade", "platesweep",
      "houseblade", "housesweep",
      "toppleblade", "topplesweep",
      "decreeblade", "decreesweep",
      "ordealblade", "ordealsweep",
      "flawblade", "flawsweep",
      "paceblade", "pacesweep",
      "arsenalblade", "arsenalsweep",
      "spotlightblade", "spotlightsweep",
      "casedsweep", "casedblade",
      "seasonedsweep", "seasonedblade",
      "momentumsweep", "momentumblade",
      "flowsweep", "flowblade",
      "retortsweep", "retortblade",
      "litwicksweep", "litwickblade",
      "glassboundsweep", "glassboundblade",
      "quiversweep", "quiverblade",
      "bannersweep", "bannerblade",
      "reapsweep", "reapblade",
      "chorussweep", "chorusblade",
      "shieldsweep", "shieldblade",
      "mendsweep", "mendblade",
      "furnacesweep", "furnaceblade",
      "crossfiresweep", "crossfireblade",
      "reelsweep", "reelblade",
      "schemesweep", "schemeblade",
      "afflictsweep", "afflictblade",
      "rearsweep", "rearblade",
      "cullsweep", "cullblade",
      "vigilsweep", "vigilblade",
      "harmonysweep", "harmonyblade",
      "tithesweep", "titheblade",
      "quaffsweep", "quaffblade",
      "omensweep", "omenblade",
      "shedfallsweep", "shedfallblade",
      "venomflowsweep", "venomflowblade",
      "burnflowsweep", "burnflowblade",
      "blastsweep", "blastblade",
      "thornflowsweep", "thornflowblade",
      "servantflowsweep", "servantflowblade",
      "riposteflowsweep", "riposteflowblade",
      "oilflowblade", "oilflowward", "oilflowvenom",
      "oilflowstep", "oilflowsweep", "oilflowheart",
      "artflowblade", "artflowward", "artflowvenom",
      "artflowstep", "artflowsweep", "artflowheart",
      "afterglowblade", "afterglowward", "afterglowvenom",
      "afterglowstep", "afterglowsweep", "afterglowheart",
      "stanceflowblade", "stanceflowward", "stanceflowvenom",
      "stanceflowstep", "stanceflowsweep", "stanceflowheart",
      "weakflowvenom", "weakflowstep", "weakflowheart",
      "vulnflowvenom", "vulnflowstep", "vulnflowheart",
      "poisonflowvenom", "poisonflowstep", "poisonflowheart",
      "brandflowbrand", "brandflowstep", "brandflowheart",
      "overflowblade", "overflowward", "overflowvenom",
      "overflowstep", "overflowsweep", "overflowheart",
      "diceblade", "diceward", "dicevenom",
      "dicestep", "dicesweep", "diceheart",
      "jarblade", "jarsweep",
      "dartblade", "dartsweep",
      "releaseblade", "releasesweep",
      "bindblade", "bindsweep",
      "offerblade", "offerward", "offervenom",
      "offerstep", "offersweep", "offerheart",
      "wagerblade", "wagerward", "wagervenom",
      "wagerstep", "wagersweep", "wagerheart",
      "pinblade", "pinward", "pinvenom",
      "pinstep", "pinsweep", "pinheart",
      "kneeblade", "kneeward", "kneevenom",
      "kneestep", "kneesweep", "kneeheart",
      "shufblade", "shufward", "shufvenom",
      "shufstep", "shufsweep", "shufheart",
      "summblade", "summsweep",
      "mirrblade", "mirrsweep",
      "crownblade", "crownward", "crownvenom",
      "crownstep", "crownsweep", "crownheart",
      "roadblade", "roadward", "roadvenom",
      "roadstep", "roadsweep", "roadheart",
      "relblade", "relward", "relvenom",
      "relstep", "relsweep", "relheart",
      "brewvenom", "brewstep", "brewheart",
      "weldblade", "weldward", "weldvenom",
      "weldstep", "weldsweep", "weldheart",
      "inkblade", "inkstep", "inkheart",
      "fuseblade", "fusestep", "fuseheart",
      "enchblade", "enchstep", "enchheart",
      "forkblade", "forkstep", "forkheart",
      "anvilblade", "anvilward", "anvilvenom",
      "anvilstep", "anvilsweep", "anvilheart",
      "purgeblade", "purgeward", "purgevenom",
      "purgestep", "purgesweep", "purgeheart",
      "sellblade", "sellward", "sellvenom",
      "sellstep", "sellsweep", "sellheart",
      "restblade", "restward", "restvenom",
      "reststep", "restsweep", "restheart",
      "haggleblade", "haggleward", "hagglevenom",
      "hagglestep", "hagglesweep", "haggleheart",
      "leaseblade", "leaseward", "leasevenom",
      "leasestep", "leasesweep", "leaseheart",
      "buyblade", "buyward", "buyvenom",
      "buystep", "buysweep", "buyheart",
      "draftblade", "draftward", "draftvenom",
      "draftstep", "draftsweep", "draftheart",
      "skipblade", "skipward", "skipvenom",
      "skipstep", "skipsweep", "skipheart",
      "caseblade", "caseward", "casevenom",
      "casestep", "casesweep", "caseheart",
      "swapblade", "swapward", "swapvenom",
      "swapstep", "swapsweep", "swapheart",
      "refblade", "refward", "refvenom",
      "refstep", "refsweep", "refheart",
      "chestblade", "chestward", "chestvenom",
      "cheststep", "chestsweep", "chestheart",
      "pactblade", "pactward", "pactvenom",
      "pactstep", "pactsweep", "pactheart",
      "edictblade", "edictward", "edictvenom",
      "edictstep", "edictsweep", "edictheart",
      "storyblade", "storyward", "storyvenom",
      "storystep", "storysweep", "storyheart",
      "eventblade", "eventward", "eventvenom",
      "eventstep", "eventsweep", "eventheart",
      "auctionblade", "auctionward", "auctionvenom",
      "auctionstep", "auctionsweep", "auctionheart",
      "creditblade", "creditward", "creditvenom",
      "creditstep", "creditsweep", "creditheart",
      "stockblade", "stockward", "stockvenom",
      "stockstep", "stocksweep", "stockheart",
      "claimblade", "claimward", "claimvenom",
      "claimstep", "claimsweep", "claimheart",
      "markblade", "markward", "markvenom",
      "markstep", "marksweep", "markheart",
      "grudgeblade", "grudgeward", "grudgevenom",
      "grudgestep", "grudgesweep", "grudgeheart",
      "posterblade", "posterward", "postervenom",
      "posterstep", "postersweep", "posterheart",
      "questblade", "questward", "questvenom",
      "queststep", "questsweep", "questheart",
      "blanketblade", "blanketward", "blanketvenom",
      "blanketstep", "blanketsweep", "blanketheart",
      "stairblade", "stairward", "stairvenom",
      "stairstep", "stairsweep", "stairheart",
      "altarblade", "altarward", "altarvenom",
      "altarstep", "altarsweep", "altarheart",
      "echoblade", "echoward", "echovenom",
      "echostep", "echosweep", "echoheart",
      "vowblade", "vowward", "vowvenom2",
      "vowstep", "vowsweep", "vowheart",
      "evoblade", "evoward", "evovenom",
      "evostep", "evosweep", "evoheart",
      "dealblade", "dealward", "dealvenom",
      "dealstep", "dealsweep", "dealheart",
      "bankblade", "bankward", "bankvenom",
      "bankstep", "banksweep", "bankheart",
      "earnblade", "earnward", "earnvenom",
      "earnstep", "earnsweep", "earnheart",
      "spendblade", "spendward", "spendvenom",
      "spendstep", "spendsweep", "spendheart",
      "repayblade", "repayward", "repayvenom",
      "repaystep", "repaysweep", "repayheart",
      "bangblade", "bangward", "bangvenom",
      "bangstep", "bangsweep", "bangheart",
      "gemblade", "gemward", "gemvenom",
      "gemstep", "gemsweep", "gemheart",
      "flaskblade", "flaskward", "flaskvenom",
      "flaskstep", "flasksweep", "flaskheart"],
  },
  widow: {
    label: "Ash Resonance", icon: "🕷️",
    cards: ["skytoxin", "skystep", "skyheart",
      "terrtoxin", "terrstep", "terrheart",
      "affixtoxin", "affixstep", "affixheart",
      "thronetoxin", "thronestep", "throneheart",
      "pairtoxin", "pairstep", "pairheart",
      "settoxin", "setstep", "setheart",
      "schooltoxin", "schoolstep", "schoolheart",
      "vettoxin", "vetstep", "vetheart",
      "renttoxin", "rentstep", "rentheart",
      "oathtoxin", "oathstep", "oathheart",
      "scripttoxin", "scriptstep", "scriptheart",
      "fliptoxin", "flipstep", "flipheart",
      "apextoxin", "apexstep", "apexheart",
      "pathtoxin", "pathstep", "pathheart",
      "runetoxin", "runestep", "runeheart",
      "foilvenom", "foilstep", "foilheart",
      "tempervenom", "temperstep", "temperheart",
      "rarevenom", "rarestep", "rareheart",
      "huntvenom", "huntstep", "huntheart",
      "stormvenom", "stormstep", "stormheart",
      "triumphvenom", "triumphstep", "triumphheart",
      "meritvenom", "meritstep", "meritheart",
      "clerkvenom", "clerkstep", "clerkheart",
      "mimicvenom", "mimicstep", "mimicheart",
      "tearvenom", "tearstep", "tearheart",
      "trickvenom", "trickstep", "trickheart",
      "phasevenom", "phasestep", "phaseheart",
      "threadvenom", "threadstep", "threadheart",
      "chainvenom", "chainstep", "chainheart",
      "tollvenom", "tollstep", "tollheart",
      "ritevenom", "ritestep", "riteheart",
      "gatevenom", "gatestep", "gateheart",
      "deedvenom", "deedstep", "deedheart",
      "vialblade", "vialward", "vialvenom",
      "vialstep", "vialsweep", "vialheart",
      "venom", "weaken", "expose", "drain", "emberoffer", "ashveil",
      "plague", "cinderstorm", "ashward", "soulkindle", "pyreheart", "serpentcall",
      "shedblade", "chrysalis", "cocoon", "vowvenom", "sealedvenom", "edgevenom",
      "bloodvenom", "bloodstep", "allinvenom", "allinstep",
      "finale" + "venom", "finalestep", "ledgervenom", "ledgerstep",
      "dawnvenom", "dawnstep", "wallvenom", "wallstep",
      "lastvenom", "laststep", "pursevenom", "pursestep",
      "cabinetvenom", "cabinetstep", "altitudevenom", "altitudestep",
      "handfulvenom", "handfulstep", "leanvenom", "leanstep",
      "ashfallvenom", "ashfallstep",
      "borrowedvenom", "borrowedstep",
      "apothvenom", "apothstep",
      "shardvenom", "shardstep",
      "kindledvenom", "kindledstep",
      "brimvenom", "brimstep",
      "crescvenom", "crescstep",
      "miasmavenom", "miasmastep",
      "scarvenom", "scarstep",
      "pyrevenom", "pyrestep",
      "unravelvenom", "unravelstep",
      "throngvenom", "throngstep",
      "reservevenom", "reservestep",
      "patiencevenom", "patiencestep",
      "wellvenom", "wellstep",
      "craftvenom", "craftstep",
      "tallyvenom", "tallystep",
      "gleamvenom", "gleamstep",
      "prismvenom", "prismstep",
      "breachvenom", "breachstep",
      "hexvenom", "hexstep",
      "debtvenom", "debtstep",
      "briarvenom", "briarstep",
      "mightvenom", "mightstep",
      "gracevenom", "gracestep",
      "tyrantvenom", "tyrantstep",
      "burdenvenom", "burdenstep",
      "platevenom", "platestep",
      "housevenom", "housestep",
      "topplevenom", "topplestep",
      "decreevenom", "decreestep",
      "ordealvenom", "ordealstep",
      "flawvenom", "flawstep",
      "pacevenom", "pacestep",
      "arsenalvenom", "arsenalstep",
      "spotlightvenom", "spotlightstep",
      "casedstep", "casedvenom",
      "seasonedstep", "seasonedvenom",
      "momentumstep", "momentumvenom",
      "flowstep", "flowvenom",
      "retortstep", "retortvenom",
      "litwickstep", "litwickvenom",
      "glassboundstep", "glassboundvenom",
      "quiverstep", "quivervenom",
      "bannerstep", "bannervenom",
      "reapstep", "reapvenom",
      "chorusstep", "chorusvenom",
      "shieldstep", "shieldvenom",
      "mendstep", "mendvenom",
      "furnacestep", "furnacevenom",
      "crossfirestep", "crossfirevenom",
      "reelstep", "reelvenom",
      "schemestep", "schemevenom",
      "afflictstep", "afflictvenom",
      "rearstep", "rearvenom",
      "cullstep", "cullvenom",
      "vigilstep", "vigilvenom",
      "harmonystep", "harmonyvenom",
      "titheblade", "titheward", "tithevenom",
      "tithestep", "tithesweep", "titheheart",
      "quaffblade", "quaffward", "quaffvenom",
      "quaffstep", "quaffsweep", "quaffheart",
      "omenvenom", "omenstep", "omenheart",
      "shedfallblade", "shedfallward", "shedfallvenom",
      "shedfallstep", "shedfallsweep", "shedfallheart",
      "venomflowblade", "venomflowward", "venomflowvenom",
      "venomflowstep", "venomflowsweep", "venomflowheart",
      "burnflowblade", "burnflowward", "burnflowbrand",
      "burnflowstep", "burnflowsweep", "burnflowheart",
      "blastblade", "blastward", "blastvenom",
      "blaststep", "blastsweep", "blastheart",
      "thornflowvenom", "thornflowstep", "thornflowheart",
      "servantflowvenom", "servantflowstep", "servantflowheart",
      "riposteflowvenom", "riposteflowstep", "riposteflowheart",
      "oilflowvenom", "oilflowstep", "oilflowheart",
      "artflowvenom", "artflowstep", "artflowheart",
      "afterglowvenom", "afterglowstep", "afterglowheart",
      "stanceflowvenom", "stanceflowstep", "stanceflowheart",
      "weakflowvenom", "weakflowstep", "weakflowheart",
      "vulnflowvenom", "vulnflowstep", "vulnflowheart",
      "poisonflowblade", "poisonflowward", "poisonflowvenom",
      "poisonflowstep", "poisonflowsweep", "poisonflowheart",
      "brandflowblade", "brandflowward", "brandflowbrand",
      "brandflowstep", "brandflowsweep", "brandflowheart",
      "overflowvenom", "overflowstep", "overflowheart",
      "dicevenom", "dicestep", "diceheart",
      "jarvenom", "jarstep", "jarheart",
      "dartvenom", "dartstep", "dartheart",
      "releasevenom", "releasestep", "releaseheart",
      "bindvenom", "bindstep", "bindheart",
      "offervenom", "offerstep", "offerheart",
      "wagervenom", "wagerstep", "wagerheart",
      "pinvenom", "pinstep", "pinheart",
      "kneevenom", "kneestep", "kneeheart",
      "shufvenom", "shufstep", "shufheart",
      "summvenom", "summstep", "summheart",
      "mirrvenom", "mirrstep", "mirrheart",
      "crownvenom", "crownstep", "crownheart",
      "roadvenom", "roadstep", "roadheart",
      "relvenom", "relstep", "relheart",
      "brewblade", "brewward", "brewvenom",
      "brewstep", "brewsweep", "brewheart",
      "weldvenom", "weldstep", "weldheart",
      "inkvenom", "inkstep", "inkheart",
      "fusevenom", "fusestep", "fuseheart",
      "enchvenom", "enchstep", "enchheart",
      "forkvenom", "forkstep", "forkheart",
      "anvilvenom", "anvilstep", "anvilheart",
      "purgevenom", "purgestep", "purgeheart",
      "sellvenom", "sellstep", "sellheart",
      "restvenom", "reststep", "restheart",
      "hagglevenom", "hagglestep", "haggleheart",
      "leasevenom", "leasestep", "leaseheart",
      "buyvenom", "buystep", "buyheart",
      "draftvenom", "draftstep", "draftheart",
      "skipvenom", "skipstep", "skipheart",
      "casevenom", "casestep", "caseheart",
      "swapvenom", "swapstep", "swapheart",
      "refvenom", "refstep", "refheart",
      "chestvenom", "cheststep", "chestheart",
      "pactvenom", "pactstep", "pactheart",
      "edictvenom", "edictstep", "edictheart",
      "storyvenom", "storystep", "storyheart",
      "eventvenom", "eventstep", "eventheart",
      "auctionvenom", "auctionstep", "auctionheart",
      "creditvenom", "creditstep", "creditheart",
      "stockvenom", "stockstep", "stockheart",
      "claimvenom", "claimstep", "claimheart",
      "markvenom", "markstep", "markheart",
      "grudgevenom", "grudgestep", "grudgeheart",
      "postervenom", "posterstep", "posterheart",
      "questvenom", "queststep", "questheart",
      "blanketvenom", "blanketstep", "blanketheart",
      "stairvenom", "stairstep", "stairheart",
      "altarblade", "altarward", "altarvenom",
      "altarstep", "altarsweep", "altarheart",
      "echovenom", "echostep", "echoheart",
      "vowvenom2", "vowstep", "vowheart",
      "evovenom", "evostep", "evoheart",
      "dealvenom", "dealstep", "dealheart",
      "bankvenom", "bankstep", "bankheart",
      "earnvenom", "earnstep", "earnheart",
      "spendvenom", "spendstep", "spendheart",
      "repayvenom", "repaystep", "repayheart",
      "bangvenom", "bangstep", "bangheart",
      "gemvenom", "gemstep", "gemheart",
      "flaskvenom", "flaskstep", "flaskheart"],
  },
  monk: {
    label: "Crane Resonance", icon: "🕊️",
    cards: ["skytoxin", "skystep", "skyheart",
      "terrtoxin", "terrstep", "terrheart",
      "affixtoxin", "affixstep", "affixheart",
      "thronetoxin", "thronestep", "throneheart",
      "pairtoxin", "pairstep", "pairheart",
      "settoxin", "setstep", "setheart",
      "schooltoxin", "schoolstep", "schoolheart",
      "vettoxin", "vetstep", "vetheart",
      "renttoxin", "rentstep", "rentheart",
      "oathtoxin", "oathstep", "oathheart",
      "scripttoxin", "scriptstep", "scriptheart",
      "fliptoxin", "flipstep", "flipheart",
      "apextoxin", "apexstep", "apexheart",
      "pathtoxin", "pathstep", "pathheart",
      "runetoxin", "runestep", "runeheart",
      "foilvenom", "foilstep", "foilheart",
      "tempervenom", "temperstep", "temperheart",
      "rarevenom", "rarestep", "rareheart",
      "huntvenom", "huntstep", "huntheart",
      "stormvenom", "stormstep", "stormheart",
      "triumphvenom", "triumphstep", "triumphheart",
      "meritvenom", "meritstep", "meritheart",
      "clerkvenom", "clerkstep", "clerkheart",
      "mimicvenom", "mimicstep", "mimicheart",
      "tearvenom", "tearstep", "tearheart",
      "trickvenom", "trickstep", "trickheart",
      "phasevenom", "phasestep", "phaseheart",
      "threadvenom", "threadstep", "threadheart",
      "chainvenom", "chainstep", "chainheart",
      "tollvenom", "tollstep", "tollheart",
      "ritevenom", "ritestep", "riteheart",
      "gatevenom", "gatestep", "gateheart",
      "deedvenom", "deedstep", "deedheart",
      "vialvenom", "vialstep", "vialheart",
      "insight", "brace", "foresight", "moonmirror", "heldblade",
      "starreading", "fortify", "skin", "patientghost", "fateweaver", "cranecall",
      "dartfan", "cranestorm", "glassdouble", "secondimage", "hallmirrors",
      "dawnward", "twincharge", "clocktower", "molt", "shedstorm", "goldenmolt", "sunmoon", "vowechoes",
      "sealedblade", "sealedward", "sealedheart", "wickstep", "veilstep", "danceheart",
      "edgeward", "edgestep", "edgeheart", "handfulstep", "handfulheart", "leanstep", "leanheart",
      "ashfallstep", "ashfallheart",
      "borrowedstep", "borrowedheart",
      "apothstep", "apothheart",
      "shardstep", "shardheart",
      "kindledstep", "kindledheart",
      "brimstep", "brimheart",
      "crescstep", "crescheart",
      "miasmastep", "miasmaheart",
      "scarstep", "scarheart",
      "pyrestep", "pyrelung",
      "unravelstep", "unravelheart",
      "throngstep", "throngheart",
      "reservestep", "reserveheart",
      "patiencestep", "patienceheart",
      "wellstep", "wellheart",
      "craftstep", "craftheart",
      "tallystep", "tallyheart",
      "gleamstep", "gleamheart",
      "prismstep", "prismheart",
      "breachstep", "breachheart",
      "hexstep", "hexheart",
      "debtstep", "debtheart",
      "briarstep", "briarheart",
      "mightstep", "mightheart",
      "gracestep", "graceheart",
      "tyrantstep", "tyrantheart",
      "burdenstep", "burdenheart",
      "platestep", "plateheart",
      "housestep", "househeart",
      "topplestep", "toppleheart",
      "decreestep", "decreeheart",
      "ordealstep", "ordealheart",
      "flawstep", "flawheart",
      "pacestep", "paceheart",
      "arsenalstep", "arsenalheart",
      "spotlightstep", "spotlightheart",
      "casedheart", "casedstep",
      "seasonedheart", "seasonedstep",
      "momentumheart", "momentumstep",
      "flowheart", "flowstep",
      "retortheart", "retortstep",
      "litwickheart", "litwickstep",
      "glassboundheart", "glassboundstep",
      "quiverheart", "quiverstep",
      "bannerheart", "bannerstep",
      "reapheart", "reapstep",
      "chorusheart", "chorusstep",
      "shieldheart", "shieldstep",
      "mendheart", "mendstep",
      "furnaceheart", "furnacestep",
      "crossfireheart", "crossfirestep",
      "reelheart", "reelstep",
      "schemeheart", "schemestep",
      "afflictheart", "afflictstep",
      "rearheart", "rearstep",
      "cullheart", "cullstep",
      "vigilblade", "vigilward", "vigilvenom",
      "vigilstep", "vigilsweep", "vigilheart",
      "harmonyheart", "harmonystep",
      "titheheart", "tithestep",
      "quaffheart", "quaffstep",
      "omenblade", "omenward", "omenvenom",
      "omenstep", "omensweep", "omenheart",
      "shedfallstep", "shedfallheart",
      "venomflowstep", "venomflowheart",
      "burnflowstep", "burnflowheart",
      "blaststep", "blastheart",
      "thornflowstep", "thornflowheart",
      "servantflowstep", "servantflowheart",
      "riposteflowstep", "riposteflowheart",
      "oilflowstep", "oilflowheart",
      "artflowstep", "artflowheart",
      "afterglowstep", "afterglowheart",
      "stanceflowstep", "stanceflowheart",
      "weakflowstep", "weakflowheart",
      "vulnflowstep", "vulnflowheart",
      "poisonflowstep", "poisonflowheart",
      "brandflowstep", "brandflowheart",
      "overflowstep", "overflowheart",
      "dicestep", "diceheart",
      "jarstep", "jarheart",
      "dartstep", "dartheart",
      "releasestep", "releaseheart",
      "bindstep", "bindheart",
      "offerstep", "offerheart",
      "wagerstep", "wagerheart",
      "pinstep", "pinheart",
      "kneestep", "kneeheart",
      "shufstep", "shufheart",
      "summstep", "summheart",
      "mirrblade", "mirrward", "mirrvenom",
      "mirrstep", "mirrsweep", "mirrheart",
      "crownstep", "crownheart",
      "roadstep", "roadheart",
      "relstep", "relheart",
      "brewstep", "brewheart",
      "weldstep", "weldheart",
      "inkblade", "inkward", "inkvenom",
      "inkstep", "inksweep", "inkheart",
      "fuseblade", "fusestep", "fuseheart",
      "enchblade", "enchward", "enchstep", "enchheart",
      "forkblade", "forkward", "forkstep", "forkheart",
      "anvilblade", "anvilward", "anvilstep", "anvilheart",
      "purgeblade", "purgeward", "purgestep", "purgeheart",
      "sellblade", "sellward", "sellstep", "sellheart",
      "restblade", "restward", "reststep", "restheart",
      "haggleblade", "haggleward", "hagglestep", "haggleheart",
      "leaseblade", "leaseward", "leasestep", "leaseheart",
      "buyblade", "buyward", "buystep", "buyheart",
      "draftblade", "draftward", "draftstep", "draftheart",
      "skipblade", "skipward", "skipstep", "skipheart",
      "caseblade", "caseward", "casestep", "caseheart",
      "swapblade", "swapward", "swapstep", "swapheart",
      "refblade", "refward", "refstep", "refheart",
      "chestblade", "chestward", "cheststep", "chestheart",
      "pactblade", "pactward", "pactstep", "pactheart",
      "edictblade", "edictward", "edictstep", "edictheart",
      "storyblade", "storyward", "storyvenom",
      "storystep", "storysweep", "storyheart",
      "eventblade", "eventward", "eventvenom",
      "eventstep", "eventsweep", "eventheart",
      "auctionblade", "auctionward", "auctionvenom",
      "auctionstep", "auctionsweep", "auctionheart",
      "creditblade", "creditward", "creditvenom",
      "creditstep", "creditsweep", "creditheart",
      "stockblade", "stockward", "stockvenom",
      "stockstep", "stocksweep", "stockheart",
      "claimblade", "claimward", "claimvenom",
      "claimstep", "claimsweep", "claimheart",
      "markblade", "markward", "markvenom",
      "markstep", "marksweep", "markheart",
      "grudgeblade", "grudgestep", "grudgeheart",
      "posterblade", "posterstep", "posterheart",
      "questblade", "queststep", "questheart",
      "blanketblade", "blanketstep", "blanketheart",
      "stairblade", "stairstep", "stairheart",
      "altarvenom", "altarstep", "altarheart",
      "echoblade", "echoward", "echovenom",
      "echostep", "echosweep", "echoheart",
      "vowblade", "vowward", "vowvenom2",
      "vowstep", "vowsweep", "vowheart",
      "evoblade", "evoward", "evovenom",
      "evostep", "evosweep", "evoheart",
      "dealblade", "dealward", "dealvenom",
      "dealstep", "dealsweep", "dealheart",
      "bankblade", "bankward", "bankvenom",
      "bankstep", "banksweep", "bankheart",
      "earnblade", "earnward", "earnvenom",
      "earnstep", "earnsweep", "earnheart",
      "spendblade", "spendward", "spendvenom",
      "spendstep", "spendsweep", "spendheart",
      "repayblade", "repayward", "repayvenom",
      "repaystep", "repaysweep", "repayheart",
      "bangblade", "bangward", "bangvenom",
      "bangstep", "bangsweep", "bangheart",
      "gemblade", "gemward", "gemvenom",
      "gemstep", "gemsweep", "gemheart",
      "flaskblade", "flaskward", "flaskvenom",
      "flaskstep", "flasksweep", "flaskheart"],
  },
  gravedigger: {
    label: "Grave Resonance", icon: "🪦",
    cards: ["vitalblade", "vitalward", "vitaltoxin",
      "vitalstep", "vitalsweep", "vitalheart",
      "energyblade", "energyward", "energytoxin",
      "energystep", "energysweep", "energyheart",
      "spanblade", "spanward", "spantoxin",
      "spanstep", "spansweep", "spanheart",
      "slotblade", "slotward", "slottoxin",
      "slotstep", "slotsweep", "slotheart",
      "rowblade", "rowward", "rowtoxin",
      "rowstep", "rowsweep", "rowheart",
      "glowblade", "glowward", "glowtoxin",
      "glowstep", "glowsweep", "glowheart",
      "intentblade", "intentward", "intenttoxin",
      "intentstep", "intentsweep", "intentheart",
      "moonblade", "moonward", "moontoxin",
      "moonstep", "moonsweep", "moonheart",
      "keyblade", "keyward", "keytoxin",
      "keystep", "keysweep", "keyheart",
      "aimblade", "aimward", "aimtoxin",
      "aimstep", "aimsweep", "aimheart",
      "tierblade", "tierward", "tiertoxin",
      "tierstep", "tiersweep", "tierheart",
      "typeblade", "typeward", "typetoxin",
      "typestep", "typesweep", "typeheart",
      "costblade", "costward", "costtoxin",
      "coststep", "costsweep", "costheart",
      "arcblade", "arcward", "arctoxin",
      "arcstep", "arcsweep", "archeart",
      "sealkindblade", "sealkindward", "sealkindtoxin",
      "sealkindstep", "sealkindsweep", "sealkindheart",
      "loreblade", "loreward", "loretoxin",
      "lorestep", "loresweep", "loreheart",
      "beastblade", "beastward", "beasttoxin",
      "beaststep", "beastsweep", "beastheart",
      "sigilblade", "sigilward", "sigiltoxin",
      "sigilstep", "sigilsweep", "sigilheart",
      "specblade", "specward", "spectoxin",
      "specstep", "specsweep", "specheart",
      "kindblade", "kindward", "kindtoxin",
      "kindstep", "kindsweep", "kindheart",
      "techblade", "techward", "techtoxin",
      "techstep", "techsweep", "techheart",
      "tasteblade", "tasteward", "tastetoxin",
      "tastestep", "tastesweep", "tasteheart",
      "ghostblade", "ghostward", "ghosttoxin",
      "ghoststep", "ghostsweep", "ghostheart",
      "doorblade", "doorward", "doortoxin",
      "doorstep", "doorsweep", "doorheart",
      "skyblade", "skyward", "skytoxin",
      "skystep", "skysweep", "skyheart",
      "terrblade", "terrward", "terrtoxin",
      "terrstep", "terrsweep", "terrheart",
      "affixblade", "affixward", "affixtoxin",
      "affixstep", "affixsweep", "affixheart",
      "throneblade", "throneward", "thronetoxin",
      "thronestep", "thronesweep", "throneheart",
      "pairblade", "pairward", "pairtoxin",
      "pairstep", "pairsweep", "pairheart",
      "setblade", "setward", "settoxin",
      "setstep", "setsweep", "setheart",
      "schoolblade", "schoolward", "schooltoxin",
      "schoolstep", "schoolsweep", "schoolheart",
      "vetblade", "vetward", "vettoxin",
      "vetstep", "vetsweep", "vetheart",
      "rentblade", "rentward", "renttoxin",
      "rentstep", "rentsweep", "rentheart",
      "oathblade", "oathward", "oathtoxin",
      "oathstep", "oathsweep", "oathheart",
      "scriptblade", "scriptward", "scripttoxin",
      "scriptstep", "scriptsweep", "scriptheart",
      "flipblade", "flipward", "fliptoxin",
      "flipstep", "flipsweep", "flipheart",
      "apexblade", "apexward", "apextoxin",
      "apexstep", "apexsweep", "apexheart",
      "pathblade", "pathward", "pathtoxin",
      "pathstep", "pathsweep", "pathheart",
      "runeblade", "runeward", "runetoxin",
      "runestep", "runesweep", "runeheart",
      "foilblade", "foilward", "foilvenom",
      "foilstep", "foilsweep", "foilheart",
      "temperblade", "temperward", "tempervenom",
      "temperstep", "tempersweep", "temperheart",
      "rareblade", "rareward", "rarevenom",
      "rarestep", "raresweep", "rareheart",
      "huntblade", "huntward", "huntvenom",
      "huntstep", "huntsweep", "huntheart",
      "stormblade", "stormward", "stormvenom",
      "stormstep", "stormsweep", "stormheart",
      "triumphblade", "triumphward", "triumphvenom",
      "triumphstep", "triumphsweep", "triumphheart",
      "meritblade", "meritward", "meritvenom",
      "meritstep", "meritsweep", "meritheart",
      "clerkblade", "clerkward", "clerkvenom",
      "clerkstep", "clerksweep", "clerkheart",
      "mimicblade", "mimicward", "mimicvenom",
      "mimicstep", "mimicsweep", "mimicheart",
      "tearblade", "tearward", "tearvenom",
      "tearstep", "tearsweep", "tearheart",
      "trickblade", "trickward", "trickvenom",
      "trickstep", "tricksweep", "trickheart",
      "phaseblade", "phaseward", "phasevenom",
      "phasestep", "phasesweep", "phaseheart",
      "threadblade", "threadward", "threadvenom",
      "threadstep", "threadsweep", "threadheart",
      "chainblade", "chainward", "chainvenom",
      "chainstep", "chainsweep", "chainheart",
      "tollblade", "tollward", "tollvenom",
      "tollstep", "tollsweep", "tollheart",
      "riteblade", "riteward", "ritevenom",
      "ritestep", "ritesweep", "riteheart",
      "gateblade", "gateward", "gatevenom",
      "gatestep", "gatesweep", "gateheart",
      "deedblade", "deedward", "deedvenom",
      "deedstep", "deedsweep", "deedheart",
      "vialvenom", "vialstep", "vialheart",
      "brace", "heavy", "insight", "fortify", "skin", "rally",
      "trance", "aegis", "mirror", "lioncall", "ashward", "dawnward",
      "bloodward", "bloodheart", "bloodblade", "allinward", "allinheart",
      "finaleward", "finaleheart", "ledgerward", "ledgerheart",
      "firstward", "dawnheart", "wallward", "wallheart", "wallblade",
      "lastward", "lastheart", "purseward", "purseheart",
      "cabinetward", "cabinetheart", "altitudeward", "altitudeheart",
      "handfulward", "handfulheart", "leanward", "leanheart",
      "ashfallward", "ashfallheart",
      "borrowedward", "borrowedheart",
      "apothward", "apothheart",
      "shardward", "shardheart",
      "kindledward", "kindledheart",
      "brimward", "brimheart",
      "crescward", "crescheart",
      "miasmaward", "miasmaheart",
      "scarward", "scarheart",
      "pyreward", "pyrelung",
      "unravelward", "unravelheart",
      "throngward", "throngheart",
      "reserveward", "reserveheart",
      "patienceward", "patienceheart",
      "wellward", "wellheart",
      "craftward", "craftheart",
      "tallyward", "tallyheart",
      "gleamward", "gleamheart",
      "prismward", "prismheart",
      "breachward", "breachheart",
      "hexward", "hexheart",
      "debtward", "debtheart",
      "briarward", "briarheart",
      "mightward", "mightheart",
      "graceward", "graceheart",
      "tyrantward", "tyrantheart",
      "burdenward", "burdenheart",
      "plateward", "plateheart",
      "houseward", "househeart",
      "toppleward", "toppleheart",
      "decreeward", "decreeheart",
      "ordealward", "ordealheart",
      "flawward", "flawheart",
      "paceward", "paceheart",
      "arsenalward", "arsenalheart",
      "spotlightward", "spotlightheart",
      "casedheart", "casedward",
      "seasonedheart", "seasonedward",
      "momentumheart", "momentumward",
      "flowheart", "flowward",
      "retortheart", "retortward",
      "litwickheart", "litwickward",
      "glassboundheart", "glassboundward",
      "quiverheart", "quiverward",
      "bannerheart", "bannerward",
      "reapheart", "reapward",
      "chorusheart", "chorusward",
      "shieldheart", "shieldward",
      "mendheart", "mendward",
      "furnaceheart", "furnaceward",
      "crossfireheart", "crossfireward",
      "reelheart", "reelward",
      "schemeheart", "schemeward",
      "afflictheart", "afflictward",
      "rearheart", "rearward",
      "cullheart", "cullward",
      "vigilheart", "vigilward",
      "harmonyheart", "harmonyward",
      "titheheart", "titheward",
      "quaffheart", "quaffward",
      "omenheart", "omenward",
      "shedfallheart", "shedfallward",
      "venomflowheart", "venomflowward",
      "burnflowheart", "burnflowward",
      "blastheart", "blastward",
      "thornflowblade", "thornflowward", "thornflowvenom",
      "thornflowstep", "thornflowsweep", "thornflowheart",
      "servantflowward", "servantflowheart",
      "riposteflowblade", "riposteflowward", "riposteflowvenom",
      "riposteflowstep", "riposteflowsweep", "riposteflowheart",
      "oilflowward", "oilflowheart",
      "artflowward", "artflowheart",
      "afterglowward", "afterglowheart",
      "stanceflowward", "stanceflowheart",
      "weakflowward", "weakflowheart",
      "vulnflowward", "vulnflowheart",
      "poisonflowward", "poisonflowheart",
      "brandflowward", "brandflowheart",
      "overflowward", "overflowheart",
      "diceward", "diceheart",
      "jarward", "jarheart",
      "dartward", "dartheart",
      "releaseward", "releaseheart",
      "bindward", "bindheart",
      "offerward", "offerheart",
      "wagerward", "wagerheart",
      "pinward", "pinheart",
      "kneeward", "kneeheart",
      "shufward", "shufheart",
      "summward", "summheart",
      "mirrward", "mirrheart",
      "crownward", "crownheart",
      "roadward", "roadheart",
      "relward", "relheart",
      "brewward", "brewheart",
      "weldward", "weldheart",
      "inkward", "inkheart",
      "fuseward", "fuseheart",
      "enchward", "enchheart",
      "forkblade", "forkward", "forkvenom",
      "forkstep", "forksweep", "forkheart",
      "anvilblade", "anvilward", "anvilstep", "anvilheart",
      "purgeblade", "purgeward", "purgestep", "purgeheart",
      "sellblade", "sellward", "sellstep", "sellheart",
      "restblade", "restward", "reststep", "restheart",
      "haggleblade", "haggleward", "hagglestep", "haggleheart",
      "leaseblade", "leaseward", "leasestep", "leaseheart",
      "buyblade", "buyward", "buystep", "buyheart",
      "draftblade", "draftward", "draftstep", "draftheart",
      "skipblade", "skipward", "skipstep", "skipheart",
      "caseblade", "caseward", "casestep", "caseheart",
      "swapblade", "swapward", "swapstep", "swapheart",
      "refblade", "refward", "refstep", "refheart",
      "chestblade", "chestward", "cheststep", "chestheart",
      "pactblade", "pactward", "pactstep", "pactheart",
      "edictblade", "edictward", "edictstep", "edictheart",
      "storyward", "storyheart",
      "eventward", "eventheart",
      "auctionward", "auctionheart",
      "creditward", "creditheart",
      "stockward", "stockheart",
      "claimward", "claimheart",
      "markward", "markheart",
      "grudgeblade", "grudgeward", "grudgevenom",
      "grudgestep", "grudgesweep", "grudgeheart",
      "posterblade", "posterward", "postervenom",
      "posterstep", "postersweep", "posterheart",
      "questblade", "questward", "questvenom",
      "queststep", "questsweep", "questheart",
      "blanketblade", "blanketward", "blanketvenom",
      "blanketstep", "blanketsweep", "blanketheart",
      "stairblade", "stairward", "stairvenom",
      "stairstep", "stairsweep", "stairheart",
      "altarblade", "altarward", "altarvenom",
      "altarstep", "altarsweep", "altarheart",
      "echoblade", "echoward", "echovenom",
      "echostep", "echosweep", "echoheart",
      "vowblade", "vowward", "vowvenom2",
      "vowstep", "vowsweep", "vowheart",
      "evoblade", "evoward", "evovenom",
      "evostep", "evosweep", "evoheart",
      "dealblade", "dealward", "dealvenom",
      "dealstep", "dealsweep", "dealheart",
      "bankblade", "bankward", "bankvenom",
      "bankstep", "banksweep", "bankheart",
      "earnblade", "earnward", "earnvenom",
      "earnstep", "earnsweep", "earnheart",
      "spendblade", "spendward", "spendvenom",
      "spendstep", "spendsweep", "spendheart",
      "repayblade", "repayward", "repayvenom",
      "repaystep", "repaysweep", "repayheart",
      "bangblade", "bangward", "bangvenom",
      "bangstep", "bangsweep", "bangheart",
      "gemblade", "gemward", "gemvenom",
      "gemstep", "gemsweep", "gemheart",
      "flaskblade", "flaskward", "flaskvenom",
      "flaskstep", "flasksweep", "flaskheart"],
  },
  qinist: {
    label: "String Resonance", icon: "🎵",
    cards: ["skytoxin", "skystep", "skyheart",
      "terrtoxin", "terrstep", "terrheart",
      "affixtoxin", "affixstep", "affixheart",
      "thronetoxin", "thronestep", "throneheart",
      "pairtoxin", "pairstep", "pairheart",
      "settoxin", "setstep", "setheart",
      "schooltoxin", "schoolstep", "schoolheart",
      "vettoxin", "vetstep", "vetheart",
      "renttoxin", "rentstep", "rentheart",
      "oathtoxin", "oathstep", "oathheart",
      "scripttoxin", "scriptstep", "scriptheart",
      "fliptoxin", "flipstep", "flipheart",
      "apextoxin", "apexstep", "apexheart",
      "pathtoxin", "pathstep", "pathheart",
      "runetoxin", "runestep", "runeheart",
      "foilvenom", "foilstep", "foilheart",
      "tempervenom", "temperstep", "temperheart",
      "rarevenom", "rarestep", "rareheart",
      "huntvenom", "huntstep", "huntheart",
      "stormvenom", "stormstep", "stormheart",
      "triumphvenom", "triumphstep", "triumphheart",
      "meritvenom", "meritstep", "meritheart",
      "clerkvenom", "clerkstep", "clerkheart",
      "mimicvenom", "mimicstep", "mimicheart",
      "tearvenom", "tearstep", "tearheart",
      "trickvenom", "trickstep", "trickheart",
      "phasevenom", "phasestep", "phaseheart",
      "threadvenom", "threadstep", "threadheart",
      "chainvenom", "chainstep", "chainheart",
      "tollvenom", "tollstep", "tollheart",
      "ritevenom", "ritestep", "riteheart",
      "gatevenom", "gatestep", "gateheart",
      "deedvenom", "deedstep", "deedheart",
      "vialvenom", "vialstep", "vialheart",
      "weaken", "expose", "twin", "flurry", "insight", "drain",
      "execute", "rally", "trance", "sweep", "mirror", "slowbell", "clocktower", "dayblade", "moonstep", "veilstep",
      "unravelvenom", "unravelstep", "unravelheart",
      "burdenvenom", "burdenstep", "burdenheart",
      "platevenom", "platestep", "plateheart",
      "housevenom", "housestep", "househeart",
      "topplevenom", "topplestep", "toppleheart",
      "decreevenom", "decreestep", "decreeheart",
      "ordealvenom", "ordealstep", "ordealheart",
      "flawvenom", "flawstep", "flawheart",
      "pacevenom", "pacestep", "paceheart",
      "arsenalvenom", "arsenalstep", "arsenalheart",
      "spotlightvenom", "spotlightstep", "spotlightheart",
      "casedvenom", "casedstep", "casedheart",
      "seasonedvenom", "seasonedstep", "seasonedheart",
      "momentumvenom", "momentumstep", "momentumheart",
      "flowvenom", "flowstep", "flowheart",
      "retortvenom", "retortstep", "retortheart",
      "litwickvenom", "litwickstep", "litwickheart",
      "glassboundvenom", "glassboundstep", "glassboundheart",
      "quivervenom", "quiverstep", "quiverheart",
      "bannervenom", "bannerstep", "bannerheart",
      "reapvenom", "reapstep", "reapheart",
      "chorusvenom", "chorusstep", "chorusheart",
      "shieldvenom", "shieldstep", "shieldheart",
      "mendvenom", "mendstep", "mendheart",
      "furnacevenom", "furnacestep", "furnaceheart",
      "crossfirevenom", "crossfirestep", "crossfireheart",
      "reelvenom", "reelstep", "reelheart",
      "schemevenom", "schemestep", "schemeheart",
      "afflictvenom", "afflictstep", "afflictheart",
      "rearvenom", "rearstep", "rearheart",
      "cullvenom", "cullstep", "cullheart",
      "vigilvenom", "vigilstep", "vigilheart",
      "harmonyblade", "harmonyward", "harmonyvenom",
      "harmonystep", "harmonysweep", "harmonyheart",
      "tithevenom", "tithestep", "titheheart",
      "quaffvenom", "quaffstep", "quaffheart",
      "omenvenom", "omenstep", "omenheart",
      "shedfallvenom", "shedfallstep", "shedfallheart",
      "venomflowvenom", "venomflowstep", "venomflowheart",
      "burnflowbrand", "burnflowstep", "burnflowheart",
      "blastvenom", "blaststep", "blastheart",
      "thornflowvenom", "thornflowstep", "thornflowheart",
      "servantflowvenom", "servantflowstep", "servantflowheart",
      "riposteflowvenom", "riposteflowstep", "riposteflowheart",
      "oilflowvenom", "oilflowstep", "oilflowheart",
      "artflowvenom", "artflowstep", "artflowheart",
      "afterglowvenom", "afterglowstep", "afterglowheart",
      "stanceflowvenom", "stanceflowstep", "stanceflowheart",
      "weakflowblade", "weakflowward", "weakflowvenom",
      "weakflowstep", "weakflowsweep", "weakflowheart",
      "vulnflowblade", "vulnflowward", "vulnflowvenom",
      "vulnflowstep", "vulnflowsweep", "vulnflowheart",
      "poisonflowvenom", "poisonflowstep", "poisonflowheart",
      "brandflowbrand", "brandflowstep", "brandflowheart",
      "overflowvenom", "overflowstep", "overflowheart",
      "dicevenom", "dicestep", "diceheart",
      "jarvenom", "jarstep", "jarheart",
      "dartvenom", "dartstep", "dartheart",
      "releasevenom", "releasestep", "releaseheart",
      "bindvenom", "bindstep", "bindheart",
      "offervenom", "offerstep", "offerheart",
      "wagervenom", "wagerstep", "wagerheart",
      "pinvenom", "pinstep", "pinheart",
      "kneevenom", "kneestep", "kneeheart",
      "shufvenom", "shufstep", "shufheart",
      "summvenom", "summstep", "summheart",
      "mirrvenom", "mirrstep", "mirrheart",
      "crownvenom", "crownstep", "crownheart",
      "roadvenom", "roadstep", "roadheart",
      "relvenom", "relstep", "relheart",
      "brewvenom", "brewstep", "brewheart",
      "weldvenom", "weldstep", "weldheart",
      "inkvenom", "inkstep", "inkheart",
      "fusevenom", "fusestep", "fuseheart",
      "enchblade", "enchward", "enchvenom",
      "enchstep", "enchsweep", "enchheart",
      "forkstep", "forkheart",
      "anvilstep", "anvilheart",
      "purgestep", "purgeheart",
      "sellstep", "sellheart",
      "reststep", "restheart",
      "hagglestep", "haggleheart",
      "leasestep", "leaseheart",
      "buyblade", "buystep", "buyheart",
      "draftblade", "draftstep", "draftheart",
      "skipblade", "skipstep", "skipheart",
      "caseblade", "casestep", "caseheart",
      "swapblade", "swapstep", "swapheart",
      "refblade", "refstep", "refheart",
      "chestblade", "cheststep", "chestheart",
      "pactblade", "pactstep", "pactheart",
      "edictblade", "edictstep", "edictheart",
      "storyblade", "storystep", "storyheart",
      "eventblade", "eventstep", "eventheart",
      "auctionblade", "auctionstep", "auctionheart",
      "creditblade", "creditstep", "creditheart",
      "stockblade", "stockstep", "stockheart",
      "claimblade", "claimstep", "claimheart",
      "markblade", "markstep", "markheart",
      "grudgeblade", "grudgestep", "grudgeheart",
      "posterblade", "posterstep", "posterheart",
      "questblade", "queststep", "questheart",
      "blanketblade", "blanketstep", "blanketheart",
      "stairblade", "stairstep", "stairheart",
      "altarblade", "altarstep", "altarheart",
      "echovenom", "echostep", "echoheart",
      "vowvenom2", "vowstep", "vowheart",
      "evovenom", "evostep", "evoheart",
      "dealvenom", "dealstep", "dealheart",
      "bankvenom", "bankstep", "bankheart",
      "earnvenom", "earnstep", "earnheart",
      "spendvenom", "spendstep", "spendheart",
      "repayvenom", "repaystep", "repayheart",
      "bangvenom", "bangstep", "bangheart",
      "gemvenom", "gemstep", "gemheart",
      "flaskvenom", "flaskstep", "flaskheart"],
  },
  effigy: {
    label: "Household Resonance", icon: "🎎",
    cards: ["skytoxin", "skystep", "skyheart",
      "terrtoxin", "terrstep", "terrheart",
      "affixtoxin", "affixstep", "affixheart",
      "thronetoxin", "thronestep", "throneheart",
      "pairtoxin", "pairstep", "pairheart",
      "settoxin", "setstep", "setheart",
      "schooltoxin", "schoolstep", "schoolheart",
      "vettoxin", "vetstep", "vetheart",
      "renttoxin", "rentstep", "rentheart",
      "oathtoxin", "oathstep", "oathheart",
      "scripttoxin", "scriptstep", "scriptheart",
      "fliptoxin", "flipstep", "flipheart",
      "apextoxin", "apexstep", "apexheart",
      "pathtoxin", "pathstep", "pathheart",
      "runetoxin", "runestep", "runeheart",
      "foilvenom", "foilstep", "foilheart",
      "tempervenom", "temperstep", "temperheart",
      "rarevenom", "rarestep", "rareheart",
      "huntvenom", "huntstep", "huntheart",
      "stormvenom", "stormstep", "stormheart",
      "triumphvenom", "triumphstep", "triumphheart",
      "meritvenom", "meritstep", "meritheart",
      "clerkvenom", "clerkstep", "clerkheart",
      "mimicvenom", "mimicstep", "mimicheart",
      "tearvenom", "tearstep", "tearheart",
      "trickvenom", "trickstep", "trickheart",
      "phasevenom", "phasestep", "phaseheart",
      "threadvenom", "threadstep", "threadheart",
      "chainvenom", "chainstep", "chainheart",
      "tollvenom", "tollstep", "tollheart",
      "ritevenom", "ritestep", "riteheart",
      "gatevenom", "gatestep", "gateheart",
      "deedvenom", "deedstep", "deedheart",
      "vialvenom", "vialstep", "vialheart",
      "cranecall", "lioncall", "serpentcall", "dartfold", "dartpierce",
      "dartfan", "cranestorm", "glassdouble", "secondimage", "hallmirrors",
      "insight", "brace", "mirror", "dawnward", "clocktower", "molt", "shedstorm",
      "houseblade", "houseward", "housevenom",
      "housestep", "housesweep", "househeart",
      "topplevenom", "topplestep", "toppleheart",
      "decreevenom", "decreestep", "decreeheart",
      "ordealvenom", "ordealstep", "ordealheart",
      "flawvenom", "flawstep", "flawheart",
      "pacevenom", "pacestep", "paceheart",
      "arsenalvenom", "arsenalstep", "arsenalheart",
      "spotlightvenom", "spotlightstep", "spotlightheart",
      "casedvenom", "casedstep", "casedheart",
      "seasonedvenom", "seasonedstep", "seasonedheart",
      "momentumvenom", "momentumstep", "momentumheart",
      "flowvenom", "flowstep", "flowheart",
      "retortvenom", "retortstep", "retortheart",
      "litwickvenom", "litwickstep", "litwickheart",
      "glassboundvenom", "glassboundstep", "glassboundheart",
      "quivervenom", "quiverstep", "quiverheart",
      "bannervenom", "bannerstep", "bannerheart",
      "reapvenom", "reapstep", "reapheart",
      "chorusvenom", "chorusstep", "chorusheart",
      "shieldvenom", "shieldstep", "shieldheart",
      "mendvenom", "mendstep", "mendheart",
      "furnacevenom", "furnacestep", "furnaceheart",
      "crossfirevenom", "crossfirestep", "crossfireheart",
      "reelvenom", "reelstep", "reelheart",
      "schemevenom", "schemestep", "schemeheart",
      "afflictvenom", "afflictstep", "afflictheart",
      "rearvenom", "rearstep", "rearheart",
      "cullvenom", "cullstep", "cullheart",
      "vigilvenom", "vigilstep", "vigilheart",
      "harmonyvenom", "harmonystep", "harmonyheart",
      "tithevenom", "tithestep", "titheheart",
      "quaffvenom", "quaffstep", "quaffheart",
      "omenvenom", "omenstep", "omenheart",
      "shedfallvenom", "shedfallstep", "shedfallheart",
      "venomflowvenom", "venomflowstep", "venomflowheart",
      "burnflowbrand", "burnflowstep", "burnflowheart",
      "blastvenom", "blaststep", "blastheart",
      "thornflowvenom", "thornflowstep", "thornflowheart",
      "servantflowblade", "servantflowward", "servantflowvenom",
      "servantflowstep", "servantflowsweep", "servantflowheart",
      "riposteflowvenom", "riposteflowstep", "riposteflowheart",
      "oilflowvenom", "oilflowstep", "oilflowheart",
      "artflowvenom", "artflowstep", "artflowheart",
      "afterglowvenom", "afterglowstep", "afterglowheart",
      "stanceflowvenom", "stanceflowstep", "stanceflowheart",
      "weakflowvenom", "weakflowstep", "weakflowheart",
      "vulnflowvenom", "vulnflowstep", "vulnflowheart",
      "poisonflowvenom", "poisonflowstep", "poisonflowheart",
      "brandflowbrand", "brandflowstep", "brandflowheart",
      "overflowvenom", "overflowstep", "overflowheart",
      "dicevenom", "dicestep", "diceheart",
      "jarblade", "jarward", "jarvenom",
      "jarstep", "jarsweep", "jarheart",
      "dartblade", "dartward", "dartvenom",
      "dartstep", "dartsweep", "dartheart",
      "releaseblade", "releaseward", "releasevenom",
      "releasestep", "releasesweep", "releaseheart",
      "bindblade", "bindward", "bindvenom",
      "bindstep", "bindsweep", "bindheart",
      "offerblade", "offerward",
      "wagerblade", "wagerward",
      "pinblade", "pinward",
      "kneeblade", "kneeward",
      "shufblade", "shufward",
      "summblade", "summward", "summvenom",
      "summstep", "summsweep", "summheart",
      "mirrblade", "mirrstep", "mirrheart",
      "crownblade", "crownstep", "crownheart",
      "roadblade", "roadstep", "roadheart",
      "relblade", "relstep", "relheart",
      "brewblade", "brewstep", "brewheart",
      "weldblade", "weldstep", "weldheart",
      "inkblade", "inkstep", "inkheart",
      "fuseblade", "fuseward", "fusevenom",
      "fusestep", "fusesweep", "fuseheart",
      "enchblade", "enchstep", "enchheart",
      "forkblade", "forkstep", "forkheart",
      "anvilblade", "anvilstep", "anvilheart",
      "purgeblade", "purgestep", "purgeheart",
      "sellblade", "sellstep", "sellheart",
      "restblade", "reststep", "restheart",
      "haggleblade", "hagglestep", "haggleheart",
      "leaseblade", "leasestep", "leaseheart",
      "buyblade", "buystep", "buyheart",
      "draftblade", "draftstep", "draftheart",
      "skipblade", "skipstep", "skipheart",
      "caseblade", "casestep", "caseheart",
      "swapblade", "swapstep", "swapheart",
      "refblade", "refstep", "refheart",
      "chestblade", "cheststep", "chestheart",
      "pactblade", "pactstep", "pactheart",
      "edictblade", "edictstep", "edictheart",
      "storyblade", "storystep", "storyheart",
      "eventblade", "eventstep", "eventheart",
      "auctionblade", "auctionstep", "auctionheart",
      "creditblade", "creditstep", "creditheart",
      "stockblade", "stockstep", "stockheart",
      "claimblade", "claimstep", "claimheart",
      "markblade", "markstep", "markheart",
      "grudgeblade", "grudgestep", "grudgeheart",
      "posterblade", "posterstep", "posterheart",
      "questblade", "queststep", "questheart",
      "blanketblade", "blanketstep", "blanketheart",
      "stairblade", "stairstep", "stairheart",
      "altarblade", "altarstep", "altarheart",
      "echovenom", "echostep", "echoheart",
      "vowvenom2", "vowstep", "vowheart",
      "evovenom", "evostep", "evoheart",
      "dealvenom", "dealstep", "dealheart",
      "bankvenom", "bankstep", "bankheart",
      "earnvenom", "earnstep", "earnheart",
      "spendvenom", "spendstep", "spendheart",
      "repayvenom", "repaystep", "repayheart",
      "bangvenom", "bangstep", "bangheart",
      "gemvenom", "gemstep", "gemheart",
      "flaskvenom", "flaskstep", "flaskheart"],
  },
};
function affinityDef(g) {
  return AFFINITIES[(g && g.hero) || "bearer"] || AFFINITIES.bearer;
}
function isResonant(card, g) {
  const id = typeof card === "string" ? card : card && card.id;
  return affinityDef(g).cards.includes(id);
}
function resonantCardId(g, rarity, seen) {
  const pool = affinityDef(g).cards.filter(id =>
    CARDS[id].rarity === rarity && !seen.has(id));
  return pool.length ? pool[Math.floor(Math.random() * pool.length)] : null;
}
function draftChoices(g, count) {
  const out = [], seen = new Set();
  let guard = 0;
  const rareBonus = typeof oathDef === "function" ? oathDef(g.oath).rareBonus : 0;
  const rollRarity = () => {
    const r = Math.random();
    return r < 0.62 - rareBonus ? "common" : r < 0.9 - rareBonus ? "uncommon" : "rare";
  };
  while (out.length < count && guard++ < 200) {
    const id = randomCardId(rollRarity());
    if (seen.has(id)) continue;
    seen.add(id);
    const card = mkCard(id);
    if (Math.random() < 0.18) card.foil = true;
    if (Math.random() < 0.12) {
      const pool = Object.keys(ENCHANTS);
      card.ench = pool[Math.floor(Math.random() * pool.length)];
    }
    out.push(card);
  }
  if (count >= 3 && out.length && !out.some(card => isResonant(card, g))) {
    let replacement = null;
    for (let tries = 0; tries < 12 && !replacement; tries++)
      replacement = resonantCardId(g, rollRarity(), seen);
    if (!replacement) {
      const anyPool = affinityDef(g).cards.filter(id => !seen.has(id));
      if (anyPool.length) replacement = anyPool[Math.floor(Math.random() * anyPool.length)];
    }
    if (replacement) out[out.length - 1] = mkCard(replacement);
  }
  return out;
}
