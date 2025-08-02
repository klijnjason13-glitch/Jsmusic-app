import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { Play, Heart, Users } from 'lucide-react-native';
import { AudioPlayer } from '@/components/AudioPlayer';
import { useAudioStore } from '@/store/audioStore';

export default function FavoritesScreen() {
  const { favorites, playStation, toggleFavorite } = useAudioStore();

  const allStations = [
    {
      id: '1',
      name: 'JS Music Classical',
      genre: 'Classical',
      url: 'https://stream.radio.co/s2c5f5e4c5/listen',
      image: 'https://images.pexels.com/photos/1751731/pexels-photo-1751731.jpeg?auto=compress&cs=tinysrgb&w=400',
      listeners: 2300,
    },
    {
      id: '2',
      name: 'JS Worship Radio',
      genre: 'Religious',
      url: 'https://stream.radio.co/s2c5f5e4c5/listen',
      image: 'https://images.pexels.com/photos/1366919/pexels-photo-1366919.jpeg?auto=compress&cs=tinysrgb&w=400',
      listeners: 1800,
    },
    {
      id: '3',
      name: 'JS Chill Lounge',
      genre: 'Ambient',
      url: 'https://stream.radio.co/s2c5f5e4c5/listen',
      image: 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=400',
      listeners: 3100,
    },
    {
      id: '4',
      name: 'JS Gospel Hour',
      genre: 'Gospel',
      url: 'https://stream.radio.co/s2c5f5e4c5/listen',
      image: 'https://images.pexels.com/photos/1407322/pexels-photo-1407322.jpeg?auto=compress&cs=tinysrgb&w=400',
      listeners: 1500,
    },
    {
      id: '5',
      name: 'JS Jazz Collection',
      genre: 'Jazz',
      url: 'https://stream.radio.co/s2c5f5e4c5/listen',
      image: 'https://images.pexels.com/photos/1309240/pexels-photo-1309240.jpeg?auto=compress&cs=tinysrgb&w=400',
      listeners: 2700,
    },
    {
      id: '6',
      name: 'JS Meditation Sounds',
      genre: 'Ambient',
      url: 'https://stream.radio.co/s2c5f5e4c5/listen',
      image: 'https://images.pexels.com/photos/2123391/pexels-photo-2123391.jpeg?auto=compress&cs=tinysrgb&w=400',
      listeners: 1200,
    },
  ];

  const favoriteStations = allStations.filter(station => favorites.includes(station.id));

  const handlePlayStation = (station: any) => {
    playStation(station);
  };

  const handleToggleFavorite = (stationId: string) => {
    toggleFavorite(stationId);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Favorite Stations</Text>
        <Text style={styles.headerSubtitle}>
          {favoriteStations.length} {favoriteStations.length === 1 ? 'station' : 'stations'}
        </Text>
      </View>

      <ScrollView style={styles.stationsList} showsVerticalScrollIndicator={false}>
        {favoriteStations.length > 0 ? (
          favoriteStations.map((station) => (
            <TouchableOpacity 
              key={station.id} 
              style={styles.stationCard}
              onPress={() => handlePlayStation(station)}
            >
              <Image source={{ uri: station.image }} style={styles.stationImage} />
              <View style={styles.stationInfo}>
                <Text style={styles.stationName}>{station.name}</Text>
                <Text style={styles.stationGenre}>{station.genre}</Text>
                <View style={styles.listenersContainer}>
                  <Users size={14} color="#9CA3AF" />
                  <Text style={styles.listeners}>{station.listeners.toLocaleString()}</Text>
                </View>
              </View>
              <View style={styles.stationActions}>
                <TouchableOpacity 
                  style={styles.favoriteButton}
                  onPress={() => handleToggleFavorite(station.id)}
                >
                  <Heart 
                    size={20} 
                    color="#EF4444"
                    fill="#EF4444"
                  />
                </TouchableOpacity>
                <TouchableOpacity style={styles.playButton}>
                  <Play size={20} color="#FFFFFF" />
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          ))
        ) : (
          <View style={styles.emptyState}>
            <Heart size={64} color="#D1D5DB" />
            <Text style={styles.emptyTitle}>No Favorite Stations</Text>
            <Text style={styles.emptySubtitle}>
              Tap the heart icon on any station to add it to your favorites
            </Text>
          </View>
        )}
      </ScrollView>

      <AudioPlayer />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    backgroundColor: '#FFFFFF',
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#6B7280',
  },
  stationsList: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  stationCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 15,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
  },
  stationImage: {
    width: 60,
    height: 60,
    borderRadius: 10,
  },
  stationInfo: {
    flex: 1,
    marginLeft: 15,
    justifyContent: 'center',
  },
  stationName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  stationGenre: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 4,
  },
  listenersContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  listeners: {
    fontSize: 12,
    color: '#9CA3AF',
    marginLeft: 4,
  },
  stationActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  favoriteButton: {
    padding: 8,
    marginRight: 5,
  },
  playButton: {
    backgroundColor: '#1E40AF',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#6B7280',
    marginTop: 20,
    marginBottom: 10,
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#9CA3AF',
    textAlign: 'center',
    paddingHorizontal: 40,
    lineHeight: 24,
  },
});