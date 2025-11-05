import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

const TodoFooter = ({ 
  isDarkMode,
  activeCount,
  onClearCompleted
}: { 
  isDarkMode: boolean;
  activeCount: number;
  onClearCompleted: () => void;
}) => {
  return (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 16,
        borderBottomLeftRadius: 8,
        borderBottomRightRadius: 8,
        backgroundColor: isDarkMode ? '#25273D' : '#FFFFFF',
        shadowColor: isDarkMode ? '#000' : '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
      }}
    >
      <Text
        style={{
          fontSize: 14,
          color: isDarkMode ? '#5B5E7E' : '#9495A5',
        }}
      >
        {activeCount} items left
      </Text>
      <TouchableOpacity onPress={onClearCompleted} activeOpacity={0.7}>
        <Text
          style={{
            fontSize: 14,
            color: isDarkMode ? '#5B5E7E' : '#9495A5',
          }}
        >
          Clear Completed
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default TodoFooter;