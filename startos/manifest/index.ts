import { setupManifest } from '@start9labs/start-sdk'
import i18n from './i18n'

export const manifest = setupManifest({
  id: 'robosats',
  title: 'RoboSats',
  license: 'AGPL-3.0',
  packageRepo: 'https://github.com/Start9-Community/robosats-startos',
  upstreamRepo: 'https://github.com/RoboSats/robosats',
  marketingUrl: 'https://learn.robosats.com/',
  donationUrl: 'https://learn.robosats.com/contribute/donate/',
  description: i18n.description,
  volumes: ['main'],
  images: {
    robosats: {
      source: {
        dockerTag:
          'recksato/robosats-client:v0.8.9-alpha@sha256:f6b86eeacdc4349f660a68c88266f7581c603f0e232f129fffbfa00e64756c3e',
      },
      arch: ['x86_64', 'aarch64'],
    },
  },
})
