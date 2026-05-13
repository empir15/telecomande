import React, { useCallback, useState } from 'react';
import {
  FlatList,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RemoteProfile, RootStackParamList } from '../types';
import { ALL_BRANDS } from '../constants/brands';
import { IR_CODES_BY_BRAND } from '../constants/irCodes';
import { useRemoteStore } from '../store/useRemoteStore';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY, SHADOWS } from '../theme/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'BrandSelect'>;

const BRAND_COLORS: Record<string, string> = {
  samsung: '#1428A0', lg: '#A50034', sony: '#1B1B1B',
  tcl: '#E31937', philips: '#0033A0', canal: '#0099CC',
  default: '#6C63FF',
};

const BrandSelectScreen: React.FC<Props> = ({ navigation, route }) => {
  const { category } = route.params;
  const { addRemote } = useRemoteStore();
  const [search, setSearch] = useState('');

  const filtered = ALL_BRANDS.filter(b =>
    b.category === category &&
    b.name.toLowerCase().includes(search.toLowerCase()),
  );

  const handleSelect = useCallback(
    async (brandId: string, brandName: string, protocol: any) => {
      const codes = IR_CODES_BY_BRAND[brandId.toUpperCase()] ?? {};
      const profile: RemoteProfile = {
        id: `remote_${Date.now()}`,
        name: `${brandName} ${category}`,
        brand: brandName,
        category,
        protocol,
        codes,
        createdAt: Date.now(),
        updatedAt: Date.now(),
        isFavorite: false,
        color: BRAND_COLORS[brandId] ?? BRAND_COLORS.default,
      };
      await addRemote(profile);
      navigation.navigate('Home', { remoteId: profile.id });
    },
    [addRemote, category, navigation],
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />

      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Choisir une marque</Text>
      </View>

      <TextInput
        style={styles.searchInput}
        placeholder="🔍  Rechercher..."
        placeholderTextColor={COLORS.onSurfaceVariant}
        value={search}
        onChangeText={setSearch}
      />

      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        numColumns={2}
        columnWrapperStyle={styles.row}
        renderItem={({ item }) => {
          const accent = BRAND_COLORS[item.id] ?? BRAND_COLORS.default;
          return (
            <TouchableOpacity
              style={[styles.brandCard, { borderColor: accent + '44' }]}
              onPress={() => handleSelect(item.id, item.name, item.protocol)}
              activeOpacity={0.75}>
              <View style={[styles.brandIcon, { backgroundColor: accent }]}>
                <Text style={styles.brandInitial}>{item.name[0]}</Text>
              </View>
              <Text style={styles.brandName}>{item.name}</Text>
              <Text style={styles.brandProtocol}>{item.protocol}</Text>
            </TouchableOpacity>
          );
        }}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyText}>Aucune marque trouvée</Text>
          </View>
        }
      />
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
    width: 40,
    height: 40,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.surfaceVariant,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: { color: COLORS.onBackground, fontSize: 20 },
  headerTitle: {
    color: COLORS.onBackground,
    fontSize: TYPOGRAPHY.size.xl,
    fontWeight: TYPOGRAPHY.weight.bold,
  },
  searchInput: {
    margin: SPACING.lg,
    backgroundColor: COLORS.surfaceVariant,
    color: COLORS.onBackground,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    fontSize: TYPOGRAPHY.size.md,
    borderWidth: 1,
    borderColor: COLORS.outlineVariant,
  },
  list: { paddingHorizontal: SPACING.lg, paddingBottom: 40 },
  row: { gap: SPACING.md, marginBottom: SPACING.md },
  brandCard: {
    flex: 1,
    backgroundColor: COLORS.surfaceCard,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    alignItems: 'center',
    borderWidth: 1,
    ...SHADOWS.small,
  },
  brandIcon: {
    width: 52,
    height: 52,
    borderRadius: RADIUS.full,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.sm,
  },
  brandInitial: {
    color: '#FFFFFF',
    fontSize: TYPOGRAPHY.size.xl,
    fontWeight: TYPOGRAPHY.weight.bold,
  },
  brandName: {
    color: COLORS.onBackground,
    fontSize: TYPOGRAPHY.size.md,
    fontWeight: TYPOGRAPHY.weight.semiBold,
    textAlign: 'center',
  },
  brandProtocol: {
    color: COLORS.onSurfaceVariant,
    fontSize: TYPOGRAPHY.size.xs,
    marginTop: 2,
  },
  empty: { flex: 1, alignItems: 'center', marginTop: 60 },
  emptyText: { color: COLORS.onSurfaceVariant, fontSize: TYPOGRAPHY.size.lg },
});

export default BrandSelectScreen;
