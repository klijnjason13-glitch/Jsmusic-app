import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Play, Heart, Radio } from 'lucide-react-native';
import { AudioPlayer } from '@/components/AudioPlayer';
import { useAudioStore } from '@/store/audioStore';

export default function HomeScreen() {
  const { isPlaying, currentStation } = useAudioStore();

  const featuredStations = [
    {
      id: '1',
      name: 'JS Music Classical',
      genre: 'Classical',
      listeners: '2.3K',
      image: 'https://images.pexels.com/photos/1751731/pexels-photo-1751731.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      id: '2', 
      name: 'JS Worship Radio',
      genre: 'Religious',
      listeners: '1.8K',
      image: 'https://images.pexels.com/photos/1366919/pexels-photo-1366919.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      id: '3',
      name: 'JS Chill Lounge',
      genre: 'Ambient',
      listeners: '3.1K',
      image: 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
  ];

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#1E40AF', '#3B82F6']}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <View style={styles.logoContainer}>
            <View style={styles.logoBackground}>
              <Text style={styles.logoText}>JS</Text>
            </View>
            <Text style={styles.brandText}>MUSIC</Text>
          </View>
          <Text style={styles.tagline}>Verbeter je geestelijke welzijn</Text>
          <Text style={styles.subtitle}>Luister naar inspirerende religieuze muziek</Text>
        </View>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Now Playing</Text>
          {currentStation ? (
            <View style={styles.nowPlayingCard}>
              <Image 
                source={{ uri: currentStation.image }}
                style={styles.nowPlayingImage}
              />
              <View style={styles.nowPlayingInfo}>
                <Text style={styles.nowPlayingStation}>{currentStation.name}</Text>
                <Text style={styles.nowPlayingGenre}>{currentStation.genre}</Text>
                <View style={styles.playingIndicator}>
                  <View style={[styles.dot, isPlaying && styles.dotActive]} />
                  <Text style={styles.liveText}>LIVE</Text>
                </View>
              </View>
            </View>
          ) : (
            <View style={styles.noPlayingCard}>
              <Radio size={48} color="#6B7280" />
              <Text style={styles.noPlayingText}>Select a station to start listening</Text>
            </View>
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Featured Stations</Text>
          {featuredStations.map((station) => (
            <TouchableOpacity key={station.id} style={styles.stationCard}>
              <Image source={{ uri: station.image }} style={styles.stationImage} />
              <View style={styles.stationInfo}>
                <Text style={styles.stationName}>{station.name}</Text>
                <Text style={styles.stationGenre}>{station.genre}</Text>
                <Text style={styles.listeners}>{station.listeners} listeners</Text>
              </View>
              <View style={styles.stationActions}>
                <TouchableOpacity style={styles.actionButton}>
                  <Heart size={20} color="#6B7280" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.playButton}>
                  <Play size={20} color="#FFFFFF" />
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          ))}
        </View>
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
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 20,
  },
  headerContent: {
    alignItems: 'center',
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  logoBackground: {
    width: 40,
    height: 40,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  logoText: {
    fontSize: 18,
    fontWeight: '900',
    color: '#1E40AF',
  },
  brandText: {
    fontSize: 24,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 2,
  },
  tagline: {
    fontSize: 16,
    color: '#DBEAFE',
    textAlign: 'center',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    color: '#BFDBFE',
    textAlign: 'center',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  section: {
    marginVertical: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 15,
  },
  nowPlayingCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  nowPlayingImage: {
    width: 60,
    height: 60,
    borderRadius: 10,
  },
  nowPlayingInfo: {
    flex: 1,
    marginLeft: 15,
    justifyContent: 'center',
  },
  nowPlayingStation: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 5,
  },
  nowPlayingGenre: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 5,
  },
  playingIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#6B7280',
    marginRight: 5,
  },
  dotActive: {
    backgroundColor: '#EF4444',
  },
  liveText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6B7280',
  },
  noPlayingCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  noPlayingText: {
    fontSize: 16,
    color: '#6B7280',
    marginTop: 10,
    textAlign: 'center',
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
    width: 50,
    height: 50,
    borderRadius: 8,
  },
  stationInfo: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },
  stationName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 2,
  },
  stationGenre: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 2,
  },
  listeners: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  stationActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButton: {
    padding: 8,
    marginRight: 5,
  },
  playButton: {
    backgroundColor: '#1E40AF',
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
});