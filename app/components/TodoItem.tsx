import React, { useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

interface Todo {
  _id: string;
  text: string;
  completed: boolean;
  order: number;
}

// Todo Item Component with animations
const TodoItem = ({
  item,
  isDarkMode,
  onToggle,
  onRemove,
  drag,
  isActive,
}: {
  item: Todo;
  isDarkMode: boolean;
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
  drag: () => void;
  isActive: boolean;
}) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const checkboxScale = useRef(new Animated.Value(item.completed ? 1 : 0)).current;

  useEffect(() => {
    // Entry animation
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  useEffect(() => {
    Animated.spring(checkboxScale, {
      toValue: item.completed ? 1 : 0,
      friction: 4,
      tension: 100,
      useNativeDriver: true,
    }).start();
  }, [item.completed]);

  const handleToggle = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 3,
        useNativeDriver: true,
      }),
    ]).start();
    onToggle(item._id);
  };

  const handleRemove = () => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 0.8,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: -50,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start(() => onRemove(item._id));
  };

  return (
    <Animated.View
      style={{
        opacity: fadeAnim,
        transform: [
          { scale: scaleAnim },
          { translateX: slideAnim }
        ],
      }}
    >
      <TouchableOpacity
        onLongPress={drag}
        disabled={isActive}
        activeOpacity={0.9}
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingHorizontal: 16,
          paddingVertical: 16,
          backgroundColor: isDarkMode ? '#25273D' : '#FFFFFF',
          borderBottomWidth: 1,
          borderBottomColor: isDarkMode ? '#393A4B' : '#E3E4F1',
        }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
          <TouchableOpacity
            onPress={handleToggle}
            activeOpacity={0.7}
            style={{
              width: 20,
              height: 20,
              borderRadius: 10,
              marginRight: 12,
              alignItems: 'center',
              justifyContent: 'center',
              borderWidth: item.completed ? 0 : 1,
              borderColor: isDarkMode ? '#767992' : '#D1D2DA',
              overflow: 'hidden',
            }}
          >
            {item.completed ? (
              <Animated.View style={{ transform: [{ scale: checkboxScale }] }}>
                <LinearGradient
                  colors={['#55DDFF', '#C058F3']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={{
                    width: 20,
                    height: 20,
                    borderRadius: 10,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Ionicons name="checkmark" size={14} color="white" />
                </LinearGradient>
              </Animated.View>
            ) : null}
          </TouchableOpacity>
          <Text
            style={{
              fontSize: 16,
              flex: 1,
              textDecorationLine: item.completed ? 'line-through' : 'none',
              color: item.completed
                ? isDarkMode
                  ? '#4D5067'
                  : '#D1D2DA'
                : isDarkMode
                  ? '#C8CBE7'
                  : '#494C6B',
            }}
          >
            {item.text}
          </Text>
        </View>
        <TouchableOpacity onPress={handleRemove} style={{ padding: 8 }}>
          <Ionicons
            name="close"
            size={18}
            color={isDarkMode ? '#5B5E7E' : '#9495A5'}
          />
        </TouchableOpacity>
      </TouchableOpacity>
    </Animated.View>
  );
};

export default TodoItem;