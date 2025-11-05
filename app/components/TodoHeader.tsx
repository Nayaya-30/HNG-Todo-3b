import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Animated } from 'react-native';

const TodoHeader = ({ 
  isDarkMode, 
  headerAnim,
  onThemeToggle
}: { 
  isDarkMode: boolean; 
  headerAnim: any;
  onThemeToggle: () => void;
}) => {
  return (
    <Animated.View
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 32,
        transform: [{ translateY: headerAnim }],
        opacity: headerAnim,
      }}
    >
      <Text
        style={{
          color: 'white',
          fontSize: 36,
          fontWeight: 'bold',
          letterSpacing: 15,
        }}
      >
        TODO
      </Text>
      <TouchableOpacity
        onPress={onThemeToggle}
        activeOpacity={0.7}
        style={{
          width: 40,
          height: 40,
          borderRadius: 20,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Ionicons
          name={isDarkMode ? 'sunny' : 'moon'}
          size={26}
          color="white"
        />
      </TouchableOpacity>
    </Animated.View>
  );
};

export default TodoHeader;