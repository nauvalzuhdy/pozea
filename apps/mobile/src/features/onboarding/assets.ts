// Every image used by onboarding and the paywall, in one place. Files live in assets/onboarding/;
// to swap artwork, replace the file or change the require() path here. Files are WebP, sized for the
// space they fill on a 3x phone; the full-size originals are in design/onboarding-originals/.

import type { ImageSourcePropType } from 'react-native';

export interface OnboardingImage {
  source: ImageSourcePropType;
  /** Width / height of the file, for layouts that show the whole image. */
  aspectRatio?: number;
}

export const onboardingAssets = {
  welcome: {
    /** Three pose cards, left / centre / right (order follows design/01-get-started.png). */
    cards: [
      { source: require('../../../assets/onboarding/card1_getstarted.webp') }, // man on a bench
      { source: require('../../../assets/onboarding/card3_getstarted.webp') }, // woman standing, bag
      { source: require('../../../assets/onboarding/card2_getstarted.webp') }, // couple sitting
    ] satisfies OnboardingImage[],
  },
  guide: {
    /** Large photo; the glowing outline and frame are part of the image. */
    main: { source: require('../../../assets/onboarding/pose1.webp') } satisfies OnboardingImage,
    /** pose1, already blurred: blurring at runtime delays the image on Android. */
    background: { source: require('../../../assets/onboarding/guide-background.webp') } satisfies OnboardingImage,
    /** Three small examples on the right, top to bottom. */
    thumbs: [
      { source: require('../../../assets/onboarding/pose3.webp') }, // mirror selfie
      { source: require('../../../assets/onboarding/pose2.webp') }, // hand in hair, sitting
      { source: require('../../../assets/onboarding/pose4.webp') }, // hand on hip
    ] satisfies OnboardingImage[],
  },
  paywall: {
    /** Full hero artwork: logo, PRO badge, camera, laurels and headline text are in the image. */
    hero: {
      source: require('../../../assets/onboarding/pricing-image.webp'),
      aspectRatio: 1536 / 1024,
    } satisfies OnboardingImage,
  },
  /** Small app mark next to "Pozea" in the headers. */
  logo: { source: require('../../../assets/onboarding/logo.webp') } satisfies OnboardingImage,
} as const;
