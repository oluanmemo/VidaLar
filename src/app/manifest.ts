import type { MetadataRoute } from 'next'
import { siteName, defaultMetadataDescription } from '@/lib/metadata'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteName,
    short_name: 'VidaLar',
    description: defaultMetadataDescription,
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#237b89', // Brand teal color from globals.css
    icons: [
      {
        src: '/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon',
      },
    ],
  }
}
