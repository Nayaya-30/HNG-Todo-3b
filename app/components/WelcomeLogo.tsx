import React from 'react';
import { View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const WelcomeLogo = ({ spin, scaleAnim }: { spin: any; scaleAnim: any }) => {
  return (
    <View
      style={{
        marginBottom: 40,
        transform: [{ rotate: spin }, { scale: scaleAnim }],
      }}
    >
      <LinearGradient
        colors={['#55DDFF', '#C058F3']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{
          width: 120,
          height: 120,
          borderRadius: 60,
          alignItems: 'center',
          justifyContent: 'center',
          shadowColor: '#C058F3',
          shadowOffset: { width: 0, height: 10 },
          shadowOpacity: 0.5,
          shadowRadius: 20,
          elevation: 10,
        }}
      >
        <Ionicons name="checkmark-done" size={60} color="white" />
      </LinearGradient>
    </View>
  );
};

export default WelcomeLogo;