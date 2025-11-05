import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const WelcomeFeatures = ({ fadeAnim, scaleAnim }: { fadeAnim: any; scaleAnim: any }) => {
  return (
    <View
      style={{
        marginBottom: 60,
        opacity: fadeAnim,
        transform: [{ scale: scaleAnim }],
      }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 15 }}>
        <LinearGradient
          colors={['#55DDFF', '#C058F3']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{
            width: 30,
            height: 30,
            borderRadius: 15,
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: 15,
          }}
        >
          <Ionicons name="flash" size={16} color="white" />
        </LinearGradient>
        <Text style={{ color: '#C8CBE7', fontSize: 16 }}>
          Quick & Easy Task Management
        </Text>
      </View>

      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 15 }}>
        <LinearGradient
          colors={['#55DDFF', '#C058F3']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{
            width: 30,
            height: 30,
            borderRadius: 15,
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: 15,
          }}
        >
          <Ionicons name="sync" size={16} color="white" />
        </LinearGradient>
        <Text style={{ color: '#C8CBE7', fontSize: 16 }}>
          Real-time Sync Across Devices
        </Text>
      </View>

      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <LinearGradient
          colors={['#55DDFF', '#C058F3']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{
            width: 30,
            height: 30,
            borderRadius: 15,
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: 15,
          }}
        >
          <Ionicons name="color-palette" size={16} color="white" />
        </LinearGradient>
        <Text style={{ color: '#C8CBE7', fontSize: 16 }}>
          Beautiful Dark & Light Themes
        </Text>
      </View>
    </View>
  );
};

export default WelcomeFeatures;