/** A short, silent recording of the real app. Files go in public/clips/. */
export type Clip = { src: string; poster: string }

/** Hero clip (16:9). `null` shows the mockup of the sale and its alert instead. */
export const heroClip: Clip | null = null
