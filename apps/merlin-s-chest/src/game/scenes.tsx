import type { FxName } from './useGame';
import type { Chapter } from './lore';

const sceneCls = 'absolute inset-0 h-full w-full object-cover';

/** Painted full-screen scenes, used behind the story, the title and each encounter. */
export function SceneImage({ scene, className = '' }: { scene: Chapter['scene']; className?: string }) {
  const c = `${sceneCls} ${className}`;
  switch (scene) {
    case 'title':
      return <img src="https://images.fillout.com/962096/myr7im9ire/generated-images/9eSR4Du6RLkqgVBXjCKmqf/img_z14k9NkWPuhsgbXh.jpg" alt="Merlin's tower on the storm-lashed cliffs" className={c} draggable={false} />;
    case 'crypt':
      return <img src="https://images.fillout.com/962096/myr7im9ire/generated-images/aCPpMbBU6P1Gv11J7PmwD6/img_4hYEHGD-jCvakI2_.jpg" alt="The crypt gate" className={c} draggable={false} />;
    case 'briar':
      return <img src="https://images.fillout.com/962096/myr7im9ire/generated-images/aEeMB31UUNHggUEWD3vYd2/img_Vh2n_FP5JGY-WtJ9.jpg" alt="The Briar Wood" className={c} draggable={false} />;
    case 'tomb':
      return <img src="https://images.fillout.com/962096/myr7im9ire/generated-images/rU11eCjNVZXk3ia165mKfD/img_UuObs7CCP7D6jMSa.jpg" alt="The tomb of the Wyrm" className={c} draggable={false} />;
    case 'victory':
      return <img src="https://images.fillout.com/962096/myr7im9ire/generated-images/oc7DsgiEhpbPkoJWQVAtDL/img_XvnoHx3fG9meyfm-.jpg" alt="The chest opened in a flood of light" className={c} draggable={false} />;
    case 'defeat':
      return <img src="https://images.fillout.com/962096/myr7im9ire/generated-images/vfoLfoa7iHNcU2rfmneFVi/img_1lSp4zDhp71ArNeT.jpg" alt="A fallen staff in the dark" className={c} draggable={false} />;
  }
}

export const ENCOUNTER_SCENE: Chapter['scene'][] = ['crypt', 'briar', 'tomb'];

export const MerlinPortrait = () => (
  <img src="https://images.fillout.com/962096/myr7im9ire/generated-images/q4ujBwRy5XYk7tBw3Z5836/img_8EbYwDAfi99R6pe_.jpg" alt="Merlin" className="h-full w-full object-cover" draggable={false} />
);

const fxCls = 'h-full w-full object-contain mix-blend-screen';

/** Painted VFX on black, blended with "screen" so the black drops away. */
export function FxImage({ kind }: { kind: FxName }) {
  switch (kind) {
    case 'slash':
      return <img src="https://images.fillout.com/962096/myr7im9ire/generated-images/jytKRSUgEeprPBs5UemppU/img_4G7bzaxar9O2XDth.jpg" alt="" className={fxCls} draggable={false} />;
    case 'fire':
      return <img src="https://images.fillout.com/962096/myr7im9ire/generated-images/s9iRDQ699JvZYyTcaA8vR6/img_2jDTA23jXZeFr7XN.jpg" alt="" className={fxCls} draggable={false} />;
    case 'lightning':
      return <img src="https://images.fillout.com/962096/myr7im9ire/generated-images/pAr7mmPkNnb6xrffEsmLre/img_J07elqim38bwMgll.jpg" alt="" className={fxCls} draggable={false} />;
    case 'shield':
      return <img src="https://images.fillout.com/962096/myr7im9ire/generated-images/uLDu7qbvp6cN5n9pQ1R2Dq/img_1Am5Is_hVmtGlyD5.jpg" alt="" className={fxCls} draggable={false} />;
    case 'heal':
      return <img src="https://images.fillout.com/962096/myr7im9ire/generated-images/b5zaddVeyJvEuh7J11G1F2/img_4NPE5wKpimXnyMuG.jpg" alt="" className={fxCls} draggable={false} />;
    case 'claw':
      return <img src="https://images.fillout.com/962096/myr7im9ire/generated-images/a1u5x4zE7fDuEHQvyggPdU/img_KNcHK1h1bKcLwKKW.jpg" alt="" className={fxCls} draggable={false} />;
    case 'arcane':
    case 'insight':
      return <img src="https://images.fillout.com/962096/myr7im9ire/generated-images/2o7zfFAAa8RP2hUt3jqWW1/img_tXF74VWHAK03wfLK.jpg" alt="" className={fxCls} draggable={false} />;
  }
}
