import React, { useCallback, useEffect, useState } from 'react';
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
import DirectionalPad from '../components/DirectionalPad';
import NumPad from '../components/NumPad';
import VolumeControl from '../components/VolumeControl';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

type Tab = 'main' | 'numpad' | 'media';

const HomeScreen: React.FC<Props> = ({ navigation, route }) => {
  const { remoteId } = route.params;
  const { remotes, toggleFavorite } = useRemoteStore();
  const { hasIr, isSending, sendCommand } = useIR();
  const [activeTab, setActiveTab] = useState<Tab>('main');
  const [feedback, setFeedback] = useState<string | null>(null);

  const remote = remotes.find(r => r.id === remoteId);

  useEffect(() => {
    if (!remote) navigation.goBack();
    if (hasIr === false) {
      Alert.alert(
        '⚠️ Pas d\'émetteur IR',
        'Votre téléphone ne possède pas d\'émetteur infrarouge.\nLes commandes IR ne fonctionneront pas.',
        [{ text: 'Compris', style: 'cancel' }],
      );
    }
  }, [hasIr, remote, navigation]);

  const handleCommand = useCallback(
    async (cmd: RemoteCommand) => {
      if (!remote) return;
      setFeedback(`→ ${cmd}`);
      await sendCommand(remote, cmd);
      setTimeout(() => setFeedback(null), 800);
    },
    [remote, sendCommand],
  );

  if (!remote) return null;

  const isCanalDecoder = remote.category === 'DECODER' && remote.brand.toLowerCase().includes('canal');

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />

      {/* ── Header ── */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.remoteName}>{remote.name}</Text>
          <Text style={styles.remoteBrand}>{remote.brand} · {remote.protocol}</Text>
        </View>
        <View style={styles.headerActions}>
          <TouchableOpacity onPress={() => toggleFavorite(remote.id)} style={styles.iconBtn}>
            <Text style={styles.iconBtnText}>{remote.isFavorite ? '⭐' : '☆'}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => navigation.navigate('TestIR', { remoteId: remote.id })}
            style={styles.iconBtn}>
            <Text style={styles.iconBtnText}>🔬</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* ── IR Status ── */}
      {hasIr !== null && (
        <View style={[styles.irBadge, { backgroundColor: hasIr ? COLORS.success + '22' : COLORS.error + '22' }]}>
          <Text style={{ color: hasIr ? COLORS.success : COLORS.error, fontSize: TYPOGRAPHY.size.xs }}>
            {hasIr ? '✅ Émetteur IR actif' : '❌ Pas d\'émetteur IR'}
          </Text>
        </View>
      )}

      {/* ── Feedback ── */}
      {feedback && (
        <View style={styles.feedbackBadge}>
          <Text style={styles.feedbackText}>{feedback}</Text>
        </View>
      )}

      <ScrollView contentContainerStyle={styles.remote} showsVerticalScrollIndicator={false}>

        {/* ── Power + Source ── */}
        <View style={styles.topRow}>
          <RemoteButton label="⏻" size={60} variant="power" glowColor={COLORS.btnPowerGlow}
            onPress={() => handleCommand('POWER')} />
          <RemoteButton label="📥" size={44} variant="secondary"
            onPress={() => handleCommand('SOURCE')} />
          <RemoteButton label="ℹ" size={44} variant="secondary"
            onPress={() => handleCommand('INFO')} />
          <RemoteButton label="☰" size={44} variant="secondary"
            onPress={() => handleCommand('MENU')} />
        </View>

        {/* ── Volume + Chaînes ── */}
        <View style={styles.section}>
          <VolumeControl onPress={handleCommand} />
        </View>

        {/* ── Tab selector ── */}
        <View style={styles.tabs}>
          {(['main', 'numpad', 'media'] as Tab[]).map(tab => (
            <TouchableOpacity
              key={tab}
              style={[styles.tab, activeTab === tab && styles.tabActive]}
              onPress={() => setActiveTab(tab)}>
              <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>
                {tab === 'main' ? '🕹 Nav' : tab === 'numpad' ? '🔢 Num' : '▶ Média'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* ── Tab Content ── */}
        {activeTab === 'main' && (
          <View style={styles.section}>
            {/* Navigation directionnelle */}
            <DirectionalPad onPress={handleCommand} />

            {/* Back / Home / Guide */}
            <View style={styles.row3}>
              <RemoteButton label="↩" size={44} variant="secondary" onPress={() => handleCommand('BACK')} />
              <RemoteButton label="⌂" size={44} variant="secondary" onPress={() => handleCommand('HOME')} />
              <RemoteButton label="📋" size={44} variant="secondary" onPress={() => handleCommand('GUIDE')} />
            </View>

            {/* Boutons couleurs */}
            <View style={styles.row4}>
              <RemoteButton label="■" size={40} color={COLORS.red}    shape="rounded" onPress={() => handleCommand('RED')} />
              <RemoteButton label="■" size={40} color={COLORS.green}  shape="rounded" onPress={() => handleCommand('GREEN')} />
              <RemoteButton label="■" size={40} color={COLORS.yellow} shape="rounded" onPress={() => handleCommand('YELLOW')} />
              <RemoteButton label="■" size={40} color={COLORS.blue}   shape="rounded" onPress={() => handleCommand('BLUE')} />
            </View>

            {/* Canal+ spécifique */}
            {isCanalDecoder && (
              <View style={styles.canalSection}>
                <Text style={styles.canalTitle}>Canal+</Text>
                <View style={styles.row3}>
                  <RemoteButton label="C+" size={52} color={COLORS.canalPlus} shape="rounded"
                    onPress={() => handleCommand('CANAL_PLUS')} />
                  <RemoteButton label="SAT" size={52} color={COLORS.canalPlusLight} shape="rounded"
                    onPress={() => handleCommand('CANAL_SAT')} />
                  <RemoteButton label="VOD" size={52} color={COLORS.canalPlus} shape="rounded"
                    onPress={() => handleCommand('CANAL_VOD')} />
                </View>
                <View style={styles.row3}>
                  <RemoteButton label="⏺" size={44} color={COLORS.red} onPress={() => handleCommand('RECORD')} />
                  <RemoteButton label="⏵" size={44} color={COLORS.green} onPress={() => handleCommand('PLAY')} />
                  <RemoteButton label="⏸" size={44} color={COLORS.yellow} onPress={() => handleCommand('PAUSE')} />
                </View>
              </View>
            )}
          </View>
        )}

        {activeTab === 'numpad' && (
          <View style={styles.section}>
            <NumPad onPress={handleCommand} />
          </View>
        )}

        {activeTab === 'media' && (
          <View style={styles.section}>
            <View style={styles.mediaRow}>
              <RemoteButton label="⏮" size={52} variant="secondary" onPress={() => handleCommand('PREV')} />
              <RemoteButton label="⏹" size={52} variant="secondary" onPress={() => handleCommand('STOP')} />
              <RemoteButton label="⏭" size={52} variant="secondary" onPress={() => handleCommand('NEXT')} />
            </View>
            <View style={styles.mediaRow}>
              <RemoteButton label="⏪" size={52} variant="secondary" onPress={() => handleCommand('REWIND')} />
              <RemoteButton label="⏵" size={60} variant="primary" onPress={() => handleCommand('PLAY')} />
              <RemoteButton label="⏩" size={52} variant="secondary" onPress={() => handleCommand('FORWARD')} />
            </View>
            <View style={styles.mediaRow}>
              <RemoteButton label="⏸" size={52} variant="secondary" onPress={() => handleCommand('PAUSE')} />
              <RemoteButton label="⏺" size={52} color={COLORS.red} onPress={() => handleCommand('RECORD')} />
              <RemoteButton label="💬" size={52} variant="secondary" onPress={() => handleCommand('SUBTITLE')} />
            </View>
            <View style={styles.mediaRow}>
              <RemoteButton label="🔊" size={52} variant="secondary" onPress={() => handleCommand('AUDIO')} />
              <RemoteButton label="📡" size={52} variant="secondary" onPress={() => handleCommand('TELETEXT')} />
              <RemoteButton label="😴" size={52} variant="secondary" onPress={() => handleCommand('SLEEP')} />
            </View>
          </View>
        )}

        <View style={styles.bottomSpacer} />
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
  },
  backBtn: {
    width: 40, height: 40,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.surfaceVariant,
    alignItems: 'center', justifyContent: 'center',
    marginRight: SPACING.md,
  },
  backIcon: { color: COLORS.onBackground, fontSize: 20 },
  headerCenter: { flex: 1 },
  remoteName: { color: COLORS.onBackground, fontSize: TYPOGRAPHY.size.xl, fontWeight: TYPOGRAPHY.weight.bold },
  remoteBrand: { color: COLORS.onSurfaceVariant, fontSize: TYPOGRAPHY.size.sm, marginTop: 2 },
  headerActions: { flexDirection: 'row', gap: SPACING.xs },
  iconBtn: {
    width: 40, height: 40,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.surfaceVariant,
    alignItems: 'center', justifyContent: 'center',
  },
  iconBtnText: { fontSize: 18 },
  irBadge: {
    alignSelf: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.full,
    marginBottom: SPACING.xs,
  },
  feedbackBadge: {
    alignSelf: 'center',
    backgroundColor: COLORS.primary + '33',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.full,
    marginBottom: SPACING.sm,
  },
  feedbackText: { color: COLORS.primary, fontSize: TYPOGRAPHY.size.sm, fontWeight: TYPOGRAPHY.weight.bold },
  remote: { paddingHorizontal: SPACING.lg, paddingBottom: 40 },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: SPACING.lg,
    backgroundColor: COLORS.surfaceCard,
    borderRadius: RADIUS.xl,
    marginBottom: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.outlineVariant,
  },
  section: {
    alignItems: 'center',
    gap: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  tabs: {
    flexDirection: 'row',
    backgroundColor: COLORS.surfaceVariant,
    borderRadius: RADIUS.lg,
    padding: 4,
    marginBottom: SPACING.lg,
  },
  tab: {
    flex: 1,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.md,
    alignItems: 'center',
  },
  tabActive: { backgroundColor: COLORS.primary },
  tabText: { color: COLORS.onSurfaceVariant, fontSize: TYPOGRAPHY.size.sm },
  tabTextActive: { color: '#FFF', fontWeight: TYPOGRAPHY.weight.semiBold },
  row3: { flexDirection: 'row', gap: SPACING.md, justifyContent: 'center' },
  row4: { flexDirection: 'row', gap: SPACING.md, justifyContent: 'center' },
  mediaRow: {
    flexDirection: 'row',
    gap: SPACING.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  canalSection: {
    width: '100%',
    backgroundColor: COLORS.canalPlus + '11',
    borderRadius: RADIUS.xl,
    padding: SPACING.lg,
    gap: SPACING.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.canalPlus + '33',
  },
  canalTitle: {
    color: COLORS.canalPlusLight,
    fontSize: TYPOGRAPHY.size.sm,
    fontWeight: TYPOGRAPHY.weight.bold,
    letterSpacing: 1,
  },
  bottomSpacer: { height: 40 },
});

export default HomeScreen;
