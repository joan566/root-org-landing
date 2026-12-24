type ClipFile = { src: string; poster: string }

/**
 * A short, silent recording of the real app, in its light and dark themes. Files go in public/clips/.
 * Both files share the timing: `steps`, the second at which each of its captions starts, and `length`,
 * how long the clip lasts.
 */
export type Clip = { light: ClipFile; dark: ClipFile; steps: number[]; length: number }

/** `wide` (16:9) is the app on a computer; `tall` (390:600), on a phone, where the wide one is too small. */
export type ResponsiveClip = { wide: Clip; tall: Clip }

export type ScreenShot = Record<'wide' | 'tall', { light: string; dark: string }>

/** name.mp4, name-celular.mp4 and both with -oscura, each with its first frame as .jpg. */
const file = (name: string): ClipFile => ({
  src: `/clips/${name}.mp4`,
  poster: `/clips/${name}.jpg`,
})
const clip = (name: string, steps: number[], length: number): Clip => ({
  light: file(name),
  dark: file(`${name}-oscura`),
  steps,
  length,
})

/** Its captions are `hero.steps`. `null` shows the mockup instead. */
export const heroClip: ResponsiveClip | null = {
  wide: clip('portada', [0, 4.6, 8], 13.3),
  tall: clip('portada-celular', [0, 5, 8.2], 12.7),
}

/** One clip for both screens: same steps, same timing. */
const both = (name: string, steps: number[], length: number): ResponsiveClip => ({
  wide: clip(name, steps, length),
  tall: clip(`${name}-celular`, steps, length),
})

/** The clips of "What it does", by tab. Their captions are `features.tabs.<tab>.steps`. */
export const featureClips = {
  importing: both('excel', [0, 4.2, 7.8], 11.8),
  inventory: both('traslado', [0, 5.2, 10.2], 13.8),
  sales: both('cotizacion', [0, 2.8, 9.3], 13.9),
}

/** The alerts screen, as it ends the hero clip. */
export const alertsShot: ScreenShot = {
  wide: { light: '/clips/avisos.jpg', dark: '/clips/avisos-oscura.jpg' },
  tall: { light: '/clips/avisos-celular.jpg', dark: '/clips/avisos-celular-oscura.jpg' },
}
