import React from 'react';
import { TouchableOpacity, Text, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const WelcomeButton = ({ 
  onPress, 
  pulseAnim 
}: { 
  onPress: () => void; 
  pulseAnim: any;
}) => {
  return (
    <Animated.View
      style={{
        transform: [{ scale: pulseAnim }],
      }}
    >
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.8}
      >
        <LinearGradient
          colors={['#55DDFF', '#C058F3']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={{
            paddingHorizontal: 50,
            paddingVertical: 18,
            borderRadius: 30,
            shadowColor: '#C058F3',
            shadowOffset: { width: 0, height: 8 },
            shadowOpacity: 0.4,
            shadowRadius: 15,
            elevation: 8,
          }}
        >
          <Text
            style={{
              color: 'white',
              fontSize: 18,
              fontWeight: 'bold',
              textAlign: 'center',
            }}
          >
            Get Started
          </Text>
        </LinearGradient>
      </TouchableOpacity>
    </Animated.View>
  );
};

export default WelcomeButton;