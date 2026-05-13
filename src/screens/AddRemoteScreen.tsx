import React, { useCallback, useState } from 'react';
import {
  Alert,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { DeviceCategory, RemoteProfile, RootStackParamList } from '../types';
import { useRemoteStore } from '../store/useRemoteStore';
import { IR_CODES_BY_BRAND } from '../constants/irCodes';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY, SHADOWS } from '../theme/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'AddRemote'>;

const CATEGORIES: Array<{ id: DeviceCategory; label: string; icon: string }> = [
  { id: 'TV',      label: 'Télévision',  icon: '📺' },
  { id: 'DECODER', label: 'Décodeur',    icon: '📡' },
  { id: 'AC',      label: 'Climatiseur', icon: '❄️' },
  { id: 'BOX',     label: 'Box TV',      icon: '📦' },
  { id: 'DVD',     label: 'DVD / Blu-ray', icon: '💿' },
  { id: 'AUDIO',   label: 'Audio',       icon: '🔊' },
  { id: 'OTHER',   label: 'Autre',       icon: '🎛️' },
];

const AddRemoteScreen: React.FC<Props> = ({ navigation }) => {
  const { addRemote } = useRemoteStore();
  const [name, setName] = useState('');
  const [category, setCategory] = useState<DeviceCategory>('TV');

  const handleBrandSelect = useCallback(() => {
    if (!name.trim()) {
      Alert.alert('Nom requis', 'Veuillez saisir un nom pour la télécommande.');
      return;
    }
    navigation.navigate('BrandSelect', { category });
  }, [name, category, navigation]);

  const handleManual = useCallback(() => {
    if (!name.trim()) {
      Alert.alert('Nom requis', 'Veuillez saisir un nom pour la télécommande.');
      return;
    }
    const profile: RemoteProfile = {
      id: `remote_${Date.now()}`,
      name: name.trim(),
      brand: 'Personnalisé',
      category,
      protocol: 'NEC',
      codes: {},
      createdAt: Date.now(),
      updatedAt: Date.now(),
      isFavorite: false,
    };
    addRemote(profile).then(() => navigation.goBack());
  }, [name, category, addRemote, navigation]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Ajouter un appareil</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Nom */}
        <Text style={styles.label}>Nom de la télécommande</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: TV Salon, Déco Canal+"
          placeholderTextColor={COLORS.onSurfaceVariant}
          value={name}
          onChangeText={setName}
          maxLength={30}
        />

        {/* Catégorie */}
        <Text style={styles.label}>Catégorie d'appareil</Text>
        <View style={styles.categories}>
          {CATEGORIES.map(cat => (
            <TouchableOpacity
              key={cat.id}
              style={[styles.catBtn, category === cat.id && styles.catBtnActive]}
              onPress={() => setCategory(cat.id)}>
              <Text style={styles.catIcon}>{cat.icon}</Text>
              <Text style={[styles.catLabel, category === cat.id && styles.catLabelActive]}>
                {cat.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Actions */}
        <View style={styles.actions}>
          <TouchableOpacity style={styles.btnPrimary} onPress={handleBrandSelect}>
            <Text style={styles.btnPrimaryText}>🔍  Choisir une marque</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.btnSecondary} onPress={handleManual}>
            <Text style={styles.btnSecondaryText}>✏️  Configuration manuelle</Text>
          </TouchableOpacity>
        </View>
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
  scroll: { padding: SPACING.lg },
  label: {
    color: COLORS.onSurfaceVariant,
    fontSize: TYPOGRAPHY.size.sm,
    fontWeight: TYPOGRAPHY.weight.semiBold,
    letterSpacing: 1,
    marginBottom: SPACING.sm,
    marginTop: SPACING.lg,
  },
  input: {
    backgroundColor: COLORS.surfaceVariant,
    color: COLORS.onBackground,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    fontSize: TYPOGRAPHY.size.md,
    borderWidth: 1,
    borderColor: COLORS.outlineVariant,
  },
  categories: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  catBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.surfaceVariant,
    borderWidth: 1,
    borderColor: COLORS.outlineVariant,
  },
  catBtnActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primaryLight,
  },
  catIcon: { fontSize: 16 },
  catLabel: { color: COLORS.onSurfaceVariant, fontSize: TYPOGRAPHY.size.sm },
  catLabelActive: { color: '#FFFFFF', fontWeight: TYPOGRAPHY.weight.semiBold },
  actions: { marginTop: SPACING.xxxl, gap: SPACING.md },
  btnPrimary: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    alignItems: 'center',
    ...SHADOWS.medium,
  },
  btnPrimaryText: {
    color: '#FFFFFF',
    fontSize: TYPOGRAPHY.size.lg,
    fontWeight: TYPOGRAPHY.weight.bold,
  },
  btnSecondary: {
    backgroundColor: COLORS.surfaceVariant,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.outlineVariant,
  },
  btnSecondaryText: {
    color: COLORS.onBackground,
    fontSize: TYPOGRAPHY.size.lg,
    fontWeight: TYPOGRAPHY.weight.semiBold,
  },
});

export default AddRemoteScreen;
