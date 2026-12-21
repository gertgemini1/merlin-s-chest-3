import { ENEMIES, type EnemyId } from './enemies';
import { ENCOUNTER_SCENE, SceneImage } from './scenes';

const cls = 'h-full w-full object-cover';

export const PlayerPortrait = () => (
  <img src="https://images.fillout.com/962096/myr7im9ire/generated-images/asU8vuBV8LA6bGqgvrw3we/img_jTdOtQlDFtzWDtKA.jpg" alt="Merlin's Apprentice" className={cls} draggable={false} />
);

export const ChestArt = () => (
  <img src="https://images.fillout.com/962096/myr7im9ire/generated-images/mgZQcZbTsDFfr3zzLDNAkB/img_yKSDB4dPcQxL64jL.jpg" alt="Merlin's Chest" className="h-full w-full rounded-full object-cover [mask-image:radial-gradient(circle,black_45%,transparent_70%)]" draggable={false} />
);

/** Painted enemy portraits. Enemies not yet painted show a sigil over their act's scenery. */
export const ENEMY_ART: Partial<Record<EnemyId, string>> = {
  thornsprite: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/grFs68YrNRYu8ia3RxCA3i/img_-eT2lvEPHKvKSClO.jpg',
  briarwolf: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/8GCoiZUpVLQ7mknAW4917R/img_LU1tv2LIMmlWU4mR.jpg',
  treant: 'https://images.fillout.com/962167/5uyzbycpj7/generated-images/uGqctfnSWNuPnWMGC5YSbm/img_5Tfbky-EZCJf28s7.jpg',
  sporemother: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/u6n6kFv1bTZN7WSkgHcfVn/img_MpM2wng8Qu4SffQX.jpg',
  fenhag: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/2rYkxqMFcRAKrj6PfG8riN/img_585eDSeRaqkhxnob.jpg',
  mirtroll: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/nHZib9PsoNAYpBLcAnnHPb/img_16SCBhGDY3rJWIHH.jpg',
  dryad: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/qWW4JxrxTrogenXouc5dY4/img_w8QUyQMveF502HIS.jpg',
  brambleknight: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/kXpPnrug3h7SqdKpLSfXbG/img_WyNf-j4Vu4XS9Xg3.jpg',
  ravens: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/pw1UqPtEd336Pi51aiyska/img_-aoHeyh8loZTFblL.jpg',
  woodcutter: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/msEvUyEtnsG7gVx4aiUtjP/img_EL9j7i1QmwifwPG2.jpg',
  bonedrake: 'https://images.fillout.com/962167/5uyzbycpj7/generated-images/9rZhkFzpkeAP77mnbtj5ku/img_gMz8TmidzeC8d6H8.jpg',
  deathknight: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/ebFHszho3dnc2VebjcX9FC/img_lckzHcsNtqg0BIbc.jpg',
  lichacolyte: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/ifXZrKqWzCtrgFxSipTA93/img__XATqUATaAWdENAA.jpg',
  gargoyle: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/sMRSg5D71fM8uNcuFJJodg/img_2ZRKZARSgzRqVJIG.jpg',
  reaper: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/9p5qq6R1F14qMvqho67gc7/img_MKzV-0bDMdZgffuX.jpg',
  dragoncultist: 'https://images.fillout.com/962167/5uyzbycpj7/generated-images/1AJB7vrW7DgUAiKFov4zCp/img_KaDdlq8FTjpTZW2s.jpg',
  assassin: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/jvF4NEUFuq6NFJiMe7mTAa/img_6yC9KpPrPuVb8wEh.jpg',
  colossus: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/d9b24V9LWZEPK1aRzmLTjN/img_DAww2srP4R242j-F.jpg',
  wyrmling: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/tdZFMbHuSvWSCeDNtJ1jZu/img_f5vE9xS2H60adUwK.jpg',
  inquisitor: 'https://images.fillout.com/962167/5uyzbycpj7/generated-images/foExFcEQtnzmiFXABX4sQp/img_d_jwPa8h3w1wSvtA.jpg',
  skeleton: 'https://images.fillout.com/962167/5uyzbycpj7/generated-images/hHLzaiEUe3JpMDnxwWzmrC/img_HA-pUGcZl7JPFq6S.jpg',
  ratswarm: 'https://images.fillout.com/962167/5uyzbycpj7/generated-images/uio8hk3NzAY8GN6LowBRVZ/img_4c9qPa89XJ26PJqj.jpg',
  graverobber: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/k5TMWHazDAqyLPhw8W64hu/img_hFjjx0qWb6-vC6cG.jpg',
  banshee: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/6NeJYEcTsoJPrDQxiXXGGn/img_Dg7H7fK1zxGBy-9t.jpg',
  plaguebearer: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/xjAXTNCVSpXWs29t8NQCK1/img_WrpNu1YXfUr1dYuX.jpg',
  bonegolem: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/kGffAeNFFK1FfQsEDNGuPK/img_wWIc65nQ5fqmRu8v.jpg',
  wraith: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/9iMU2T5YqYZtZMbWciEGmJ/img_sLa91hB175lpy55V.jpg',
  acolyte: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/fiW4eC2XGSqc8b1QthE76M/img_DjW3heJ1NHyj9933.jpg',
  ghoulhound: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/rauLz7WWPoVvxUhzV2MZZe/img_VOMww0B4T8agFxGz.jpg',
  tombspider: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/hv96BGisR6P37HM9igyv4A/img_4S7d6UM0geJw3Q3S.jpg',
  ghoul: 'https://images.fillout.com/962096/myr7im9ire/generated-images/buj2apKWpGdZmtGuXnPbBi/img_vgEPurba0RF5JsjN.jpg',
  witch: 'https://images.fillout.com/962096/myr7im9ire/generated-images/4rAZR2dixiz24YervRyHCz/img_mVuCbsEmyWfrubqB.jpg',
  lich: 'https://images.fillout.com/962096/myr7im9ire/generated-images/nr3gAWEJ2P33EK23HKM2BX/img_RbVVmcv_xw3zTwnC.jpg',
};

export function EnemyPortrait({ id }: { id: EnemyId }) {
  const url = ENEMY_ART[id];
  const def = ENEMIES[id];
  if (url) return <img src={url} alt={def?.name ?? ''} className={cls} draggable={false} />;
  return (
    <div className="relative h-full w-full overflow-hidden bg-black">
      <SceneImage scene={ENCOUNTER_SCENE[def?.act ?? 0]} className="scale-150 opacity-60 blur-[1px]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(0,240,255,0.25),rgba(0,0,0,0.85)_70%)]" />
      <div className="absolute inset-0 grid place-items-center font-display text-[2.2em] font-black text-accent" style={{ textShadow: '0 0 18px #00f0ff' }}>
        {def?.name.replace(/^The /, '').charAt(0)}
      </div>
    </div>
  );
}
