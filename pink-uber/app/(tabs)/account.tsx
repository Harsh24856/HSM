import React from 'react';
import { StyleSheet, View, TouchableOpacity } from 'react-native';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { useTheme } from '@react-navigation/native';
import { TabBarIcon } from '@/components/navigation/TabBarIcon';

export default function AccountScreen() {
  const { colors } = useTheme();

  return (
    <ThemedView style={styles.container}>
      <View style={styles.profileHeader}>
        <TabBarIcon name="person-circle" size={80} color={colors.primary} />
        <ThemedText type="title" style={styles.userName}>Jules</ThemedText>
      </View>
      <View style={styles.menu}>
        <TouchableOpacity style={[styles.menuItem, { borderBottomColor: colors.border }]}>
          <TabBarIcon name="settings-outline" size={24} color={colors.text} />
          <ThemedText style={styles.menuText}>Settings</ThemedText>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.menuItem, { borderBottomColor: colors.border }]}>
          <TabBarIcon name="card-outline" size={24} color={colors.text} />
          <ThemedText style={styles.menuText}>Payment</ThemedText>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.menuItem, { borderBottomColor: colors.border }]}>
          <TabBarIcon name="help-circle-outline" size={24} color={colors.text} />
          <ThemedText style={styles.menuText}>Help & Support</ThemedText>
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuItem}>
          <TabBarIcon name="log-out-outline" size={24} color={colors.text} />
          <ThemedText style={styles.menuText}>Log Out</ThemedText>
        </TouchableOpacity>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  profileHeader: {
    alignItems: 'center',
    paddingTop: 80,
    paddingBottom: 40,
  },
  userName: {
    marginTop: 10,
  },
  menu: {
    marginHorizontal: 20,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 20,
    borderBottomWidth: 1,
  },
  menuText: {
    marginLeft: 20,
    fontSize: 18,
  },
});
