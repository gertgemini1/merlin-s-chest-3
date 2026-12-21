import type { CardId } from './data';

/** Painted art for each card. */
export const CARD_ART: Record<string, string> = {
  strike: 'https://images.fillout.com/962096/myr7im9ire/generated-images/xASpb7EziPxmix4bHHZo4W/img_qhDHklCbA1-W2BQ-.jpg',
  cleave: 'https://images.fillout.com/962096/myr7im9ire/generated-images/o2QUhDqjfVDBLbDcbm5L9f/img_9Mc1krSABP7AK4Ri.jpg',
  ember: 'https://images.fillout.com/962096/myr7im9ire/generated-images/tP1EMYjyFMecoFxydu9Rg9/img_I8HGES9orfA3I2Ei.jpg',
  shieldwall: 'https://images.fillout.com/962096/myr7im9ire/generated-images/jv1HH2u7yUuHYAqAqpBfsk/img_m7Wn-PX2KDLfabqF.jpg',
  aegis: 'https://images.fillout.com/962096/myr7im9ire/generated-images/v1vEg6wrWnqD8tQNs1DfRZ/img_1jDicm0hNHPh79Vw.jpg',
  riposte: 'https://images.fillout.com/962096/myr7im9ire/generated-images/mGAqcDYk4zNpg7PFJzFt7H/img_t06oMUKomrRuRaPE.jpg',
  moonwell: 'https://images.fillout.com/962096/myr7im9ire/generated-images/qRaXdn23X4cEC1LjtbkqG3/img_BiWR-yYOZ4WN5i2D.jpg',
  insight: 'https://images.fillout.com/962096/myr7im9ire/generated-images/1QJG2a1G8EKDNPTsWuYvsj/img_pb31uTfkIQ0B6ciy.jpg',
  thunder: 'https://images.fillout.com/962096/myr7im9ire/generated-images/vU3waZ4GiU6MPdvPDypAy6/img_39DkM5JxAjYrbz-E.jpg',
  soulfire: 'https://images.fillout.com/962096/myr7im9ire/generated-images/h7Z9WAK9JgT4kw6etBnSmw/img_XvHVVAqu1gR1XM6C.jpg',
  twinfangs: 'https://images.fillout.com/962096/myr7im9ire/generated-images/xbSdKqLufjSC5kkBue1ze2/img_Srl0TE7cyrlCQuv_.jpg',
  bloodletter: 'https://images.fillout.com/962096/myr7im9ire/generated-images/bo7BcipXkWgGgH9V8KXh2H/img_EJ0NO3PTknZsTU8X.jpg',
  executioner: 'https://images.fillout.com/962096/myr7im9ire/generated-images/htxQGYizgYrTDRP58gS7VZ/img_GXL8vA2EeUwgussm.jpg',
  reckless: 'https://images.fillout.com/962096/myr7im9ire/generated-images/gMo6gTjByYchkZhtpk21Md/img__oINrgAbN7JM68eI.jpg',
  ironbash: 'https://images.fillout.com/962096/myr7im9ire/generated-images/tHJrgvEcZUdQr2cCpiDcnv/img_oylsjPyiZ-GNI-dd.jpg',
  whirling: 'https://images.fillout.com/962096/myr7im9ire/generated-images/qnVe37kEssnqPvetwhxwKR/img_68Xw5b0B8WyJ5Cdr.jpg',
  sunder: 'https://images.fillout.com/962096/myr7im9ire/generated-images/jRVyq7hENgCGihxYssw2JF/img_l7s_5K3-BEPUuFcQ.jpg',
  cripple: 'https://images.fillout.com/962096/myr7im9ire/generated-images/deo2Noe14jFMGdgC8JLCEN/img_7Vwnvigxe-LCdTFO.jpg',
  warcry: 'https://images.fillout.com/962096/myr7im9ire/generated-images/qztWqAPkwwjaoBFvFvNnod/img_Qkqy_6KJSKFZua6q.jpg',
  pommel: 'https://images.fillout.com/962096/myr7im9ire/generated-images/sLH2UotbxCikokAW3s7V4Z/img_fuMegeIFv3XtuD-r.jpg',
  dragonfang: 'https://images.fillout.com/962096/myr7im9ire/generated-images/bJueumM9oPuAZ1pM7Jag4T/img_BIH6p7OHc4gBQOgs.jpg',
  searinglance: 'https://images.fillout.com/962096/myr7im9ire/generated-images/9KdyXfRx5xopVhsoGE4nwi/img_dr8DNrWktbR3PnKt.jpg',
  quickdraw: 'https://images.fillout.com/962096/myr7im9ire/generated-images/uFBszzfhYMz92rvZw1UzhP/img_S1cQ2hbZIPb4h-WE.jpg',
  berserk: 'https://images.fillout.com/962096/myr7im9ire/generated-images/wNjFw6PjCPkexz92kzTb4F/img_ezPb_M6UITBbSd_k.jpg',
  thousandcuts: 'https://images.fillout.com/962096/myr7im9ire/generated-images/2z8m8RChCiLRZMfhok3JLS/img_PYPOXkIanZChcl3R.jpg',
  headsman: 'https://images.fillout.com/962096/myr7im9ire/generated-images/uQdjnR5kw1ccm75PGvgv9M/img_NNYAJ-STPQA_Lsj7.jpg',
  shadowstep: 'https://images.fillout.com/962096/myr7im9ire/generated-images/2u14hMBpiKSC19vpdA3aiu/img_PA42osT_J64B5vZ2.jpg',
  bulwark: 'https://images.fillout.com/962096/myr7im9ire/generated-images/j3mA9X7H9kMqrPU7aeXpzn/img_5B968oGypHnguVvA.jpg',
  ironskin: 'https://images.fillout.com/962096/myr7im9ire/generated-images/2YUCDei9X8PatuB5zW5tR4/img_ay99V7d6JDnq7ZDW.jpg',
  bramblemail: 'https://images.fillout.com/962096/myr7im9ire/generated-images/apTxFnjAa4hAvpyvXPCe7V/img_M07_3DZdS7vJ8KWE.jpg',
  parry: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/5NaB7MYTAJR9Pc9F99xaMB/img_EcA8ARKq5hIIsGDB.jpg',
  holyward: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/isgnaVKTfu6Kdt6zXMySq8/img_xd7vwSb5bVkiM5Yx.jpg',
  stoneform: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/kL66q4dqg3TFHPmXbxVbjo/img_bBAeu3Ov0Sjd7ZhO.jpg',
  deflect: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/7m1Ri9jxgrHxfYr55AgTJp/img_imHtZPHMLMaT0zTt.jpg',
  shieldbash: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/iJfQMN69r2nfaiLmbiZRPM/img_tzzL12GZD7zQ6ImP.jpg',
  trance: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/sZFBBDT5MwLAMZzUBRJQrk/img_fyUs6W06SXlVeZyF.jpg',
  unbreakable: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/vg8g9AEvCkjmD1xtvEnrCH/img_26LxVce0dYno11BX.jpg',
  mirrorguard: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/7h6V7r7NQuNLhC87G2SXgd/img_jtcGHRfF6sKUJ1jQ.jpg',
  fortify: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/3Uu7AweVUTH8gbfmthre5F/img_op-gaTA1OzsHQvaK.jpg',
  guardianangel: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/jg5F2PwTzapqnptcJXbCv2/img_UcVwTILAsxTJDYkm.jpg',
  laststand: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/oS1MFkZJDvdhfgPapCfFcP/img_WhOKDOcCUmqpBmdi.jpg',
  templar: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/nd1AfHMmV5FpdC8uFV3tCv/img_4_2fMbRPxLQwlo_C.jpg',
  frostlance: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/4X4BtWKuFmyCF4MNKyebHz/img_gIvc07gF8Wu6KAoh.jpg',
  blizzard: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/j7aQNnXqeveJSUcq82h8oW/img_6wdBa2bAhsbVfyZD.jpg',
  chainlightning: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/m2DgmYC1Bx7NW2cXyVVz3d/img_5DYXKVg9c5v_Mkwp.jpg',
  inferno: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/eTPxNooQgujNPQKfartP95/img_SrpfbyMFrVFSrA1L.jpg',
  pyroclasm: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/pNQHoYLiPmrWfRNkN8E4aX/img_5poS56REWsIOggmY.jpg',
  wildfire: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/8EmjgzZj9uUhk3ijGBnpoh/img_A6ZjdRgBcwR84ETY.jpg',
  manasurge: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/jhpXnVg6ih6Ly6bub48AFU/img_sE9L3lQMRnBk0CUd.jpg',
  arcanemissiles: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/dkp91jYs5DUoGNaEVcE3VB/img_X8pjy6xQAFRyynpN.jpg',
  timewarp: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/btjNw6mr9Hdzz5zwA9jGWB/img_fE5DlaNvfdMQtzZv.jpg',
  healingrain: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/9LWWJD7nJxr9xVxXMf3rmn/img_JnfpkwKvZexQP-Tn.jpg',
  rejuvenation: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/kTFuKwSMGDG5gxokt1WGi9/img_m6RPSGqmoPzYwEvD.jpg',
  vampirictouch: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/dcTswLrtmnb4dnKBNgkMr6/img_miew9RMlFwxBRkxu.jpg',
  hex: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/7yQNNPBpGjVYeg6nvN4yFa/img_1IlpkLi3cAOJYP9p.jpg',
  starfall: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/gc3y32mPn2AuDsaBkLFQ94/img_SLrU-l8zsLQn7L3U.jpg',
  scry: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/t9doE1eT6RzRT89sNKz68a/img_dsQaGlz0xWcrzUIg.jpg',
  meteor: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/vttnikZ9KLGhuJN2LyiddN/img_F1h79XwCJw-S9H4J.jpg',
  phoenix: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/4kaJ8kzk4bkbUkzW46rHH5/img_52VkgDutgEN-eLUZ.jpg',
  voidrift: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/owuekf7qwaskGPjgeTFg3x/img_Nt8j6xeQ9NX9uF2Q.jpg',
};

/** Any future card without its own painting borrows the closest existing one. */
export const ART_FALLBACK: Record<string, string> = {};

export const cardArtUrl = (id: CardId) => CARD_ART[id] ?? CARD_ART[ART_FALLBACK[id]] ?? CARD_ART.strike;

export const CardArt = ({ id }: { id: CardId }) => (
  <img src={cardArtUrl(id)} alt="" className="h-full w-full object-cover" draggable={false} loading="lazy" />
);

/* -------- Icons -------- */
export const SwordIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M19 2l3 1-1 3-10 10-2-2L19 2zM6 13l5 5-1.5 1.5-1.8-1.1L5 21.1 2.9 19 5.6 16.3 4.5 14.5 6 13z" /></svg>
);
export const ShieldIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M12 2l8 3v6c0 5-3.4 9.4-8 11-4.6-1.6-8-6-8-11V5l8-3z" /></svg>
);
export const HeartIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.5 1.1 5.3 3 1.8-1.9 3.2-3 5.3-3 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z" /></svg>
);
export const FlameIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M12 2c3 4 7 6 6 12-.6 4-3.4 7-6 7s-5.4-3-6-7c-.5-3.5 1.5-5 2.5-7 .5 2 1.5 3 2.5 3 0-3-1-5 1-8z" /></svg>
);
