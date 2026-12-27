import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Parupalli Sai Harshitha — Portfolio',
    short_name: 'Sai Harshitha',
    description:
      'Founder of THE ORBIT (theorbit.in). Building software, exploring technology, creating short-form edits, and competing in powerlifting.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0e0d0b',
    theme_color: '#C9A66B',
  }
}
