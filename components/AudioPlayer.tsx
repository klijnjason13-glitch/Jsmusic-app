import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, Platform } from 'react-native';
import { Audio } from 'expo-av';
import { Play, Pause, Square, VolumeX, Volume2, Timer } from 'lucide-react-native';
import Slider from '@react-native-community/slider';
import { useAudioStore } from '@/store/audioStore';
import { SleepTimer } from './SleepTimer';

export function AudioPlayer() {
  const { 
    currentStation, 
    isPlaying, 
    setIsPlaying, 
    volume, 
    setVolume,
    isMuted,
    setIsMuted
  } = useAudioStore();
  
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showVolumeControl, setShowVolumeControl] = useState(false);
  const [showSleepTimer, setShowSleepTimer] = useState(false);

  useEffect(() => {
    setupAudio();
    return () => {
      if (sound) {
        sound.unloadAsync();
      }
    };
  }, []);

  useEffect(() => {
    if (sound) {
      sound.setVolumeAsync(isMuted ? 0 : volume);
    }
  }, [volume, isMuted, sound]);

  const setupAudio = async () => {
    try {
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: false,
        staysActiveInBackground: true,
        playsInSilentModeIOS: true,
        shouldDuckAndroid: true,
        playThroughEarpieceAndroid: false,
      });
    } catch (error) {
      console.error('Error setting up audio:', error);
    }
  };

  const loadStation = async (stationUrl: string) => {
    try {
      setIsLoading(true);
      
      if (sound) {
        await sound.unloadAsync();
        setSound(null);
      }

      const { sound: newSound } = await Audio.Sound.createAsync(
        { uri: stationUrl },
        { 
          shouldPlay: true,
          volume: isMuted ? 0 : volume,
          isLooping: false,
        }
      );

      setSound(newSound);
      setIsPlaying(true);
    } catch (error) {
      console.error('Error loading station:', error);
      setIsPlaying(false);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePlayPause = async () => {
    if (!currentStation) return;

    try {
      if (!sound) {
        await loadStation(currentStation.url);
        return;
      }

      if (isPlaying) {
        await sound.pauseAsync();
        setIsPlaying(false);
      } else {
        await sound.playAsync();
        setIsPlaying(true);
      }
    } catch (error) {
      console.error('Error playing/pausing:', error);
    }
  };

  const handleStop = async () => {
    try {
      if (sound) {
        await sound.stopAsync();
        await sound.unloadAsync();
        setSound(null);
      }
      setIsPlaying(false);
    } catch (error) {
      console.error('Error stopping:', error);
    }
  };

  const handleVolumeChange = (value: number) => {
    setVolume(value);
    if (isMuted && value > 0) {
      setIsMuted(false);
    }
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  // Load new station when currentStation changes
  useEffect(() => {
    if (currentStation && currentStation.url) {
      loadStation(currentStation.url);
    }
  }, [currentStation?.id]);

  if (!currentStation) {
    return null;
  }

  return (
    <>
      <View style={styles.container}>
        <View style={styles.stationInfo}>
          <Image source={{ uri: currentStation.image }} style={styles.stationImage} />
          <View style={styles.textInfo}>
            <Text style={styles.stationName} numberOfLines={1}>
              {currentStation.name}
            </Text>
            <Text style={styles.stationGenre}>{currentStation.genre}</Text>
          </View>
        </View>

        <View style={styles.controls}>
          <TouchableOpacity 
            style={styles.controlButton}
            onPress={() => setShowSleepTimer(true)}
          >
            <Timer size={20} color="#6B7280" />
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.controlButton}
            onPress={() => setShowVolumeControl(!showVolumeControl)}
          >
            {isMuted ? (
              <VolumeX size={20} color="#6B7280" />
            ) : (
              <Volume2 size={20} color="#6B7280" />
            )}
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.playButton}
            onPress={handlePlayPause}
            disabled={isLoading}
          >
            {isLoading ? (
              <View style={styles.loadingIndicator} />
            ) : isPlaying ? (
              <Pause size={24} color="#FFFFFF" />
            ) : (
              <Play size={24} color="#FFFFFF" />
            )}
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.controlButton}
            onPress={handleStop}
          >
            <Square size={20} color="#6B7280" />
          </TouchableOpacity>
        </View>
      </View>

      {showVolumeControl && (
        <View style={styles.volumeContainer}>
          <TouchableOpacity onPress={toggleMute} style={styles.muteButton}>
            {isMuted ? (
              <VolumeX size={20} color="#6B7280" />
            ) : (
              <Volume2 size={20} color="#1E40AF" />
            )}
          </TouchableOpacity>
          <Slider
            style={styles.volumeSlider}
            minimumValue={0}
            maximumValue={1}
            value={isMuted ? 0 : volume}
            onValueChange={handleVolumeChange}
            minimumTrackTintColor="#1E40AF"
            maximumTrackTintColor="#E5E7EB"
            thumbStyle={styles.sliderThumb}
          />
          <Text style={styles.volumeText}>
            {Math.round((isMuted ? 0 : volume) * 100)}%
          </Text>
        </View>
      )}

      <SleepTimer 
        visible={showSleepTimer}
        onClose={() => setShowSleepTimer(false)}
        onTimerSet={handleStop}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    alignItems: 'center',
    paddingBottom: Platform.OS === 'ios' ? 35 : 15,
  },
  stationInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  stationImage: {
    width: 50,
    height: 50,
    borderRadius: 8,
  },
  textInfo: {
    flex: 1,
    marginLeft: 12,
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
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  controlButton: {
    padding: 8,
    marginHorizontal: 2,
  },
  playButton: {
    backgroundColor: '#1E40AF',
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 10,
  },
  loadingIndicator: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    borderTopColor: 'transparent',
    borderRadius: 12,
  },
  volumeContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    alignItems: 'center',
  },
  muteButton: {
    padding: 5,
  },
  volumeSlider: {
    flex: 1,
    height: 40,
    marginHorizontal: 15,
  },
  sliderThumb: {
    backgroundColor: '#1E40AF',
    width: 20,
    height: 20,
  },
  volumeText: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '600',
    width: 40,
    textAlign: 'center',
  },
});