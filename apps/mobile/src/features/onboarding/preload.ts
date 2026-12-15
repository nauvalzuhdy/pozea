// Fetches the artwork of the next onboarding screens while the user is still on the first one.

import { Image } from 'react-native';

import { onboardingAssets } from './assets';

/**
 * Only matters in development, where require()d images are downloaded from the dev server.
 * In a release build they are inside the app, so there is nothing to fetch.
 */
export function preloadNextScreens(): void {
  const { guide, paywall, logo } = onboardingAssets;
  for (const { source } of [guide.background, guide.main, ...guide.thumbs, logo, paywall.hero]) {
    const uri = Image.resolveAssetSource(source)?.uri;
    // Best effort: if it fails, the screen loads the image itself.
    if (uri?.startsWith('http')) Image.prefetch(uri).catch(() => {});
  }
}
