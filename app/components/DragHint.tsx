import React from 'react';
import { Text } from 'react-native';

const DragHint = ({ isDarkMode }: { isDarkMode: boolean }) => {
  return (
    <Text
      style={{
        textAlign: 'center',
        fontSize: 14,
        marginTop: 40,
        color: isDarkMode ? '#5B5E7E' : '#9495A5',
      }}
    >
      Long press and drag to reorder list
    </Text>
  );
};

export default DragHint;