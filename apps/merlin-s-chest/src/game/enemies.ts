export interface Intent {
  dmg?: number;
  hits?: number;
  block?: number;
  burn?: number;
  weak?: number;
  vuln?: number;
  strength?: number;
  heal?: number;
  label: string;
}

export type EnemyId = string;

export interface EnemyDef {
  id: EnemyId;
  name: string;
  title: string;
  act: 0 | 1 | 2;
  boss?: boolean;
  maxHp: number;
  pattern: Intent[];
  /** Brief used to paint the portrait. */
  look: string;
  lore: string[];
}

export const ACT_NAMES = ['The Crypt of Saint Aldous', 'The Briar Wood', 'The Tomb of the Wyrm'];

export const ENEMY_LIST: EnemyDef[] = [
  // ================= ACT I — THE CRYPT =================
  {
    id: 'skeleton', name: 'Rattling Skeleton', title: 'Sentry of the Ossuary', act: 0, maxHp: 22,
    pattern: [{ dmg: 5, label: 'Bone Spear' }, { dmg: 3, hits: 2, label: 'Clatter Strike' }, { block: 6, dmg: 3, label: 'Brace' }],
    look: 'a rattling skeleton soldier in rusted chainmail holding a bone spear, empty eye sockets with faint cyan sparks',
    lore: [
      'Before the plague, the abbey of Saint Aldous kept a small garrison of men-at-arms to guard its relics. When they died, Brother Aldous buried them in their mail with their spears across their chests, as soldiers ought to be buried. He never imagined they would keep their posts.',
      'They patrol the ossuary still, walking the same rounds they walked in life and challenging intruders with jaws that can no longer shape the words. Rusted mail hangs from their ribs like wet sacking. A spark of cyan ghostlight sputters in each empty socket: all that remains of an oath sworn to a captain who has been dust for a century.',
    ],
  },
  {
    id: 'ratswarm', name: 'Crypt Rat Swarm', title: 'The Gnawing Tide', act: 0, maxHp: 20,
    pattern: [{ dmg: 2, hits: 3, label: 'Swarm' }, { dmg: 2, hits: 4, label: 'Frenzied Gnawing' }, { weak: 2, dmg: 3, label: 'Plague Bite' }],
    look: 'a writhing swarm of diseased crypt rats with glowing red eyes pouring over a pile of skulls',
    lore: [
      'The rats came with the plague and stayed after it. They grew fat in the winter of four hundred graves, and their children grew fatter, and somewhere in the third generation they stopped behaving like animals and began behaving like a single, hungry thing.',
      'The swarm moves as a tide, pouring over bones and coffin-lids with a sound like rain on slate. Their eyes glow the dull red of banked coals. The monks who once lived here wrote that the rats sang at night. No one alive has heard it, and no one who has heard it is alive.',
    ],
  },
  {
    id: 'graverobber', name: 'Grave Robber', title: 'Pilferer of the Dead', act: 0, maxHp: 24,
    pattern: [{ dmg: 6, label: 'Shiv' }, { dmg: 4, weak: 2, label: 'Dirty Trick' }, { block: 5, dmg: 5, label: 'Slip Away' }],
    look: 'a gaunt hooded grave robber with a lantern and a crooked dagger and a sack of stolen jewels, crouching among tombs',
    lore: [
      'Silas Crane came to the crypt for the gold rings on dead fingers, the way his father had and his grandfather before him. He came on the night Merlin died, when the ghostlight first woke in the tombs, and he has not found the way out since.',
      'He is still alive, more or less: gaunt as a heron, lantern-eyed, wrapped in a hood stitched from burial shrouds. His sack is heavy with jewels he can never spend. He has learned to fight like a cornered thing, with sand in the eyes and a blade in the kidney, because down here everything else is hungrier than he is.',
    ],
  },
  {
    id: 'banshee', name: 'Banshee', title: 'The Wailing Bride', act: 0, maxHp: 22,
    pattern: [{ vuln: 2, dmg: 3, label: 'Keening Wail' }, { dmg: 7, label: 'Grave Touch' }, { dmg: 4, hits: 2, label: 'Shriek' }],
    look: 'a ghostly banshee woman in a tattered wedding veil, mouth open in a scream, pale blue spectral glow',
    lore: [
      'Elowen was to be married in the abbey chapel on the first day of spring. The plague came on the last day of winter. She was buried in her wedding dress, with the veil she had embroidered herself over the long dark months, and her groom never came to mourn her.',
      'Her grief has kept her here. Her veil drifts in a wind no one else can feel, and her face is beautiful until she opens her mouth. When she screams, armour cracks and old wounds reopen. Those who hear it and survive say the worst part is not the sound but the name in it, which is never quite their own.',
    ],
  },
  {
    id: 'plaguebearer', name: 'Plague Bearer', title: 'Carrier of the Grey Rot', act: 0, maxHp: 26,
    pattern: [{ burn: 3, dmg: 2, label: 'Miasma' }, { dmg: 6, label: 'Rotting Fist' }, { burn: 2, block: 5, label: 'Fester' }],
    look: 'a bloated plague-ridden cultist in a beaked plague doctor mask, green miasma leaking from his robes',
    lore: [
      'He was the abbey physician once, Doctor Hollis, beak-masked and herb-stuffed, walking the sickrooms with a cane to keep the dying at arm\u2019s length. He saved no one. In the end he stopped trying and started listening to the sickness instead.',
      'The Grey Rot spoke to him with the patience of something that has outlived empires. Now he carries it gladly, his robes swollen with it, green miasma leaking from every seam. His beaked mask no longer filters the air. It simply hides what is left of his face, which the Rot has made into a home.',
    ],
  },
  {
    id: 'bonegolem', name: 'Bone Golem', title: 'Ossuary Construct', act: 0, maxHp: 32,
    pattern: [{ block: 10, label: 'Bone Wall' }, { dmg: 9, label: 'Crushing Fist' }, { block: 6, dmg: 5, label: 'Grind' }],
    look: 'a hulking golem built from hundreds of stitched-together bones and skulls with a cyan glow inside its ribcage',
    lore: [
      'When the crypt ran out of room, the monks moved the oldest dead into the ossuary and stacked their bones in patient, beautiful patterns: femurs in herringbone, skulls in arches. The ghostlight found the patterns and, liking them, began to rearrange them.',
      'The golem is what it built. It is a cathedral of bone that walks, nine feet tall, stitched with sinew and grave-wire, with a cold cyan heart flickering behind its ribs. It has no will of its own. It does only what the ghostlight wants, which is to keep every bone in the crypt exactly where it is, including yours.',
    ],
  },
  {
    id: 'wraith', name: 'Mourning Wraith', title: 'Shade of the Unburied', act: 0, maxHp: 24,
    pattern: [{ weak: 2, dmg: 4, label: 'Chilling Grasp' }, { dmg: 6, label: 'Sorrow' }, { weak: 1, vuln: 1, dmg: 3, label: 'Despair' }],
    look: 'a hooded mourning wraith of black smoke with long skeletal fingers and hollow white eyes, drifting in a graveyard',
    lore: [
      'Not every plague victim was buried. Some died on the road, in ditches, in barns no one ever opened again. Their names were never written down. Their families never knew. The wraiths are what those forgotten deaths condense into, when enough of them gather in one cold place.',
      'A wraith is a hood of black smoke and a pair of long, grieving hands. Its eyes are white and very sad. It does not hate the living; it simply wants to be held, and its touch drains the warmth and strength from anyone it holds. It always lets go eventually. By then it is too late.',
    ],
  },
  {
    id: 'acolyte', name: 'Cultist Acolyte', title: 'Voice of the Hollow Choir', act: 0, maxHp: 26,
    pattern: [{ strength: 2, label: 'Dark Litany' }, { dmg: 5, label: 'Ritual Dagger' }, { dmg: 5, label: 'Ritual Dagger' }],
    look: 'a red-robed cultist acolyte with a crown of candles and a ritual dagger, chanting, blood runes painted on the face',
    lore: [
      'When word spread that Merlin was dead and his chest lay unguarded, the Hollow Choir came down from the hills. They believe the chest holds the voice of a god, and that whoever opens it will hear the god sing. They intend to be the ones listening.',
      'The acolytes are the youngest of them: candle-crowned, blood-runed, terribly devout. Each chant of the Dark Litany makes them stronger and their eyes emptier. They are not evil, exactly. They are only certain, and in the dark of the crypt certainty is a sharper blade than any dagger.',
    ],
  },
  {
    id: 'ghoulhound', name: 'Ghoul Hound', title: 'Hunter of the Crypt', act: 0, maxHp: 24,
    pattern: [{ dmg: 3, hits: 2, label: 'Snap' }, { dmg: 8, label: 'Lunge' }, { dmg: 2, hits: 3, weak: 1, label: 'Maul' }],
    look: 'an emaciated skinless ghoul hound with exposed ribs and glowing cyan eyes, snarling in a crypt',
    lore: [
      'The abbey kennels held a pack of great grey wolfhounds bred to guard the relic vaults. When the brothers died, no one fed them. The hounds went down into the crypt looking for their masters, and found them, and ate.',
      'What came back up was skinless and starved, ribs like a broken birdcage, eyes lit with the same cold cyan as their master\u2019s. They still hunt in a pack. They still guard the vaults. And somewhere in the shrivelled remains of their loyalty, they still wait for Brother Aldous to whistle them home.',
    ],
  },
  {
    id: 'tombspider', name: 'Tomb Spider', title: 'Weaver Beneath the Altar', act: 0, maxHp: 26,
    pattern: [{ burn: 2, dmg: 3, label: 'Venom Fang' }, { weak: 2, block: 4, label: 'Web' }, { dmg: 7, label: 'Pounce' }],
    look: 'a giant pale tomb spider with a skull pattern on its back weaving silver webs across a crypt altar',
    lore: [
      'She was small once, a pale cellar spider no bigger than a coin, spinning in the corner of the high altar. Then the ghostlight came and she drank it from the air for a hundred years, and grew, and grew, until the altar became her nest and the chapel her larder.',
      'The mark on her back is a perfect human skull. The monks thought it was a sign from heaven. Her venom burns like lamp oil in the blood, and her webs are spun so fine they shine like silver thread in the candlelight. She is patient. She has caught the whole abbey, one soul at a time.',
    ],
  },
  {
    id: 'ghoul', name: 'Hollow Ghoul', title: 'Gnawer of the Crypt Gate', act: 0, boss: true, maxHp: 48,
    pattern: [{ dmg: 7, label: 'Claw' }, { dmg: 5, block: 6, label: 'Cower & Bite' }, { dmg: 4, hits: 2, weak: 1, label: 'Frenzy' }, { strength: 2, dmg: 5, label: 'Hymn of Hunger' }],
    look: '',
    lore: [],
  },

  // ================= ACT II — THE BRIAR WOOD =================
  {
    id: 'thornsprite', name: 'Thorn Sprite', title: 'Pixie of the Briar', act: 1, maxHp: 30,
    pattern: [{ dmg: 2, hits: 3, label: 'Needle Darts' }, { weak: 2, label: 'Glamour' }, { dmg: 4, burn: 2, label: 'Hex Dust' }],
    look: 'a tiny malicious fairy sprite with thorny wings and a violet glow, wielding a thorn needle like a rapier',
    lore: [
      'The orchard\u2019s fairies once tended Morwenna\u2019s blossoms, carrying pollen from bloom to bloom on wings like apple petals. When the thorns came, their wings turned to thorns too. They did not mind. They had always wanted to be dangerous.',
      'A thorn sprite is no larger than a sparrow and twice as cruel. It fights with a thorn-needle rapier and pouches of violet hex-dust that blister the skin. Its laugh is the sound of a bell rung underwater. It thinks you are very funny, and very slow, and very nearly dead.',
    ],
  },
  {
    id: 'briarwolf', name: 'Briar Wolf', title: 'Thornpelt Stalker', act: 1, maxHp: 38,
    pattern: [{ dmg: 8, label: 'Rend' }, { dmg: 4, hits: 2, label: 'Pack Bite' }, { strength: 2, dmg: 4, label: 'Howl' }],
    look: 'a huge wolf with bramble thorns growing from its fur and glowing violet eyes in a misty forest',
    lore: [
      'The wolves of the valley were driven into the Briar Wood by the plague-hunters, who blamed them for every death. Morwenna took them in. She fed them on her honey and let them sleep beneath her apple trees, and when her grief turned to thorns, the wolves turned with her.',
      'Brambles now grow through their pelts like a second spine, and every shake of their fur draws blood. Their eyes glow the same violet as their mistress\u2019s. They hunt in silence until the last moment, then howl together, and the sound puts strength in their jaws and terror in everything else.',
    ],
  },
  {
    id: 'treant', name: 'Rotting Treant', title: 'Old Man Gnarlwood', act: 1, maxHp: 46,
    pattern: [{ block: 12, label: 'Bark Skin' }, { dmg: 10, label: 'Root Slam' }, { heal: 6, dmg: 4, label: 'Sap Drink' }],
    look: 'a towering rotting tree creature with a hollow face carved by decay and mossy, fungus-covered bark',
    lore: [
      'Gnarlwood was the oldest apple tree in the orchard, planted by Morwenna\u2019s great-grandmother. Children used to climb him. Lovers carved their initials into his bark. When the thorns came he fought them for a hundred years, and lost, and rotted, and woke.',
      'Now he walks, slow as a season, his heartwood hollowed into a face of sorrow and moss. Fungus blooms in his wounds. He drinks the sap of younger trees to keep himself standing. Somewhere among the old carved initials on his trunk is a heart with an M in it. He does not remember whose.',
    ],
  },
  {
    id: 'sporemother', name: 'Spore Mother', title: 'Bloom of the Rot', act: 1, maxHp: 36,
    pattern: [{ burn: 4, label: 'Spore Cloud' }, { weak: 2, vuln: 2, label: 'Choking Bloom' }, { dmg: 7, label: 'Lash' }],
    look: 'a grotesque giant fungal creature with glowing violet spore caps releasing clouds of luminous spores',
    lore: [
      'Where the thorns kill, the Spore Mother feeds. She began as a single violet toadstool on the grave of Morwenna\u2019s daughter, and she has been growing ever since, rooting through corpses and dead wood until her mycelium threads through half the Briar Wood.',
      'Her body is a heaving mound of luminous caps and gills, and every breath she takes fills the air with glittering spores. They burn in the lungs and weaken the limbs. The glow you see between the trees at night is her, dreaming. She dreams of a forest with nothing left alive in it, softly glowing, forever.',
    ],
  },
  {
    id: 'fenhag', name: 'Hag of the Fen', title: 'Grandmother Mire', act: 1, maxHp: 38,
    pattern: [{ vuln: 2, dmg: 4, label: 'Evil Eye' }, { heal: 8, label: 'Stewpot' }, { dmg: 9, label: 'Cleaver' }],
    look: 'a hunched swamp hag with long grey hair, warts and one glowing eye, holding a meat cleaver',
    lore: [
      'Grandmother Mire taught Morwenna her first curse, when Morwenna was a girl who only wanted to learn cures. \u201cA healer who can\u2019t harm,\u201d the hag told her, \u201cis only a meal with good intentions.\u201d It is the one lesson Morwenna remembers best.',
      'The hag lives in the fen at the edge of the wood, in a hut on chicken-bone stilts. One of her eyes is milky and blind; the other glows a sickly yellow and sees straight through armour to the soft places beneath. She keeps a stewpot always bubbling. She will not tell you what is in it. She will offer you some.',
    ],
  },
  {
    id: 'mirtroll', name: 'Mire Troll', title: 'The Bridge-Taker', act: 1, maxHp: 48,
    pattern: [{ dmg: 11, label: 'Club' }, { heal: 8, block: 6, label: 'Wallow' }, { dmg: 5, hits: 2, label: 'Pummel' }],
    look: 'a massive swamp troll covered in moss and mud wielding an uprooted tree trunk as a club',
    lore: [
      'There was a bridge over the Mire once, and a troll beneath it, and a toll: one copper for travellers, one song for children. Bog was a reasonable troll as trolls go. Then the briars swallowed the bridge and the road, and no one came to pay the toll at all.',
      'He has been very hungry for a very long time. Moss grows on his shoulders like a cloak and mud cakes his hide like armour. When wounded, he wallows in the black water of the fen and rises healed. He swings an uprooted oak as a club, and he would like, very much, for someone to pay the toll.',
    ],
  },
  {
    id: 'dryad', name: 'Corrupted Dryad', title: 'Blighted Heartwood', act: 1, maxHp: 36,
    pattern: [{ burn: 3, dmg: 3, label: 'Blight' }, { heal: 6, block: 6, label: 'Bark Embrace' }, { dmg: 4, hits: 2, label: 'Thorn Whip' }],
    look: 'a corrupted dryad woman with cracked bark skin, thorn hair and glowing violet veins, in a dark forest',
    lore: [
      'Ilse was the spirit of the great silver birch at the heart of the orchard, and Morwenna\u2019s dearest friend. When the healer\u2019s daughter died, Ilse wept sap for a month. When Morwenna planted the first thorn, Ilse let it grow through her, because she could not bear to let her friend grieve alone.',
      'The thorns took her slowly. Her bark-skin cracked and blackened; her hair became a crown of briars; violet poison now runs where clear sap once did. She can still close a wound with a touch, her own wounds at least. She has simply forgotten that she was ever anything but this.',
    ],
  },
  {
    id: 'brambleknight', name: 'Bramble Knight', title: 'Sworn of the Thornwitch', act: 1, maxHp: 44,
    pattern: [{ block: 10, dmg: 4, label: 'Thorned Guard' }, { dmg: 12, label: 'Briar Lance' }, { strength: 2, block: 4, label: 'Oath of Thorns' }],
    look: 'a knight in plate armour overgrown with thorny vines and black roses, visor glowing violet',
    lore: [
      'Sir Gareth of Aberdyfi rode into the Briar Wood to rescue Morwenna from the witch everyone said had stolen her. He found that the witch was Morwenna, and that she did not want to be rescued. He stayed anyway. He had sworn an oath to protect her, and knights keep their oaths.',
      'The briars grew through his armour over the decades until there was no telling where steel ended and thorn began. Black roses bloom from the joints of his gauntlets. His visor glows violet. He still believes he is protecting her. In a way, he is.',
    ],
  },
  {
    id: 'ravens', name: 'Raven Swarm', title: "Morwenna's Eyes", act: 1, maxHp: 32,
    pattern: [{ dmg: 2, hits: 4, label: 'Peck' }, { weak: 2, dmg: 3, label: 'Blinding Wings' }, { dmg: 2, hits: 5, label: 'Murder' }],
    look: 'a murder of black ravens with glowing violet eyes swirling around a dead tree under a dark sky',
    lore: [
      'Every witch needs eyes beyond her own. Morwenna\u2019s are the ravens of the Briar Wood: hundreds of them, glossy and violet-eyed, perched on every dead branch for miles. They see everything that moves in her forest, and they tell her about it in voices like breaking twigs.',
      'Alone, a raven is only clever. Together they are a storm of beaks and black feathers, blotting out what little light reaches the forest floor. They will go for the eyes first. They always go for the eyes first. Morwenna taught them that, a long time ago, when she still thought it was a joke.',
    ],
  },
  {
    id: 'woodcutter', name: 'Hexed Woodcutter', title: 'Hollow Tom', act: 1, maxHp: 40,
    pattern: [{ dmg: 9, label: 'Chop' }, { vuln: 2, dmg: 5, label: 'Notch' }, { dmg: 14, label: 'Felling Blow' }],
    look: 'a hexed woodcutter with a stitched burlap sack mask and thorns growing from his back, holding a giant axe',
    lore: [
      'Tom Hollow was hired by the lord of the river country to cut a road through the Briar Wood. He cut for three days. On the fourth, Morwenna asked him politely to stop, and he laughed at her, and she put a hex on him that he has been carrying ever since.',
      'Now he cannot stop. He chops and chops, day and night, and the briars grow back faster than he can fell them. His face has worn away beneath a stitched sack mask. Thorns sprout from his spine. His axe is the only part of him that still shines, and it will chop through anything that stands still long enough.',
    ],
  },
  {
    id: 'witch', name: 'The Thornwitch', title: 'Mistress of the Briar', act: 1, boss: true, maxHp: 72,
    pattern: [{ dmg: 8, label: 'Thorn Lash' }, { dmg: 4, burn: 4, label: 'Cursed Ember' }, { dmg: 5, block: 10, label: 'Bramble Ward' }, { weak: 2, vuln: 2, label: 'Withering Hex' }, { dmg: 13, label: 'Briar Storm' }],
    look: '',
    lore: [],
  },

  // ================= ACT III — THE TOMB OF THE WYRM =================
  {
    id: 'bonedrake', name: 'Bone Drake', title: 'Wing of Ossgorath', act: 2, maxHp: 56,
    pattern: [{ dmg: 12, label: 'Dive' }, { burn: 4, dmg: 4, label: 'Grave Breath' }, { dmg: 6, hits: 2, label: 'Tail Sweep' }],
    look: 'a skeletal dragon drake with tattered wing membranes and cyan fire burning inside its ribcage, in a dark tomb',
    lore: [
      'Ossgorath did not die alone. Her consorts and children curled around her in the deep places, and their bones lay in the tomb for a thousand years until Caedric Vane\u2019s ritual woke them all. The drakes were the first to rise.',
      'They fly on wings of tattered membrane stretched between bare bones, impossible and silent, and cyan soul-fire burns in the cages of their ribs. Their breath is the cold breath of the grave, which burns as fiercely as any flame. They remember the sky. They cannot reach it. It has made them savage.',
    ],
  },
  {
    id: 'deathknight', name: 'Death Knight', title: 'Lord Malcarre', act: 2, maxHp: 64,
    pattern: [{ block: 14, label: 'Black Bastion' }, { dmg: 15, label: 'Doom Blade' }, { strength: 3, dmg: 6, label: 'Unholy Vow' }],
    look: 'an undead death knight in black spiked plate armour with a cracked crown helm and glowing cyan eyes, holding a greatsword',
    lore: [
      'Lord Malcarre was captain of Caedric Vane\u2019s guard and swore to serve him unto death. Caedric took him at his word. When the old captain fell in the war for the tomb, his master bound his soul back into his armour and set him to guard the stair.',
      'He serves still: seven feet of black spiked plate, a cracked crown welded to his helm, cyan fire where his face should be. He fights with perfect, joyless skill. Sometimes, between blows, the visor tilts as though he is listening for an order to stand down. It has never come. It never will.',
    ],
  },
  {
    id: 'lichacolyte', name: 'Lich Acolyte', title: 'Bearer of the Phylactery', act: 2, maxHp: 52,
    pattern: [{ vuln: 3, dmg: 5, label: 'Soul Brand' }, { heal: 10, block: 6, label: 'Siphon' }, { dmg: 7, hits: 2, label: 'Bone Bolts' }],
    look: 'a skeletal robed acolyte holding a glowing cyan phylactery jar, with floating runes around it',
    lore: [
      'Every lich keeps its soul somewhere safe. Caedric\u2019s is split into a hundred shards, and each shard is carried by an acolyte: a scholar who came to learn from the Wyrm-Lich and stayed to serve, and served until the flesh fell away.',
      'They float rather than walk, robes trailing over bare bone, each cradling a glowing cyan jar in skeletal hands. Through the jar they can drain the life from anything nearby and pour it into themselves. To destroy one is to chip away at their master. They will not let you do it easily.',
    ],
  },
  {
    id: 'gargoyle', name: 'Crypt Gargoyle', title: 'The Stone Watcher', act: 2, maxHp: 58,
    pattern: [{ block: 16, label: 'Petrify' }, { dmg: 13, label: 'Rending Talons' }, { dmg: 5, hits: 2, block: 6, label: 'Wing Buffet' }],
    look: 'a stone gargoyle with cracked wings perched on a tomb, glowing cyan eyes, in a gothic crypt',
    lore: [
      'The dwarven masons who carved the tomb\u2019s great gate set gargoyles along its lintel to frighten off grave-robbers. They were only stone. Then Caedric\u2019s ritual washed through them, and they opened their eyes for the first time, and discovered they were hungry.',
      'A gargoyle can turn its skin to solid granite in an instant and shrug off blows that would fell a horse. When it moves, its stone wings crack and grind and shed grit like dandruff. It has watched the gate for a thousand years without blinking. It has been looking forward to you.',
    ],
  },
  {
    id: 'reaper', name: 'Soul Reaper', title: 'Collector of Debts', act: 2, maxHp: 54,
    pattern: [{ dmg: 7, hits: 2, label: 'Scythe Sweep' }, { weak: 3, dmg: 5, label: 'Harvest' }, { dmg: 16, label: 'Final Reaping' }],
    look: 'a hooded grim soul reaper with a huge scythe of cyan spectral fire and skeletal hands, in a misty tomb',
    lore: [
      'Death has servants, and the Soul Reaper is one of them, sent long ago to collect Ossgorath\u2019s soul when the great wyrm finally died. It arrived to find the soul already taken, bound into Caedric Vane. It has been waiting at the edge of the tomb ever since, to collect.',
      'It is patient, as such things are. Its scythe is forged from cyan soul-fire and leaves no wound, only a cold place where something used to be. It does not care about the chest. It cares only that every debt is paid, and in this tomb a great many debts are long overdue.',
    ],
  },
  {
    id: 'dragoncultist', name: 'Dragon Cultist', title: 'Herald of the Wyrm', act: 2, maxHp: 50,
    pattern: [{ strength: 3, label: 'Wyrm Prayer' }, { burn: 4, dmg: 5, label: 'Dragonfire Censer' }, { dmg: 9, label: 'Scaled Blade' }],
    look: 'a fanatical cultist in robes of dragon scales with a horned skull mask, swinging a flaming censer',
    lore: [
      'The Hollow Choir has an inner circle, and its members do not worship the god in the chest. They worship the dragon. They believe Ossgorath will rise whole again when the chest is opened, and that she will remember who served her.',
      'Their robes are stitched from shed dragon scales and their masks carved from wyrmling skulls. They swing censers of dragonfire that fill the air with choking, burning incense. Each prayer makes them stronger and stranger. A few of them have begun to grow scales of their own.',
    ],
  },
  {
    id: 'assassin', name: 'Shadow Assassin', title: 'The Unseen Knife', act: 2, maxHp: 48,
    pattern: [{ dmg: 4, hits: 3, label: 'Flurry' }, { vuln: 2, block: 8, label: 'Vanish' }, { dmg: 18, label: 'Assassinate' }],
    look: 'a masked shadow assassin cloaked in black smoke wielding twin curved daggers glowing faintly cyan',
    lore: [
      'Nobody knows who hired the Unseen Knife, or when. Perhaps it was Caedric, to keep rivals from the chest. Perhaps it was Merlin himself, as a final ward. The assassin has never said, because the assassin has never been seen long enough to be asked.',
      'It wears a mask of polished black lacquer and a cloak woven from shadow, and it fights with twin curved knives that drink the light. It strikes, vanishes, and strikes again from somewhere else. When it finally commits to the killing blow, it does not miss. It has never missed.',
    ],
  },
  {
    id: 'colossus', name: 'Ossuary Colossus', title: 'The Thousand Dead', act: 2, maxHp: 66,
    pattern: [{ block: 18, label: 'Bone Armor' }, { dmg: 17, label: 'Titan Slam' }, { dmg: 6, hits: 3, label: 'Rubble Hail' }],
    look: 'a colossal giant made of thousands of fused skeletons and skulls towering in an underground cathedral',
    lore: [
      'In the war for the tomb, a thousand soldiers died on Caedric Vane\u2019s stair: his army and the king\u2019s, side by side. The Wyrm-Lich did not waste them. He fused them together, bone by bone and skull by skull, into a single guardian large enough to block the great hall.',
      'The Colossus moves slowly and with terrible weight, each footstep shaking dust from the vaulting. Faces press out from its body, mouths open in a silent chorus. The thousand dead are still in there, all of them, still fighting the same war. They no longer remember which side they were on.',
    ],
  },
  {
    id: 'wyrmling', name: 'Wyrmling Revenant', title: "Ossgorath's Brood", act: 2, maxHp: 52,
    pattern: [{ burn: 5, label: 'Spectral Flame' }, { dmg: 5, hits: 2, label: 'Snap' }, { heal: 8, dmg: 6, label: 'Devour' }],
    look: 'a small undead dragon wyrmling with translucent spectral cyan flesh over its bones, hissing, in a dark tomb',
    lore: [
      'Ossgorath\u2019s last clutch of eggs never hatched. They lay cold in the deepest chamber of the tomb for a thousand years, until the ritual that bound their mother into Caedric reached them too, and something hatched after all.',
      'The wyrmlings are ghosts that grew bones: translucent cyan flesh stretched over tiny, perfect skeletons. They are small, as dragons go, and young, and they are always starving. They devour whatever they kill to grow larger. They do not know their mother is gone. They think she is the thing on the throne.',
    ],
  },
  {
    id: 'inquisitor', name: 'Spectral Inquisitor', title: 'The Last Judge', act: 2, maxHp: 58,
    pattern: [{ weak: 2, vuln: 2, label: 'Accusation' }, { dmg: 14, label: 'Verdict' }, { block: 10, strength: 2, label: 'Sentence' }],
    look: 'a ghostly inquisitor in spectral judge robes and a tall mitre holding a burning book and a chain',
    lore: [
      'Inquisitor Varne came to the tomb to try Caedric Vane for heresy, with a writ from the king and a hundred soldiers at his back. He was the last of them to die. He never finished the trial, and so his spirit has never been allowed to rest.',
      'He drifts through the tomb in robes of pale fire, a tall mitre on his head and a burning book in his hand, and he judges everyone he meets. The charges are always the same: ambition, theft, trespass upon the dead. The verdict is always the same as well. He has never once found anyone innocent.',
    ],
  },
  {
    id: 'lich', name: 'The Wyrm-Lich', title: 'Warden of the Chest', act: 2, boss: true, maxHp: 110,
    pattern: [{ dmg: 10, label: 'Grave Bite' }, { dmg: 6, block: 12, burn: 3, label: 'Bone Ward' }, { dmg: 18, label: 'Soul Rend' }, { strength: 3, heal: 10, label: 'Crown of Ossgorath' }, { dmg: 5, hits: 3, label: 'Wyrmfire Rain' }],
    look: '',
    lore: [],
  },
];

export const ENEMIES: Record<EnemyId, EnemyDef> = Object.fromEntries(ENEMY_LIST.map(e => [e.id, e]));
export const BOSSES: EnemyId[] = ['ghoul', 'witch', 'lich'];

/** Two random foes from each act, then that act's guardian. */
export function buildRoute(): EnemyId[] {
  const route: EnemyId[] = [];
  for (const act of [0, 1, 2] as const) {
    const pool = ENEMY_LIST.filter(e => e.act === act && !e.boss).map(e => e.id).sort(() => Math.random() - 0.5);
    route.push(pool[0], pool[1], BOSSES[act]);
  }
  return route;
}
