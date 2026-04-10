import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  TouchableOpacity,
  StatusBar,
  ImageBackground,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import LottieView from 'lottie-react-native';
import { theme } from '../theme/theme';
import { CustomInput } from '../components/CustomInput';
import { CustomButton } from '../components/CustomButton';
import { PrioritySelector } from '../components/PrioritySelector';
import { StatusSelector } from '../components/StatusSelector';
import { insertFault, updateFault } from '../database/db';
import { Fault } from '../models/types';

export const AddEditFaultScreen = ({ navigation, route }: any) => {
  const editingFault: Fault | undefined = route.params?.fault;
  const isEditing = !!editingFault;

  const [title, setTitle] = useState(editingFault?.title || '');
  const [description, setDescription] = useState(editingFault?.description || '');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>(
    editingFault?.priority || 'low'
  );
  const [status, setStatus] = useState<'unsolved' | 'in-progress' | 'completed'>(
    editingFault?.status || 'unsolved'
  );
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ title?: string; description?: string }>({});

  const validate = () => {
    const newErrors: typeof errors = {};
    if (!title.trim()) newErrors.title = 'Title is required';
    if (!description.trim()) newErrors.description = 'Description is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validate()) return;
    setLoading(true);
    try {
      let success: boolean;
      if (isEditing && editingFault?.id) {
        success = await updateFault(editingFault.id, { title, description, priority, status });
      } else {
        success = await insertFault({
          title,
          description,
          priority,
          status,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        });
      }

      if (success) {
        const titleText = isEditing ? 'Fault Updated' : 'Fault Logged';
        const msgText = isEditing ? 'The fault has been updated successfully.' : 'The fault has been logged successfully.';
        if (Platform.OS === 'web') {
          window.alert(msgText);
          navigation.goBack();
        } else {
          Alert.alert(titleText, msgText, [{ text: 'OK', onPress: () => navigation.goBack() }]);
        }
      } else {
        if (Platform.OS === 'web') {
          window.alert('Failed to save fault. Please try again.');
        } else {
          Alert.alert('Error', 'Failed to save fault. Please try again.');
        }
      }
    } catch (error) {
      if (Platform.OS === 'web') {
        window.alert('Something went wrong. Please try again.');
      } else {
        Alert.alert('Error', 'Something went wrong. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <ImageBackground
      source={require('../../assets/app_bg.png')}
      style={styles.bgWrapper}
      resizeMode="cover"
    >
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={{ flex: 1 }}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {/* Header */}
            <View style={styles.header}>
              <TouchableOpacity
                style={styles.backBtn}
                onPress={() => navigation.goBack()}
                activeOpacity={0.7}
              >
                <Ionicons name="arrow-back" size={24} color={theme.colors.textPrimary} />
              </TouchableOpacity>
              <View style={styles.headerTextContainer}>
                <Text style={styles.headerTitle}>
                  {isEditing ? 'Edit Fault' : 'Log New Fault'}
                </Text>
                <Text style={styles.headerSubtitle}>
                  {isEditing
                    ? 'Update the fault details below'
                    : 'Fill in the details to log a new fault'}
                </Text>
              </View>
            </View>

            {/* Animation Header Insert */}
            <View style={styles.topAnimationContainer}>
              <LottieView
                source={require('../../assets/worker_fixing_tool.json')}
                autoPlay
                loop
                style={styles.lottieAnim}
              />
            </View>

            {/* Form Card */}
            <View style={styles.formCard}>
              <CustomInput
                label="Fault Title"
                value={title}
                onChangeText={setTitle}
                placeholder="e.g. Motor overheating"
                error={errors.title}
              />

              <CustomInput
                label="Description"
                value={description}
                onChangeText={setDescription}
                placeholder="Describe the fault in detail..."
                multiline
                numberOfLines={5}
                error={errors.description}
              />

              <PrioritySelector value={priority} onChange={setPriority} />
              <StatusSelector value={status} onChange={setStatus} />

              {/* Info Card */}
              <View style={styles.infoCard}>
                <Ionicons name="information-circle-outline" size={18} color={theme.colors.primary} />
                <Text style={styles.infoText}>
                  Choose a priority level to help organize and track faults effectively.
                </Text>
              </View>
            </View>

            {/* Action buttons */}
            <View style={styles.buttonGroup}>
              <CustomButton
                title={isEditing ? 'Update Fault' : 'Log Fault'}
                onPress={handleSave}
                loading={loading}
                icon={
                  <Ionicons
                    name={isEditing ? 'checkmark-circle' : 'add-circle'}
                    size={20}
                    color={theme.colors.textOnPrimary}
                  />
                }
              />
              <CustomButton
                title="Cancel"
                onPress={() => navigation.goBack()}
                variant="ghost"
              />
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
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
    paddingBottom: theme.spacing.xxl,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
    paddingTop: theme.spacing.sm,
    gap: 12,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    ...theme.shadows.sm,
  },
  headerTextContainer: {
    flex: 1,
  },
  headerTitle: {
    ...theme.typography.h1,
    color: '#FFFFFF',
  },
  headerSubtitle: {
    ...theme.typography.bodySmall,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 2,
  },
  topAnimationContainer: {
    width: '100%',
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  lottieAnim: {
    width: 120,
    height: 120,
  },
  formCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
    ...theme.shadows.md,
  },
  infoCard: {
    flexDirection: 'row',
    backgroundColor: theme.colors.primaryGhost,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    gap: 8,
    alignItems: 'flex-start',
  },
  infoText: {
    ...theme.typography.bodySmall,
    color: theme.colors.primary,
    flex: 1,
  },
  buttonGroup: {
    gap: theme.spacing.sm,
  },
});
