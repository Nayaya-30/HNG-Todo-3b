import React from 'react';
import { Text } from 'react-native';

const WelcomeTitle = ({ scaleAnim }: { scaleAnim: any }) => {
  return (
    <Text
      style={{
        fontSize: 48,
        fontWeight: 'bold',
        color: 'white',
        letterSpacing: 10,
        marginBottom: 15,
        transform: [{ scale: scaleAnim }],
      }}
    >
      TODO
    </Text>
  );
};

export default WelcomeTitle;