import React, { useState, useCallback, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Animated,
  RefreshControl,
  StatusBar,
  ImageBackground,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import LottieView from 'lottie-react-native';
import { theme } from '../theme/theme';
import { StatCard } from '../components/StatCard';
import { FaultCard } from '../components/FaultCard';
import { getAllFaults, getFaultStats, deleteFault } from '../database/db';
import { Fault } from '../models/types';

export const DashboardScreen = ({ navigation }: any) => {
  const [faults, setFaults] = useState<Fault[]>([]);
  const [stats, setStats] = useState({ total: 0, high: 0, medium: 0, low: 0 });
  const [refreshing, setRefreshing] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;

  const loadData = async () => {
    const [faultList, faultStats] = await Promise.all([getAllFaults(), getFaultStats()]);
    setFaults(faultList);
    setStats(faultStats);
  };

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  const handleDelete = async (id: number) => {
    await deleteFault(id);
    await loadData();
  };

  const handleEdit = (fault: Fault) => {
    navigation.navigate('AddEditFault', { fault });
  };

  const recentFaults = faults.slice(0, 5);

  return (
    <ImageBackground 
      source={require('../../assets/app_bg.png')} 
      style={styles.bgWrapper}
      resizeMode="cover"
    >
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={theme.colors.primary} />}
      >
        <Animated.View style={{ opacity: fadeAnim }}>
          {/* Header */}
          <View style={styles.header}>
            <View>
              <Text style={styles.greeting}>Dashboard</Text>
              <Text style={styles.subtitle}>Fault management overview</Text>
            </View>
            <TouchableOpacity
              style={styles.addBtn}
              onPress={() => navigation.navigate('AddEditFault')}
              activeOpacity={0.8}
            >
              <Ionicons name="add" size={24} color={theme.colors.textOnPrimary} />
            </TouchableOpacity>
          </View>

          {/* Stats */}
          <View style={styles.statsSection}>
            <View style={styles.statsRow}>
              <StatCard
                title="Total"
                count={stats.total}
                icon="layers-outline"
                color={theme.colors.primary}
                bgColor={theme.colors.primaryGhost}
              />
              <StatCard
                title="High"
                count={stats.high}
                icon="alert-circle-outline"
                color={theme.colors.priorityHigh}
                bgColor={theme.colors.priorityHighBg}
              />
            </View>
            <View style={styles.statsRow}>
              <StatCard
                title="Medium"
                count={stats.medium}
                icon="warning-outline"
                color={theme.colors.priorityMedium}
                bgColor={theme.colors.priorityMediumBg}
              />
              <StatCard
                title="Low"
                count={stats.low}
                icon="checkmark-circle-outline"
                color={theme.colors.priorityLow}
                bgColor={theme.colors.priorityLowBg}
              />
            </View>
          </View>

          {/* Recent Faults */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Faults</Text>
            {faults.length > 5 && (
              <TouchableOpacity onPress={() => navigation.navigate('FaultList')} activeOpacity={0.7}>
                <Text style={styles.seeAllText}>See All →</Text>
              </TouchableOpacity>
            )}
          </View>

          {recentFaults.length === 0 ? (
            <View style={styles.emptyState}>
              <View style={styles.animationContainer}>
                <LottieView
                  source={require('../../assets/worker_fixing_tool.json')}
                  autoPlay
                  loop
                  style={styles.lottieAnim}
                />
              </View>
              <Text style={styles.emptyTitle}>No Faults Logged</Text>
              <Text style={styles.emptySubtitle}>
                Tap the + button to log your first fault
              </Text>
            </View>
          ) : (
            recentFaults.map((fault, index) => (
              <FaultCard
                key={fault.id}
                fault={fault}
                onEdit={handleEdit}
                onDelete={handleDelete}
                index={index}
              />
            ))
          )}
        </Animated.View>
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
  scrollContent: {
    padding: theme.spacing.lg,
    paddingBottom: 100,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
    paddingTop: theme.spacing.sm,
  },
  greeting: {
    ...theme.typography.h1,
    color: theme.colors.surfaceElevated,
  },
  subtitle: {
    ...theme.typography.bodySmall,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 2,
  },
  addBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    ...theme.shadows.md,
  },
  statsSection: {
    marginBottom: theme.spacing.lg,
    gap: theme.spacing.sm,
  },
  statsRow: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  sectionTitle: {
    ...theme.typography.h3,
    color: theme.colors.surfaceElevated,
  },
  seeAllText: {
    ...theme.typography.bodySmall,
    color: theme.colors.accent,
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: theme.spacing.xxl,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    ...theme.shadows.sm,
  },
  animationContainer: {
    width: 140,
    height: 140,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  lottieAnim: {
    width: '100%',
    height: '100%',
  },
  emptyTitle: {
    ...theme.typography.h3,
    color: theme.colors.textPrimary,
    marginBottom: 4,
  },
  emptySubtitle: {
    ...theme.typography.bodySmall,
    color: theme.colors.textSecondary,
  },
});
