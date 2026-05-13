import React, { useCallback, useState } from 'react';
import {
  Alert,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RemoteCommand, RootStackParamList } from '../types';
import { useRemoteStore } from '../store/useRemoteStore';
import { useIR } from '../hooks/useIR';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY, SHADOWS } from '../theme/theme';
import RemoteButton from '../components/RemoteButton';

type Props = NativeStackScreenProps<RootStackParamList, 'TestIR'>;

const TEST_BUTTONS: Array<{ cmd: RemoteCommand; label: string; icon: string }> = [
  { cmd: 'POWER',        label: 'Power',      icon: '⏻' },
  { cmd: 'VOLUME_UP',    label: 'Vol +',      icon: '🔊' },
  { cmd: 'VOLUME_DOWN',  label: 'Vol -',      icon: '🔉' },
  { cmd: 'MUTE',         label: 'Mute',       icon: '🔇' },
  { cmd: 'CHANNEL_UP',   label: 'CH +',       icon: '⬆' },
  { cmd: 'CHANNEL_DOWN', label: 'CH -',       icon: '⬇' },
  { cmd: 'OK',           label: 'OK',         icon: '✓' },
  { cmd: 'HOME',         label: 'Home',       icon: '⌂' },
  { cmd: 'MENU',         label: 'Menu',       icon: '☰' },
  { cmd: 'BACK',         label: 'Back',       icon: '←' },
];

const TestIRScreen: React.FC<Props> = ({ navigation, route }) => {
  const { remoteId } = route.params;
  const { remotes } = useRemoteStore();
  const { hasIr, isSending, sendCommand } = useIR();
  const [lastCmd, setLastCmd] = useState<string | null>(null);
  const [log, setLog] = useState<string[]>([]);

  const remote = remotes.find(r => r.id === remoteId);

  const handleTest = useCallback(
    async (cmd: RemoteCommand, label: string) => {
      if (!remote) return;
      const ok = await sendCommand(remote, cmd);
      const entry = `${ok ? '✅' : '❌'} ${label} — ${new Date().toLocaleTimeString()}`;
      setLastCmd(entry);
      setLog(prev => [entry, ...prev].slice(0, 20));
    },
    [remote, sendCommand],
  );

  if (!remote) {
    return (
      <View style={styles.container}>
        <Text style={styles.error}>Télécommande introuvable</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />

      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <View>
          <Text style={styles.headerTitle}>Test IR — {remote.name}</Text>
          <Text style={[styles.irStatus, { color: hasIr ? COLORS.success : COLORS.error }]}>
            {hasIr === null ? '⏳ Vérification...' : hasIr ? '✅ Émetteur IR disponible' : '❌ Pas d\'émetteur IR'}
          </Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        {!hasIr && (
          <View style={styles.noIrBanner}>
            <Text style={styles.noIrText}>
              ⚠️ Votre téléphone ne possède pas d'émetteur IR. Le test ne fonctionnera pas.
            </Text>
          </View>
        )}

        {lastCmd && (
          <View style={styles.lastCmd}>
            <Text style={styles.lastCmdText}>{lastCmd}</Text>
          </View>
        )}

        <Text style={styles.sectionTitle}>Commandes de test</Text>
        <View style={styles.grid}>
          {TEST_BUTTONS.map(btn => (
            <TouchableOpacity
              key={btn.cmd}
              style={[styles.testBtn, isSending && styles.testBtnDisabled]}
              onPress={() => handleTest(btn.cmd, btn.label)}
              disabled={isSending}>
              <Text style={styles.testBtnIcon}>{btn.icon}</Text>
              <Text style={styles.testBtnLabel}>{btn.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {log.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>Journal</Text>
            <View style={styles.logContainer}>
              {log.map((entry, i) => (
                <Text key={i} style={styles.logEntry}>{entry}</Text>
              ))}
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.xl,
    paddingBottom: SPACING.md,
    gap: SPACING.md,
  },
  backBtn: {
    width: 40, height: 40,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.surfaceVariant,
    alignItems: 'center', justifyContent: 'center',
  },
  backIcon: { color: COLORS.onBackground, fontSize: 20 },
  headerTitle: { color: COLORS.onBackground, fontSize: TYPOGRAPHY.size.lg, fontWeight: TYPOGRAPHY.weight.bold },
  irStatus: { fontSize: TYPOGRAPHY.size.sm, marginTop: 2 },
  scroll: { padding: SPACING.lg },
  noIrBanner: {
    backgroundColor: COLORS.error + '22',
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.error + '44',
  },
  noIrText: { color: COLORS.error, fontSize: TYPOGRAPHY.size.sm },
  lastCmd: {
    backgroundColor: COLORS.surfaceVariant,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.lg,
  },
  lastCmdText: { color: COLORS.onBackground, fontSize: TYPOGRAPHY.size.md },
  sectionTitle: {
    color: COLORS.onSurfaceVariant,
    fontSize: TYPOGRAPHY.size.sm,
    fontWeight: TYPOGRAPHY.weight.bold,
    letterSpacing: 1,
    marginBottom: SPACING.md,
    marginTop: SPACING.lg,
  },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  testBtn: {
    width: '30%',
    backgroundColor: COLORS.surfaceVariant,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.outlineVariant,
  },
  testBtnDisabled: { opacity: 0.5 },
  testBtnIcon: { fontSize: 24, marginBottom: 4 },
  testBtnLabel: { color: COLORS.onSurface, fontSize: TYPOGRAPHY.size.xs },
  logContainer: {
    backgroundColor: COLORS.surfaceCard,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    gap: SPACING.xs,
  },
  logEntry: { color: COLORS.onSurface, fontSize: TYPOGRAPHY.size.sm, fontFamily: 'monospace' },
  error: { color: COLORS.error, textAlign: 'center', marginTop: 100, fontSize: TYPOGRAPHY.size.lg },
});

export default TestIRScreen;
