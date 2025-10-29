import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, TouchableOpacity, View, Alert, TextInput } from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';
import * as Location from 'expo-location';
import { ThemedView } from '@/components/themed-view';
import { useTheme } from '@react-navigation/native';
import { useRef } from 'react';

export default function HomeScreen() {
  const mapRef = useRef<MapView>(null);
  const [location, setLocation] = useState<Location.LocationObject | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [destination, setDestination] = useState<string>('');
  const [routeCoordinates, setRouteCoordinates] = useState<any[]>([]);
  const [destinationMarker, setDestinationMarker] = useState<any>(null);
  const { colors } = useTheme();

  useEffect(() => {
    let subscription: Location.LocationSubscription | undefined;

    const startLocationTracking = async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setErrorMsg('Permission to access location was denied');
        return;
      }

      subscription = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.High,
          timeInterval: 5000,
          distanceInterval: 10,
        },
        (newLocation) => {
          setLocation(newLocation);
        }
      );
    };

    startLocationTracking();

    return () => {
      if (subscription) {
        subscription.remove();
      }
    };
  }, []);

  const calculateRoute = async () => {
    if (location && destination) {
      try {
        // Geocode destination
        const geoResponse = await fetch(
          `https://nominatim.openstreetmap.org/search?q=${destination}&format=json&limit=1`
        );
        const geoData = await geoResponse.json();

        if (geoData.length > 0) {
          const { lat, lon } = geoData[0];
          const destinationCoords = { latitude: parseFloat(lat), longitude: parseFloat(lon) };
          setDestinationMarker(destinationCoords);
          // Get route from OSRM
          const osrmResponse = await fetch(
            `http://router.project-osrm.org/route/v1/driving/${location.coords.longitude},${location.coords.latitude};${destinationCoords.longitude},${destinationCoords.latitude}?overview=full&geometries=geojson`
          );
          const osrmData = await osrmResponse.json();

          if (osrmData.routes && osrmData.routes.length > 0) {
            const coordinates = osrmData.routes[0].geometry.coordinates.map((coord: any) => ({
              latitude: coord[1],
              longitude: coord[0],
            }));
            setRouteCoordinates(coordinates);
            mapRef.current?.fitToCoordinates(coordinates, {
              edgePadding: { top: 150, right: 50, bottom: 100, left: 50 },
              animated: true,
            });
          }
        }
      } catch (error) {
        console.error('Error calculating route:', error);
        Alert.alert('Error', 'Could not calculate route. Please try again.');
      }
    }
  };

  let text = 'Waiting..';
  if (errorMsg) {
    text = errorMsg;
  } else if (location) {
    text = JSON.stringify(location);
  }

  return (
    <ThemedView style={styles.container}>
      <View style={styles.searchContainer}>
        <TextInput
          style={[styles.input, { borderColor: colors.border, color: colors.text, backgroundColor: colors.background }]}
          placeholder="Enter destination"
          value={destination}
          onChangeText={setDestination}
          onSubmitEditing={calculateRoute}
        />
      </View>
      {location ? (
        <MapView
          ref={mapRef}
          style={styles.map}
          region={{
            latitude: location.coords.latitude,
            longitude: location.coords.longitude,
            latitudeDelta: 0.0922,
            longitudeDelta: 0.0421,
          }}
        >
          <Marker
            coordinate={{
              latitude: location.coords.latitude,
              longitude: location.coords.longitude,
            }}
            title="You are here"
          />
          {destinationMarker && (
            <Marker
              coordinate={destinationMarker}
              title="Destination"
              pinColor={colors.primary}
            />
          )}
          {routeCoordinates.length > 0 && (
            <Polyline
              coordinates={routeCoordinates}
              strokeColor={colors.primary}
              strokeWidth={4}
            />
          )}
        </MapView>
      ) : (
        <Text>{text}</Text>
      )}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: colors.primary }]}
          onPress={() => Alert.alert('SOS', 'SOS button pressed. Help is on the way!')}
        >
          <Text style={styles.buttonText}>SOS</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: colors.primary }]}
          onPress={() => Alert.alert('Request Ride', 'Finding a driver near you.')}
        >
          <Text style={styles.buttonText}>Request Ride</Text>
        </TouchableOpacity>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
  searchContainer: {
    position: 'absolute',
    top: 50,
    width: '90%',
    zIndex: 1,
  },
  input: {
    borderWidth: 1,
    padding: 15,
    borderRadius: 10,
    fontSize: 16,
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 50,
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  button: {
    padding: 15,
    borderRadius: 10,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
});
