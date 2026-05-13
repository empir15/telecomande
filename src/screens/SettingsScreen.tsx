import React from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types';
import { useRemoteStore } from '../store/useRemoteStore';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Settings'>;

const SettingsScreen: React.FC<Props> = ({ navigation }) => {
  const { settings, updateSettings, history, clearHistory } = useRemoteStore();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />

      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>⚙️ Paramètres</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>

        {/* Apparence */}
        <Text style={styles.section}>Apparence</Text>
        <View style={styles.card}>
          <Row label="Mode sombre" sub="Interface sombre premium">
            <Switch
              value={settings.theme === 'dark'}
              onValueChange={v => updateSettings({ theme: v ? 'dark' : 'light' })}
              trackColor={{ true: COLORS.primary }}
              thumbColor="#FFF"
            />
          </Row>
        </View>

        {/* Feedback */}
        <Text style={styles.section}>Retour utilisateur</Text>
        <View style={styles.card}>
          <Row label="Vibration" sub="Vibrer lors des appuis">
            <Switch
              value={settings.vibration}
              onValueChange={v => updateSettings({ vibration: v })}
              trackColor={{ true: COLORS.primary }}
              thumbColor="#FFF"
            />
          </Row>
          <View style={styles.divider} />
          <Row label="Sons" sub="Sons des touches">
            <Switch
              value={settings.sound}
              onValueChange={v => updateSettings({ sound: v })}
              trackColor={{ true: COLORS.primary }}
              thumbColor="#FFF"
            />
          </Row>
        </View>

        {/* Taille boutons */}
        <Text style={styles.section}>Taille des boutons</Text>
        <View style={styles.card}>
          <View style={styles.btnSizeRow}>
            {(['small', 'medium', 'large'] as const).map(size => (
              <TouchableOpacity
                key={size}
                style={[styles.sizeBtn, settings.buttonSize === size && styles.sizeBtnActive]}
                onPress={() => updateSettings({ buttonSize: size })}>
                <Text style={[styles.sizeBtnText, settings.buttonSize === size && styles.sizeBtnTextActive]}>
                  {size === 'small' ? 'S' : size === 'medium' ? 'M' : 'L'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Historique */}
        <Text style={styles.section}>Historique</Text>
        <View style={styles.card}>
          <Row label="Commandes enregistrées" sub={`${history.length} entrées`}>
            <TouchableOpacity
              style={styles.clearBtn}
              onPress={() => clearHistory()}>
              <Text style={styles.clearBtnText}>Effacer</Text>
            </TouchableOpacity>
          </Row>
        </View>

        {/* Infos */}
        <Text style={styles.section}>À propos</Text>
        <View style={styles.card}>
          <Row label="Version" sub="TelecommandeTV" >
            <Text style={styles.value}>1.0.0</Text>
          </Row>
          <View style={styles.divider} />
          <Row label="Protocoles supportés" sub="NEC, Samsung, Sony SIRC">
            <Text style={styles.value}>8</Text>
          </Row>
        </View>
      </ScrollView>
    </View>
  );
};

const Row: React.FC<{ label: string; sub?: string; children?: React.ReactNode }> = ({
  label, sub, children,
}) => (
  <View style={rowStyles.container}>
    <View style={rowStyles.text}>
      <Text style={rowStyles.label}>{label}</Text>
      {sub && <Text style={rowStyles.sub}>{sub}</Text>}
    </View>
    {children}
  </View>
);

const rowStyles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
  },
  text: { flex: 1 },
  label: { color: COLORS.onBackground, fontSize: TYPOGRAPHY.size.md },
  sub: { color: COLORS.onSurfaceVariant, fontSize: TYPOGRAPHY.size.sm, marginTop: 2 },
});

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
  headerTitle: { color: COLORS.onBackground, fontSize: TYPOGRAPHY.size.xl, fontWeight: TYPOGRAPHY.weight.bold },
  scroll: { padding: SPACING.lg, paddingBottom: 60 },
  section: {
    color: COLORS.primary,
    fontSize: TYPOGRAPHY.size.sm,
    fontWeight: TYPOGRAPHY.weight.bold,
    letterSpacing: 1,
    marginBottom: SPACING.sm,
    marginTop: SPACING.xl,
  },
  card: {
    backgroundColor: COLORS.surfaceCard,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.outlineVariant,
    overflow: 'hidden',
  },
  divider: { height: 1, backgroundColor: COLORS.outlineVariant, marginHorizontal: SPACING.md },
  btnSizeRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    padding: SPACING.md,
  },
  sizeBtn: {
    flex: 1,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surfaceVariant,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.outlineVariant,
  },
  sizeBtnActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primaryLight },
  sizeBtnText: { color: COLORS.onSurfaceVariant, fontWeight: TYPOGRAPHY.weight.bold },
  sizeBtnTextActive: { color: '#FFF' },
  clearBtn: {
    backgroundColor: COLORS.error + '22',
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderWidth: 1,
    borderColor: COLORS.error + '44',
  },
  clearBtnText: { color: COLORS.error, fontSize: TYPOGRAPHY.size.sm, fontWeight: TYPOGRAPHY.weight.semiBold },
  value: { color: COLORS.onSurfaceVariant, fontSize: TYPOGRAPHY.size.sm },
});

export default SettingsScreen;
