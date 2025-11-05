import React from 'react';
import { View, TextInput, TouchableOpacity, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const TodoInput = ({ 
  isDarkMode, 
  inputText, 
  setInputText, 
  onAddTodo,
  inputScaleAnim
}: { 
  isDarkMode: boolean;
  inputText: string;
  setInputText: (text: string) => void;
  onAddTodo: () => void;
  inputScaleAnim: any;
}) => {
  return (
    <Animated.View
      style={{
        transform: [{ scale: inputScaleAnim }],
      }}
    >
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          marginBottom: 20,
          borderRadius: 8,
          paddingHorizontal: 16,
          backgroundColor: isDarkMode ? '#25273D' : '#FFFFFF',
          shadowColor: isDarkMode ? '#000' : '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 8,
          elevation: 3,
        }}
      >
        <TouchableOpacity
          onPress={onAddTodo}
          activeOpacity={0.7}
          style={{
            width: 20,
            height: 20,
            borderRadius: 10,
            marginRight: 12,
            borderWidth: 1,
            borderColor: isDarkMode ? '#767992' : '#D1D2DA',
          }}
        />
        <TextInput
          value={inputText}
          onChangeText={setInputText}
          onSubmitEditing={onAddTodo}
          placeholder="Create a new todo..."
          placeholderTextColor={isDarkMode ? '#767992' : '#9495A5'}
          style={{
            flex: 1,
            paddingVertical: 16,
            fontSize: 16,
            color: isDarkMode ? '#C8CBE7' : '#494C6B',
          }}
        />
      </View>
    </Animated.View>
  );
};

export default TodoInput;