import React from 'react';
import { TouchableOpacity, Text, Animated } from 'react-native';

const SkipLink = ({ onPress, fadeAnim }: { onPress: () => void; fadeAnim: any }) => {
  return (
    <Animated.View style={{ opacity: fadeAnim, marginTop: 25 }}>
      <TouchableOpacity onPress={onPress}>
        <Text style={{ color: '#767992', fontSize: 14 }}>
          Skip for now
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
};

export default SkipLink;