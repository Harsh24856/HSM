import React from 'react';
import { StyleSheet, FlatList, View } from 'react-native';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { useTheme } from '@react-navigation/native';

const PAST_RIDES = [
  { id: '1', date: 'October 28, 2025', from: '123 Main St', to: '456 Oak Ave', price: '$15.75' },
  { id: '2', date: 'October 27, 2025', from: '789 Pine Ln', to: '101 Maple Rd', price: '$22.50' },
  { id: '3', date: 'October 26, 2025', from: '212 Birch Blvd', to: '333 Elm St', price: '$12.00' },
  { id: '4', date: 'October 25, 2025', from: '444 Cedar Ct', to: '555 Spruce Way', price: '$35.20' },
];

export default function ActivityScreen() {
  const { colors } = useTheme();

  const renderRide = ({ item }: { item: typeof PAST_RIDES[0] }) => (
    <View style={[styles.rideContainer, { backgroundColor: colors.card }]}>
      <ThemedText style={styles.date}>{item.date}</ThemedText>
      <View style={styles.locations}>
        <ThemedText>{item.from} to {item.to}</ThemedText>
      </View>
      <ThemedText style={styles.price}>{item.price}</ThemedText>
    </View>
  );

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>Your Activity</ThemedText>
      <FlatList
        data={PAST_RIDES}
        renderItem={renderRide}
        keyExtractor={(item) => item.id}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
  },
  title: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  rideContainer: {
    padding: 20,
    marginHorizontal: 20,
    marginBottom: 15,
    borderRadius: 10,
  },
  date: {
    fontWeight: 'bold',
    marginBottom: 5,
  },
  locations: {
    marginBottom: 5,
  },
  price: {
    fontWeight: 'bold',
    textAlign: 'right',
  },
});
