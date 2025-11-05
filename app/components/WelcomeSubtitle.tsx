import React from 'react';
import { Text } from 'react-native';

const WelcomeSubtitle = ({ fadeAnim }: { fadeAnim: any }) => {
  return (
    <Text
      style={{
        fontSize: 18,
        color: '#C8CBE7',
        textAlign: 'center',
        marginBottom: 50,
        lineHeight: 26,
        opacity: fadeAnim,
      }}
    >
      Organize your day, accomplish your goals,{'\n'}
      and make every moment count
    </Text>
  );
};

export default WelcomeSubtitle;