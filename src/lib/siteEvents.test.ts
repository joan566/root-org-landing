import { describe, expect, it } from 'vitest'
import { siteSource } from './siteEvents'

describe('siteSource', () => {
  it.each([
    ['?de=instagram', '', 'INSTAGRAM'],
    ['?utm=x&de=QR', 'https://l.instagram.com/', 'QR'],
    ['', 'https://l.instagram.com/?u=x', 'INSTAGRAM'],
    ['', 'https://otro.example/instagram.com', 'OTHER'],
    ['', 'https://noinstagram.com/', 'OTHER'],
    ['?de=otra-cosa', '', 'OTHER'],
    ['', '', 'OTHER'],
  ])('%s from "%s" is %s', (search, referrer, source) => {
    expect(siteSource(search, referrer)).toBe(source)
  })
})
