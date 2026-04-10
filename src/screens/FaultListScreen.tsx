import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TextInput,
  RefreshControl,
  Alert,
  StatusBar,
  Platform,
  ImageBackground,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import LottieView from 'lottie-react-native';
import { theme } from '../theme/theme';
import { FaultCard } from '../components/FaultCard';
import { getAllFaults, deleteFault } from '../database/db';
import { Fault } from '../models/types';

export const FaultListScreen = ({ navigation }: any) => {
  const [faults, setFaults] = useState<Fault[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [filterPriority, setFilterPriority] = useState<string | null>(null);

  const loadFaults = async () => {
    const result = await getAllFaults();
    setFaults(result);
  };

  useFocusEffect(
    useCallback(() => {
      loadFaults();
    }, [])
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await loadFaults();
    setRefreshing(false);
  };

  const handleDelete = (id: number) => {
    if (Platform.OS === 'web') {
      const confirmDelete = window.confirm('Are you sure you want to delete this fault? This action cannot be undone.');
      if (confirmDelete) {
        deleteFault(id).then(() => loadFaults());
      }
    } else {
      Alert.alert(
        'Delete Fault',
        'Are you sure you want to delete this fault? This action cannot be undone.',
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Delete',
            style: 'destructive',
            onPress: async () => {
              await deleteFault(id);
              await loadFaults();
            },
          },
        ]
      );
    }
  };

  const handleEdit = (fault: Fault) => {
    navigation.navigate('AddEditFault', { fault });
  };

  const filteredFaults = faults.filter((fault) => {
    const matchesSearch =
      fault.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      fault.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPriority = filterPriority ? fault.priority === filterPriority : true;
    return matchesSearch && matchesPriority;
  });

  const filters = [
    { key: null, label: 'All' },
    { key: 'high', label: 'High' },
    { key: 'medium', label: 'Medium' },
    { key: 'low', label: 'Low' },
  ];

  return (
    <ImageBackground 
      source={require('../../assets/app_bg.png')} 
      style={styles.bgWrapper}
      resizeMode="cover"
    >
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
      <View style={styles.headerArea}>
        <Text style={styles.headerTitle}>All Faults</Text>
        <Text style={styles.headerSubtitle}>{faults.length} total records</Text>

        {/* Search Bar */}
        <View style={styles.searchBar}>
          <Ionicons name="search-outline" size={20} color={theme.colors.textTertiary} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search faults..."
            placeholderTextColor={theme.colors.textTertiary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <Ionicons
              name="close-circle"
              size={20}
              color={theme.colors.textTertiary}
              onPress={() => setSearchQuery('')}
            />
          )}
        </View>

        {/* Filters */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterRow}>
          {filters.map((f) => (
            <Text
              key={f.key || 'all'}
              style={[
                styles.filterChip,
                filterPriority === f.key && styles.filterChipActive,
              ]}
              onPress={() => setFilterPriority(f.key)}
            >
              {f.label}
            </Text>
          ))}
        </ScrollView>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={theme.colors.primary} />}
      >
        {filteredFaults.length === 0 ? (
          <View style={styles.emptyState}>
            <View style={styles.animationContainer}>
              <LottieView
                source={require('../../assets/worker_fixing_tool.json')}
                autoPlay
                loop
                style={styles.lottieAnim}
              />
            </View>
            <Text style={styles.emptyTitle}>
              {searchQuery || filterPriority ? 'No Results Found' : 'No Faults Yet'}
            </Text>
            <Text style={styles.emptySubtitle}>
              {searchQuery || filterPriority
                ? 'Try adjusting your search or filter'
                : 'Log your first fault from the dashboard'}
            </Text>
          </View>
        ) : (
          filteredFaults.map((fault, index) => (
            <FaultCard
              key={fault.id}
              fault={fault}
              onEdit={handleEdit}
              onDelete={handleDelete}
              index={index}
            />
          ))
        )}
      </ScrollView>
    </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  bgWrapper: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  container: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  headerArea: {
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.lg,
    paddingBottom: theme.spacing.sm,
    backgroundColor: 'transparent',
  },
  headerTitle: {
    ...theme.typography.h1,
    color: '#FFFFFF',
  },
  headerSubtitle: {
    ...theme.typography.bodySmall,
    color: 'rgba(255,255,255,0.7)',
    marginBottom: theme.spacing.md,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: Platform.OS === 'ios' ? 12 : 0,
    marginBottom: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    ...theme.typography.body,
    color: theme.colors.textPrimary,
    paddingVertical: 10,
  },
  filterRow: {
    marginBottom: theme.spacing.sm,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.full,
    marginRight: 8,
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...theme.typography.bodySmall,
    color: theme.colors.textSecondary,
    overflow: 'hidden',
  },
  filterChipActive: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
    color: theme.colors.textOnPrimary,
  },
  scrollContent: {
    padding: theme.spacing.lg,
    paddingBottom: 100,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: theme.spacing.xxl,
  },
  animationContainer: {
    width: 140,
    height: 140,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  lottieAnim: {
    width: '100%',
    height: '100%',
  },
  emptyTitle: {
    ...theme.typography.h3,
    color: theme.colors.textPrimary,
    marginTop: theme.spacing.md,
    marginBottom: 4,
  },
  emptySubtitle: {
    ...theme.typography.bodySmall,
    color: theme.colors.textSecondary,
    textAlign: 'center',
  },
});
