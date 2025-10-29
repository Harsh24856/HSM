import React, { useState } from 'react';
import { StyleSheet, TextInput, View, FlatList, TouchableOpacity, Alert } from 'react-native';
import { ThemedView } from '@/components/themed-view';
import { useTheme } from '@react-navigation/native';
import { ThemedText } from '@/components/themed-text';

const RIDE_OPTIONS = [
  { id: '1', type: 'Standard', eta: '5 mins', price: '$12.50' },
  { id: '2', type: 'Comfort', eta: '7 mins', price: '$18.00' },
  { id: '3', type: 'XL', eta: '10 mins', price: '$25.00' },
  { id: '4', type: 'Pet', eta: '6 mins', price: '$15.50' },
];

export default function RideRequestScreen() {
  const [pickup, setPickup] = useState('');
  const [destination, setDestination] = useState('');
  const [selectedRide, setSelectedRide] = useState<string | null>(null);
  const { colors } = useTheme();

  const renderRideOption = ({ item }: { item: typeof RIDE_OPTIONS[0] }) => {
    const isSelected = item.id === selectedRide;
    return (
      <TouchableOpacity
        style={[
          styles.rideOption,
          { backgroundColor: isSelected ? colors.primary : colors.card },
        ]}
        onPress={() => setSelectedRide(item.id)}
      >
        <View>
          <ThemedText style={[styles.rideType, { color: isSelected ? 'white' : colors.text }]}>{item.type}</ThemedText>
          <ThemedText style={{ color: isSelected ? 'white' : colors.text }}>{item.eta}</ThemedText>
        </View>
        <ThemedText style={[styles.ridePrice, { color: isSelected ? 'white' : colors.text }]}>{item.price}</ThemedText>
      </TouchableOpacity>
    );
  };

  return (
    <ThemedView style={styles.container}>
      <View style={styles.inputContainer}>
        <TextInput
          style={[styles.input, { backgroundColor: colors.card, color: colors.text }]}
          placeholder="Enter pickup location"
          value={pickup}
          onChangeText={setPickup}
        />
        <TextInput
          style={[styles.input, { backgroundColor: colors.card, color: colors.text }]}
          placeholder="Enter destination"
          value={destination}
          onChangeText={setDestination}
        />
      </View>
      <FlatList
        data={RIDE_OPTIONS}
        renderItem={renderRideOption}
        keyExtractor={(item) => item.id}
        style={styles.list}
      />
      <TouchableOpacity
        style={[styles.confirmButton, { backgroundColor: colors.primary }]}
        onPress={() => Alert.alert('Ride Confirmed', 'Your ride is on the way!')}
        disabled={!selectedRide}
      >
        <ThemedText style={styles.confirmButtonText}>Confirm Ride</ThemedText>
      </TouchableOpacity>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  inputContainer: {
    padding: 20,
    paddingTop: 60,
  },
  input: {
    height: 50,
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 18,
    marginBottom: 15,
  },
  list: {
    flex: 1,
  },
  rideOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    marginHorizontal: 20,
    marginBottom: 10,
    borderRadius: 10,
  },
  rideType: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  ridePrice: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  confirmButton: {
    padding: 20,
    margin: 20,
    borderRadius: 10,
    alignItems: 'center',
  },
  confirmButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
