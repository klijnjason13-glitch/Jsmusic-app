import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  Modal,
  Dimensions 
} from 'react-native';
import { X, Clock } from 'lucide-react-native';

interface SleepTimerProps {
  visible: boolean;
  onClose: () => void;
  onTimerSet: () => void;
}

export function SleepTimer({ visible, onClose, onTimerSet }: SleepTimerProps) {
  const [selectedMinutes, setSelectedMinutes] = useState(30);
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [remainingTime, setRemainingTime] = useState(0);

  const timerOptions = [15, 30, 45, 60, 90, 120];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isTimerActive && remainingTime > 0) {
      interval = setInterval(() => {
        setRemainingTime((prev) => {
          if (prev <= 1) {
            setIsTimerActive(false);
            onTimerSet();
            onClose();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [isTimerActive, remainingTime, onTimerSet, onClose]);

  const startTimer = () => {
    setRemainingTime(selectedMinutes * 60);
    setIsTimerActive(true);
    onClose();
  };

  const cancelTimer = () => {
    setIsTimerActive(false);
    setRemainingTime(0);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.title}>Sleep Timer</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <X size={24} color="#6B7280" />
            </TouchableOpacity>
          </View>

          {isTimerActive ? (
            <View style={styles.activeTimer}>
              <Clock size={48} color="#1E40AF" />
              <Text style={styles.timerText}>{formatTime(remainingTime)}</Text>
              <Text style={styles.timerSubtext}>Audio will stop automatically</Text>
              <TouchableOpacity style={styles.cancelButton} onPress={cancelTimer}>
                <Text style={styles.cancelButtonText}>Cancel Timer</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.timerSetup}>
              <Text style={styles.subtitle}>Select duration</Text>
              <View style={styles.optionsGrid}>
                {timerOptions.map((minutes) => (
                  <TouchableOpacity
                    key={minutes}
                    style={[
                      styles.timerOption,
                      selectedMinutes === minutes && styles.timerOptionSelected
                    ]}
                    onPress={() => setSelectedMinutes(minutes)}
                  >
                    <Text style={[
                      styles.timerOptionText,
                      selectedMinutes === minutes && styles.timerOptionTextSelected
                    ]}>
                      {minutes}m
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
              <TouchableOpacity style={styles.startButton} onPress={startTimer}>
                <Text style={styles.startButtonText}>Start Timer</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  container: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingHorizontal: 20,
    paddingBottom: 40,
    maxHeight: Dimensions.get('window').height * 0.6,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
  },
  closeButton: {
    padding: 5,
  },
  activeTimer: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  timerText: {
    fontSize: 48,
    fontWeight: '300',
    color: '#1E40AF',
    marginTop: 20,
    marginBottom: 10,
  },
  timerSubtext: {
    fontSize: 16,
    color: '#6B7280',
    marginBottom: 30,
  },
  cancelButton: {
    backgroundColor: '#EF4444',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 25,
  },
  cancelButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  timerSetup: {
    paddingVertical: 20,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    marginBottom: 20,
    textAlign: 'center',
  },
  optionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  timerOption: {
    width: '30%',
    backgroundColor: '#F3F4F6',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 10,
  },
  timerOptionSelected: {
    backgroundColor: '#1E40AF',
  },
  timerOptionText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6B7280',
  },
  timerOptionTextSelected: {
    color: '#FFFFFF',
  },
  startButton: {
    backgroundColor: '#1E40AF',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  startButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});