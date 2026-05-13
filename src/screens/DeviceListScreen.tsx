import React, { useCallback } from 'react';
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
import type { RootStackParamList } from '../types';
import { useRemoteStore } from '../store/useRemoteStore';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY, SHADOWS } from '../theme/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'DeviceList'>;

const CATEGORY_ICONS: Record<string, string> = {
  TV: '📺', DECODER: '📡', AC: '❄️', BOX: '📦', DVD: '💿', AUDIO: '🔊', OTHER: '🎛️',
};

const BRAND_COLORS: Record<string, string> = {
  samsung: '#1428A0', lg: '#A50034', sony: '#000000',
  tcl: '#E31937', philips: '#0033A0', canal: '#0099CC',
  default: '#6C63FF',
};

const DeviceListScreen: React.FC<Props> = ({ navigation }) => {
  const { remotes, deleteRemote, toggleFavorite } = useRemoteStore();

  const handleDelete = useCallback(
    (id: string, name: string) => {
      Alert.alert(
        'Supprimer',
        `Supprimer la télécommande "${name}" ?`,
        [
          { text: 'Annuler', style: 'cancel' },
          { text: 'Supprimer', style: 'destructive', onPress: () => deleteRemote(id) },
        ],
      );
    },
    [deleteRemote],
  );

  const favorites = remotes.filter(r => r.isFavorite);
  const others = remotes.filter(r => !r.isFavorite);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>📡 Mes télécommandes</Text>
          <Text style={styles.headerSub}>{remotes.length} appareil(s) configuré(s)</Text>
        </View>
        <TouchableOpacity
          style={styles.settingsBtn}
          onPress={() => navigation.navigate('Settings')}>
          <Text style={styles.settingsIcon}>⚙️</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {remotes.length === 0 && (
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>🎛️</Text>
            <Text style={styles.emptyTitle}>Aucune télécommande</Text>
            <Text style={styles.emptySub}>Ajoutez votre premier appareil</Text>
          </View>
        )}

        {favorites.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>⭐ Favoris</Text>
            {favorites.map(remote => (
              <RemoteCard
                key={remote.id}
                remote={remote}
                onOpen={() => navigation.navigate('Home', { remoteId: remote.id })}
                onDelete={() => handleDelete(remote.id, remote.name)}
                onFavorite={() => toggleFavorite(remote.id)}
              />
            ))}
          </>
        )}

        {others.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>📋 Tous les appareils</Text>
            {others.map(remote => (
              <RemoteCard
                key={remote.id}
                remote={remote}
                onOpen={() => navigation.navigate('Home', { remoteId: remote.id })}
                onDelete={() => handleDelete(remote.id, remote.name)}
                onFavorite={() => toggleFavorite(remote.id)}
              />
            ))}
          </>
        )}

        <View style={styles.spacer} />
      </ScrollView>

      {/* FAB Ajouter */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('AddRemote')}>
        <Text style={styles.fabIcon}>+</Text>
      </TouchableOpacity>
    </View>
  );
};

// ─── RemoteCard ───────────────────────────────────────────────
interface CardProps {
  remote: any;
  onOpen: () => void;
  onDelete: () => void;
  onFavorite: () => void;
}

const RemoteCard: React.FC<CardProps> = ({ remote, onOpen, onDelete, onFavorite }) => {
  const accent = BRAND_COLORS[remote.brand?.toLowerCase()] ?? BRAND_COLORS.default;

  return (
    <TouchableOpacity style={styles.card} onPress={onOpen} activeOpacity={0.8}>
      <View style={[styles.cardAccent, { backgroundColor: accent }]} />
      <View style={styles.cardContent}>
        <Text style={styles.cardIcon}>{CATEGORY_ICONS[remote.category] ?? '🎛️'}</Text>
        <View style={styles.cardInfo}>
          <Text style={styles.cardName}>{remote.name}</Text>
          <Text style={styles.cardBrand}>{remote.brand} · {remote.category}</Text>
        </View>
        <View style={styles.cardActions}>
          <TouchableOpacity onPress={onFavorite} style={styles.actionBtn}>
            <Text>{remote.isFavorite ? '⭐' : '☆'}</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={onDelete} style={styles.actionBtn}>
            <Text style={styles.deleteIcon}>🗑️</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.xl,
    paddingBottom: SPACING.md,
  },
  headerTitle: {
    color: COLORS.onBackground,
    fontSize: TYPOGRAPHY.size.xxl,
    fontWeight: TYPOGRAPHY.weight.bold,
  },
  headerSub: {
    color: COLORS.onSurfaceVariant,
    fontSize: TYPOGRAPHY.size.sm,
    marginTop: 2,
  },
  settingsBtn: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.surfaceVariant,
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingsIcon: { fontSize: 20 },
  scroll: { paddingHorizontal: SPACING.lg, paddingBottom: 100 },
  sectionTitle: {
    color: COLORS.onSurfaceVariant,
    fontSize: TYPOGRAPHY.size.sm,
    fontWeight: TYPOGRAPHY.weight.bold,
    letterSpacing: 1,
    marginTop: SPACING.lg,
    marginBottom: SPACING.sm,
  },
  card: {
    backgroundColor: COLORS.surfaceCard,
    borderRadius: RADIUS.lg,
    marginBottom: SPACING.md,
    flexDirection: 'row',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.outlineVariant,
    ...SHADOWS.small,
  },
  cardAccent: { width: 4 },
  cardContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.md,
  },
  cardIcon: { fontSize: 28, marginRight: SPACING.md },
  cardInfo: { flex: 1 },
  cardName: {
    color: COLORS.onBackground,
    fontSize: TYPOGRAPHY.size.lg,
    fontWeight: TYPOGRAPHY.weight.semiBold,
  },
  cardBrand: {
    color: COLORS.onSurfaceVariant,
    fontSize: TYPOGRAPHY.size.sm,
    marginTop: 2,
  },
  cardActions: { flexDirection: 'row', gap: SPACING.xs },
  actionBtn: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteIcon: { fontSize: 16 },
  empty: {
    alignItems: 'center',
    marginTop: 80,
  },
  emptyIcon: { fontSize: 64, marginBottom: SPACING.lg },
  emptyTitle: {
    color: COLORS.onBackground,
    fontSize: TYPOGRAPHY.size.xl,
    fontWeight: TYPOGRAPHY.weight.semiBold,
  },
  emptySub: {
    color: COLORS.onSurfaceVariant,
    fontSize: TYPOGRAPHY.size.md,
    marginTop: SPACING.sm,
  },
  spacer: { height: 80 },
  fab: {
    position: 'absolute',
    bottom: 32,
    right: 24,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.large,
  },
  fabIcon: {
    color: '#FFFFFF',
    fontSize: 32,
    lineHeight: 36,
  },
});

export default DeviceListScreen;
