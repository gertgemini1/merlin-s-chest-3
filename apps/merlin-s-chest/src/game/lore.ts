import type { EnemyId } from './enemies';

export interface Chapter {
  kicker: string;
  title: string;
  scene: 'title' | 'crypt' | 'briar' | 'tomb' | 'victory' | 'defeat';
  paragraphs: string[];
}

export const PROLOGUE: Chapter = {
  kicker: 'Prologue',
  title: 'The Last Lesson',
  scene: 'title',
  paragraphs: [
    'For nine hundred years the tower of Merlin stood upon the cliffs of Carreg Ddu, and for nine hundred years the storms broke against it and fell away. Then, on the night the stars went out over the western sea, the old man climbed his stair for the final time, laid his staff across his knees, and did not rise again.',
    'He left no throne and no heir, and no tomb. He left a chest. Iron-bound, gold-wrought, sealed with a light the colour of deep water, it was said to hold everything he had ever unmade: plagues he had bottled, wars he had folded small, names of things that should never be spoken. Whoever holds the chest holds the leash on all of it.',
    'Before the old wizard\u2019s breath was cold, the dead began to walk toward it.',
    'You are Wren Ashgrove, the last apprentice of Carreg Ddu. Seven years of sweeping floors, grinding mandrake, and copying spells by candlelight, and you have mastered exactly one of them: the small blue fire that burns at the top of your staff. Merlin told you it was enough. Merlin, you suspect, lied to you often and kindly.',
    'Three guardians now stand between the chest and the waking world. Each was once a friend to the old man. Each has been unmade by what they found in the dark. Your master\u2019s last words, scratched on a page you found in his sleeve, were a single instruction:',
    '\u201cReach it first.\u201d',
  ],
};

export const CHAPTER_INTROS: Chapter[] = [
  {
    kicker: 'Chapter I',
    title: 'The Crypt Gate',
    scene: 'crypt',
    paragraphs: [
      'The road to the chest begins where all roads end: in the burial grounds beneath the abbey of Saint Aldous. The stones here are older than the abbey, and the abbey is older than the kingdom.',
      'The gate hangs from a single hinge. Bones line the stairs like spilled kindling, and in the fog below, two pale lights turn toward the sound of your footsteps. Something is singing a funeral hymn with a throat that has long since forgotten how to breathe.',
      'The Hollow Ghoul has kept this gate for a hundred years. It will not let you pass while it still remembers why.',
    ],
  },
  {
    kicker: 'Chapter II',
    title: 'The Briar Wood',
    scene: 'briar',
    paragraphs: [
      'Past the crypt lies the Briar Wood, which was once the orchard of Morwenna the Green. Her apples cured fevers. Her honey closed wounds. Now the trees are strangled grey beneath thorns as thick as a man\u2019s arm, and the spores that drift between them glow the colour of a bruise.',
      'A single violet lantern burns in the window of the hut at the heart of the wood. You smell woodsmoke, rosemary, and something sweeter beneath it, like fruit left too long in the sun.',
      'The Thornwitch knows you are coming. She has been waiting for one of Merlin\u2019s apprentices for a very long time.',
    ],
  },
  {
    kicker: 'Chapter III',
    title: 'The Tomb of the Wyrm',
    scene: 'tomb',
    paragraphs: [
      'Beneath the roots of the Briar Wood, a stair descends into a cathedral built by no human hand. The ribs of a dragon a mile long arch overhead like vaulting. Its spine coils around pillars of black basalt, and at the far end, on a dais of gold, the chest waits, breathing cyan light into the dark.',
      'Something sits beside it, wearing a crown.',
      'The Wyrm-Lich turns its horned skull toward you, and in the cold fire of its eyes you see something you did not expect: recognition. \u201cAnother one,\u201d it says, in a voice like a cathedral bell cracking. \u201cHe always did collect strays.\u201d',
    ],
  },
];

export const INTERLUDES: Chapter[] = [
  {
    kicker: 'Interlude',
    title: 'A Hymn Ends',
    scene: 'crypt',
    paragraphs: [
      'The Ghoul falls to its knees on the stairs, and for a moment the light in its eyes is not cold cyan but warm, human amber. \u201cTell the abbot,\u201d it whispers, \u201cthe graves are dug.\u201d Then it is only bones and an old brown habit.',
      'You find a candle stub in its pocket, still warm, and a prayer card in Merlin\u2019s handwriting. On the back: \u201cAldous \u2014 thank you for keeping watch. I am sorry it will be so long.\u201d',
    ],
  },
  {
    kicker: 'Interlude',
    title: 'The Thorns Wither',
    scene: 'briar',
    paragraphs: [
      'As the Thornwitch falls, the briars loosen their grip on the orchard. Beneath them the old trees are not dead after all. Here and there a white blossom opens in the dark.',
      'Morwenna lies among her roots and laughs softly. \u201cHe sent a child,\u201d she says. \u201cOf course he did. He always believed the next one would be better than the last.\u201d She presses a dried apple blossom into your palm. \u201cThe Wyrm was his first apprentice. Ask it what Merlin promised. Then ask yourself why you believe him.\u201d',
    ],
  },
];

export const EPILOGUE: Chapter = {
  kicker: 'Epilogue',
  title: 'What the Chest Held',
  scene: 'victory',
  paragraphs: [
    'The Wyrm-Lich crumbles like a cathedral in slow motion: first the crown, then the horns, then the long sorrowful skull. The cyan fire in its eyes goes out last, and in the instant before it does, Caedric Vane smiles.',
    'You lift the lid of Merlin\u2019s Chest.',
    'There are no bottled plagues inside. No folded wars. Only light, warm and patient, and a great many letters, one for every apprentice he ever took. Yours is on top. It is very short.',
    '\u201cWren. The chest was never a prison for the world\u2019s evils. It was a test of who would come to open it, and why. Caedric came for power. Morwenna came for revenge. Aldous never came at all; he simply stayed where he was needed. You came because I asked you to. That is the only kind of person I could ever trust with this. The tower is yours. Keep the fire small. Keep it lit.\u201d',
    'Above you, for the first time in a long while, the stars come back out over the western sea.',
  ],
};

export const DEFEAT: Chapter = {
  kicker: 'The Fire Gutters',
  title: 'Not Yet',
  scene: 'defeat',
  paragraphs: [
    'Your staff strikes the cold stone. The little blue flame at its crown flickers, shrinks, and goes very still.',
    'But it does not go out. Merlin\u2019s fire never quite does. Somewhere in the dark, an old voice you would know anywhere says, almost fondly: \u201cAgain.\u201d',
  ],
};

export interface Chronicle {
  id: 'apprentice' | 'merlin' | EnemyId;
  name: string;
  epithet: string;
  role: string;
  quote: string;
  story: string[];
}

export const CHRONICLES: Chronicle[] = [
  {
    id: 'apprentice',
    name: 'Wren Ashgrove',
    epithet: "Merlin's Apprentice",
    role: 'You',
    quote: '\u201cI know one spell. I intend to use it very, very well.\u201d',
    story: [
      'Wren was nine when she climbed the cliff path to Carreg Ddu in a borrowed coat, carrying a letter from a village priest who wanted her out of his parish. She had set the church thatch alight by sneezing. Merlin read the letter twice, laughed until he coughed, and gave her a broom.',
      'For seven years she swept. She ground mandrake root until her fingers were stained green to the second knuckle. She copied spellbooks by candlelight, learning the shapes of words she was not yet allowed to say aloud. Other apprentices had come and gone in her time, sons of lords and daughters of archmages, impatient and brilliant, and every one of them left within a season. Wren stayed. She did not know why the old man kept her, and she was afraid to ask in case the question reminded him.',
      'The deep-blue robe she wears was his. It was cut down for her by a tailor in Aberdyfi and still drags at the hem. The gold stars on the hood were stitched by Merlin himself, badly, over the course of one long winter, and each one marks a night she stayed awake to keep the tower\u2019s wards burning while he slept. She has never counted them. She knows there are more than she remembers.',
      'Her staff is plain ash, cut from the tree she planted on her first day. The cyan orb at its crown is the only true magic she has ever mastered: a small, stubborn fire that burns without fuel and cannot be put out by wind, water, or fear. Merlin called it the most important spell in the world. She assumed he was being kind. She is beginning, now, to wonder.',
      'Wren is not a hero. She is a tired, frightened young woman with mandrake under her fingernails and an old man\u2019s last request in her pocket. But she is the one who stayed, and in the stories that matter most, that is usually enough.',
    ],
  },
  {
    id: 'merlin',
    name: 'Merlin Emrys',
    epithet: 'The Last Archmage',
    role: 'Your master, now gone',
    quote: '\u201cPower is easy. Anyone can lift a mountain. The trick is knowing where to put it down.\u201d',
    story: [
      'Merlin was old when the first kings of Britain were young, and he was old in a way that had nothing to do with years. His beard went silver in a single night, the night he first looked too far into the future and saw everything he would lose. The faint cyan glow in his eyes never quite faded after that.',
      'He advised kings, broke curses, drowned an army, and raised a castle in a single afternoon. Then, at the height of his power, he simply stopped. He withdrew to the tower of Carreg Ddu, took the deep midnight hood he would wear for the rest of his life, and began the slow, patient work of undoing.',
      'Everything he had ever made that could be turned to harm, he unmade, folded small, and locked inside a chest of iron and gold. A plague he had bottled to save a city. A war he had ended by stopping it halfway. The true names of seven demons and one god. Over the centuries the chest grew heavier, and the old man grew lighter, gentler, and more tired.',
      'He took apprentices, many of them, and most of them failed him. Caedric Vane was the first and most brilliant. Morwenna the Green was the kindest. Brother Aldous was never an apprentice at all, only a gravedigger who brought him soup. He loved all of them, and he outlived almost all of them, and he carried every one of their failures as if it were his own.',
      'Wren Ashgrove was his last. He never told her why he chose her. He wrote it down instead, and left it where only she would find it.',
    ],
  },
  {
    id: 'ghoul',
    name: 'The Hollow Ghoul',
    epithet: 'Gnawer of the Crypt Gate',
    role: 'First guardian · once Brother Aldous',
    quote: '\u201cThe graves are dug. The graves are dug. Who will lie in them?\u201d',
    story: [
      'In life he was Brother Aldous, a gravedigger of the abbey that bears his name. He was a quiet, round-shouldered man with soil permanently under his nails and a gentle tenor voice that the other monks begged to hear at funerals. Every Sunday he walked the cliff road to Carreg Ddu with a pot of leek soup for the wizard, because he had heard that Merlin forgot to eat.',
      'When the plague came to the valley, the abbey buried four hundred people in a single winter. Aldous dug every grave. When his hands bled he wrapped them in linen and kept digging. When the last of his brothers died, he buried them too, and sang the hymn alone. Merlin found him in the spring, kneeling in the crypt in a brown habit gone grey with frost, still holding a shovel. The wizard asked him to stand watch over the crypt gate, so that what slept below would stay sleeping. Aldous, who had never refused anyone anything, agreed.',
      'That was a hundred years ago. He kept watch long after his body should have given out, and something in the crypt\u2019s cold ghostlight kept it from doing so. His skin dried pale and cracked like old parchment. His eyes sank deep into his skull, and the cyan light of the restless dead crept in to fill them. His teeth grew long and sharp from gnawing on the only thing in the crypt there was to gnaw. The habit rotted into the tattered hood he wears now, pulled low out of some last scrap of modesty.',
      'He no longer remembers the abbey, or the plague, or the soup. He remembers only that he must guard the gate, and that the graves are dug, and that someone, someday, must lie in them. He still sings, sometimes, in a voice like wind through a cracked bell. It is the same funeral hymn. He has forgotten every word but the last.',
      'Some deep and ruined part of him is waiting for someone to tell him he can stop.',
    ],
  },
  {
    id: 'witch',
    name: 'The Thornwitch',
    epithet: 'Mistress of the Briar',
    role: 'Second guardian · once Morwenna the Green',
    quote: '\u201cI healed them all, little apprentice. Every one. Ask me who healed me.\u201d',
    story: [
      'Morwenna the Green was the finest healer in three kingdoms, and Merlin\u2019s favourite student. Her skin carried a faint green cast from a lifetime among herbs, and her eyes were a deep and startling violet that made frightened children trust her at once. Her orchard in the valley grew apples that broke fevers and honey that closed wounds. People walked for weeks to reach her door.',
      'When the plague reached the valley, she worked for forty days without sleep. She saved the miller\u2019s children, the baker\u2019s wife, and half the lords of the river country. But she could not save her own daughter, and when she begged Merlin to open the chest and use the bottled cure he had sealed inside it, he refused. Releasing it, he told her, would cost a thousand lives for every one it saved. He was right. She never forgave him.',
      'She went back to her orchard and planted thorns. She fed them with grief and watered them with every curse she had spent her life learning to undo. The briars grew thick as a man\u2019s arm and strangled the apple trees grey. They crept into her hair and wove themselves into the crown of thorns she wears now, which pricks her brow every time she smiles. Her tall black hat she took from a hedge-witch who once tried to warn her what she was becoming.',
      'The villagers she healed now cross themselves at the edge of her wood. The spores that drift between her trees glow the colour of her eyes and carry Cursed Ember, a slow fire that burns from the inside. She can still mend a wound with a touch when she wishes. She simply chooses, now, to open them instead.',
      'She has waited a long time for one of Merlin\u2019s apprentices to come through her wood. She does not want the chest. She wants to ask them one question: whether they would have opened it, for a daughter who was dying in their arms. She has never yet heard an answer she could live with.',
    ],
  },
  {
    id: 'lich',
    name: 'The Wyrm-Lich',
    epithet: 'Warden of the Chest',
    role: 'Final guardian · once Sir Caedric Vane',
    quote: '\u201cHe taught me everything except how to stop. So I never did.\u201d',
    story: [
      'Caedric Vane was Merlin\u2019s first apprentice, a knight\u2019s son with a mind like a lit fuse. By sixteen he could out-argue bishops. By twenty he had mastered spells the old man had taken two centuries to learn. Merlin loved him like a son, and was frightened of him for exactly the same reasons.',
      'When Merlin began to lock his works away, Caedric could not understand it. Why bury power when it could be used? Why fold a war small when you could win it? He argued, and was refused. He pleaded, and was refused. And so, one moonless night, he went down to the deep places beneath the Briar Wood, where Ossgorath, the last of the great wyrms, lay dying in a cathedral of its own bones, and offered the dragon a bargain. Live on in me, he said, and I will give you a crown.',
      'The dragon accepted. The joining took a hundred years and left very little of either of them. Caedric\u2019s skull lengthened into a draconic jaw lined with teeth like daggers of old ivory. Great horns swept back from his brow. His flesh fell away until only bone remained, held together by a cold and burning will. The tarnished gold crown he wears was meant for him at his coronation, a ceremony that never happened. The red gem at its centre is Ossgorath\u2019s heart, still faintly beating.',
      'He came for the chest, and found it guarded by Merlin\u2019s wards. So he sat down beside it to wait for the old man to die, and in the long centuries of waiting he forgot what he had wanted it for. Now the cyan soul-fire that burns in his eye sockets is the same colour as the chest\u2019s light, and he cannot tell any more whether he guards it, or it guards him.',
      'He does not hate Wren Ashgrove. He recognises her. She is the last of a long line that began with him, and he intends to show her, very patiently and very thoroughly, exactly what Merlin\u2019s favourite students become.',
    ],
  },
];
