import { cn } from '@project/components/lib/utils';

/** Painted relic icons — photoreal renders on black, blended so the black falls away on the dark UI. */
export const RELICS = {
  scroll: 'https://images.fillout.com/962167/5uyzbycpj7/generated-images/1LtoMP5dJaT4VcVhgnu6TM/img_VMp7XLEX3bha06Hy.jpg',
  book: 'https://images.fillout.com/962167/5uyzbycpj7/generated-images/5yiSg7ExCoDUGwd8VfeLWT/img_LpY4nl6174kp30bw.jpg',
  key: 'https://images.fillout.com/962167/5uyzbycpj7/generated-images/uyjYwEm5jwhfehdtDpdpuc/img_J_b46Mw4oqZ1hJO5.jpg',
  door: 'https://images.fillout.com/962167/5uyzbycpj7/generated-images/sBvUudrU2n4ros7KUnQhDY/img_hNLOZ80gcGfZsqYB.jpg',
  orb: 'https://images.fillout.com/962167/5uyzbycpj7/generated-images/mQwDYj8w9Toa5mgNFx3cmf/img_vdOx4lWRvlNaFiYW.jpg',
  swords: 'https://images.fillout.com/962167/5uyzbycpj7/generated-images/qNQ3YR4RS5vs5ZnMjRmndp/img_ewnDoL6Xp0M2Sv3B.jpg',
  cards: 'https://images.fillout.com/962167/5uyzbycpj7/generated-images/bTfomCTp1Wdr2c42pXm7wY/img_WluSK04hKWy70DKf.jpg',
  crystal: 'https://images.fillout.com/962167/5uyzbycpj7/generated-images/oskBMhq5hZt8NShHX4kAgS/img_0Vx7xBueltmsfTiJ.jpg',
  letter: 'https://images.fillout.com/962167/5uyzbycpj7/generated-images/4gX9g7xDBAU2eSLLyjCf9G/img_bnV722v9BrfQCPA_.jpg',
  potion: 'https://images.fillout.com/962167/5uyzbycpj7/generated-images/5tJBfLtyUvrPJWmESjSg6r/img_Qgq7CaeM0sh01DlW.jpg',
  wand: 'https://images.fillout.com/962167/5uyzbycpj7/generated-images/vXFwMFiVWYYaRLhwVnS5gq/img_ZOQvgDhSW5QO1mXx.jpg',
  hourglass: 'https://images.fillout.com/962167/5uyzbycpj7/generated-images/9sJiov6GuB4a1XUr6qeNfS/img_kV0K3IPx_Yy5g0hi.jpg',
} as const;

export type RelicName = keyof typeof RELICS;

export function Relic({ name, className }: { name: RelicName; className?: string }) {
  return <img src={RELICS[name]} alt="" aria-hidden draggable={false} className={cn('mc-relic h-6 w-6 shrink-0', className)} />;
}

/** Gilded flourish used to frame headings. */
export function Flourish({ className, flip }: { className?: string; flip?: boolean }) {
  return (
    <svg viewBox="0 0 220 24" className={cn('mc-flourish h-5 w-40 sm:w-56', flip && '-scale-x-100', className)} aria-hidden>
      <defs>
        <linearGradient id="mcfl" x1="0" x2="1">
          <stop offset="0" stopColor="#d4af37" stopOpacity="0" />
          <stop offset="0.6" stopColor="#e9c95a" />
          <stop offset="1" stopColor="#fff3c4" />
        </linearGradient>
      </defs>
      <path d="M2 12 H150 M150 12 C165 2 180 2 188 12 C180 22 165 22 150 12" stroke="url(#mcfl)" strokeWidth="1.4" fill="none" />
      <path d="M120 12 C130 6 138 6 144 12 C138 18 130 18 120 12" stroke="url(#mcfl)" strokeWidth="1" fill="none" />
      <path d="M198 12 l8 -7 l8 7 l-8 7 z" fill="url(#mcfl)" />
      <circle cx="194" cy="12" r="1.8" fill="#fff3c4" />
    </svg>
  );
}

export function Ornament({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn('flex items-center justify-center gap-3', className)}>
      <Flourish className="w-12 sm:w-40" />
      {children}
      <Flourish flip className="w-12 sm:w-40" />
    </div>
  );
}
