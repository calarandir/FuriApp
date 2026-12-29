import Constants from 'expo-constants';
import * as Linking from 'expo-linking';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet } from 'react-native';

import { Spacing } from '@/constants/theme';
import { isVersionNewer } from '@/utils/version';
import { ThemedText } from './themed-text';
import { ThemedView } from './themed-view';

type GitHubRelease = {
  tag_name?: string;
  html_url?: string;
  assets?: Array<{
    name?: string;
    browser_download_url?: string;
  }>;
};

type AvailableUpdate = {
  version: string;
  downloadUrl: string;
};

const LATEST_RELEASE_URL =
  'https://api.github.com/repos/calarandir/FuriApp/releases/latest';

export function UpdateNotice() {
  const [update, setUpdate] = useState<AvailableUpdate | null>(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    if (process.env.EXPO_OS !== 'android') {
      setChecking(false);
      return;
    }

    let active = true;
    const currentVersion = Constants.expoConfig?.version ?? '0.0.0';

    async function checkForUpdate() {
      try {
        const response = await fetch(LATEST_RELEASE_URL, {
          headers: { Accept: 'application/vnd.github+json' },
        });
        if (!response.ok) return;

        const release = (await response.json()) as GitHubRelease;
        const version = release.tag_name?.replace(/^v/i, '');
        const apk = release.assets?.find((asset) =>
          asset.name?.toLowerCase().endsWith('.apk'),
        );

        if (
          active &&
          version &&
          apk?.browser_download_url &&
          isVersionNewer(version, currentVersion)
        ) {
          setUpdate({ version, downloadUrl: apk.browser_download_url });
        }
      } catch {
        // Update checks are best-effort; the app remains usable offline.
      } finally {
        if (active) setChecking(false);
      }
    }

    void checkForUpdate();
    return () => {
      active = false;
    };
  }, []);

  if (checking || !update) return null;

  return (
    <ThemedView type="backgroundElement" style={styles.container}>
      <ThemedText type="subtitle" style={styles.title}>
        Update verfügbar
      </ThemedText>
      <ThemedText type="small">
        FuriApp {update.version} ist verfügbar. Deine installierte Version ist
        weiterhin nutzbar.
      </ThemedText>
      <Pressable
        accessibilityRole="button"
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}
        onPress={() => {
          void Linking.openURL(update.downloadUrl);
        }}>
        <ThemedText style={styles.buttonText}>Update herunterladen</ThemedText>
      </Pressable>
      <ThemedText type="small">
        Android öffnet den Download. Bestätige anschließend die Installation;
        gegebenenfalls musst du deinem Browser die Installation unbekannter Apps erlauben.
      </ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    alignSelf: 'stretch',
    padding: Spacing.three,
    borderRadius: Spacing.four,
    gap: Spacing.two,
  },
  title: {
    fontSize: 20,
    lineHeight: 26,
  },
  button: {
    alignSelf: 'flex-start',
    backgroundColor: '#208AEF',
    borderRadius: Spacing.three,
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.two,
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.75,
  },
});
