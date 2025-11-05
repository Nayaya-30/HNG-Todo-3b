import React, { useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, Animated } from 'react-native';
import { Dimensions } from 'react-native';

type FilterType = 'all' | 'active' | 'completed';

const TodoFilter = ({ 
  isDarkMode,
  filter,
  onFilterChange,
  filterUnderlineAnim
}: { 
  isDarkMode: boolean;
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  filterUnderlineAnim: any;
}) => {
  const { width } = Dimensions.get('window');
  const filterWidth = (width - 64) / 3; // 64 = padding (32 * 2)

  return (
    <View
      style={{
        paddingHorizontal: 16,
        paddingVertical: 16,
        marginTop: 16,
        borderRadius: 8,
        backgroundColor: isDarkMode ? '#25273D' : '#FFFFFF',
        shadowColor: isDarkMode ? '#000' : '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
      }}
    >
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'center',
          alignItems: 'center',
          position: 'relative',
        }}
      >
        {(['all', 'active', 'completed'] as FilterType[]).map((f, index) => {
          const isActive = filter === f;
          const scaleAnim = useRef(new Animated.Value(isActive ? 1 : 0.95)).current;

          useEffect(() => {
            Animated.spring(scaleAnim, {
              toValue: isActive ? 1 : 0.95,
              friction: 5,
              useNativeDriver: true,
            }).start();
          }, [isActive]);

          return (
            <Animated.View
              key={f}
              style={{
                flex: 1,
                transform: [{ scale: scaleAnim }],
              }}
            >
              <TouchableOpacity
                onPress={() => onFilterChange(f)}
                activeOpacity={0.7}
                style={{
                  paddingVertical: 8,
                  paddingHorizontal: 12,
                  alignItems: 'center',
                  borderRadius: 6,
                  backgroundColor: isActive
                    ? isDarkMode
                      ? 'rgba(58, 124, 253, 0.1)'
                      : 'rgba(58, 124, 253, 0.05)'
                    : 'transparent',
                }}
              >
                <Text
                  style={{
                    fontSize: 14,
                    fontWeight: 'bold',
                    color: isActive
                      ? '#3A7CFD'
                      : isDarkMode
                        ? '#5B5E7E'
                        : '#9495A5',
                  }}
                >
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                </Text>
              </TouchableOpacity>
            </Animated.View>
          );
        })}
      </View>

      {/* Animated underline indicator */}
      <Animated.View
        style={{
          position: 'absolute',
          bottom: 12,
          left: 16,
          width: '30%',
          height: 3,
          borderRadius: 2,
          backgroundColor: '#3A7CFD',
          transform: [
            {
              translateX: filterUnderlineAnim.interpolate({
                inputRange: [-0.05, 0.98, 2],
                outputRange: [0, filterWidth, filterWidth * 2], // Adjust based on screen width
              }),
            },
          ],
        }}
      />
    </View>
  );
};

export default TodoFilter;