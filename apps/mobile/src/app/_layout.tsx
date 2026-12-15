import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

import { I18nProvider } from '@/core/i18n';
import { colors } from '@/core/theme';
import { OnboardingProvider, useOnboarding } from '@/features/onboarding/state';

// The splash screen stays up until the first screen has its images (see app/onboarding/index.tsx).
SplashScreen.preventAutoHideAsync();

/** Longest time the splash screen waits for images, e.g. on a slow dev tunnel. */
const SPLASH_TIMEOUT_MS = 3000;

export default function RootLayout() {
  return (
    <I18nProvider>
      <OnboardingProvider>
        <StatusBar style="light" />
        <RootStack />
      </OnboardingProvider>
    </I18nProvider>
  );
}

/** New users only see onboarding; once it is finished or skipped, the rest of the app opens. */
function RootStack() {
  const { done } = useOnboarding();

  useEffect(() => {
    // Home has no images to wait for.
    const timer = setTimeout(() => SplashScreen.hide(), done ? 0 : SPLASH_TIMEOUT_MS);
    return () => clearTimeout(timer);
  }, [done]);

  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colors.navy },
        headerTintColor: colors.textOnNavy,
        headerShadowVisible: false,
        contentStyle: { backgroundColor: colors.navy },
      }}
    >
      <Stack.Protected guard={!done}>
        <Stack.Screen name="onboarding" options={{ headerShown: false }} />
      </Stack.Protected>
      <Stack.Protected guard={done}>
        <Stack.Screen name="index" options={{ title: 'Pozea' }} />
        <Stack.Screen name="setup" options={{ title: 'Mau foto apa?' }} />
        <Stack.Screen name="poses/index" options={{ title: 'Pilih pose' }} />
        <Stack.Screen name="poses/[id]" options={{ title: 'Detail pose' }} />
        <Stack.Screen name="camera/[poseId]" options={{ headerShown: false }} />
        <Stack.Screen name="result/[captureId]" options={{ title: 'Hasil' }} />
        <Stack.Screen name="settings" options={{ title: 'Pengaturan' }} />
      </Stack.Protected>
    </Stack>
  );
}
