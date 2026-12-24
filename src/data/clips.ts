type ClipFile = { src: string; poster: string }

/**
 * A short, silent recording of the real app, in its light and dark themes. Files go in public/clips/.
 * Both files share the timing: `steps`, the second at which each of `hero.steps` starts, and `length`,
 * how long the clip lasts.
 */
export type Clip = { light: ClipFile; dark: ClipFile; steps: number[]; length: number }

/**
 * Hero clip: `wide` (16:9, the app on a computer) and `tall` (390:600, the app on a phone), which
 * replaces it on phones, where the wide one is too small to read. `null` shows the mockup instead.
 */
export const heroClip: { wide: Clip; tall: Clip } | null = {
  wide: {
    light: { src: '/clips/portada.mp4', poster: '/clips/portada.jpg' },
    dark: { src: '/clips/portada-oscura.mp4', poster: '/clips/portada-oscura.jpg' },
    steps: [0, 4.6, 8],
    length: 13.3,
  },
  tall: {
    light: { src: '/clips/portada-celular.mp4', poster: '/clips/portada-celular.jpg' },
    dark: { src: '/clips/portada-celular-oscura.mp4', poster: '/clips/portada-celular-oscura.jpg' },
    steps: [0, 5, 8.2],
    length: 12.7,
  },
}
