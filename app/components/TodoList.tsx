import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import DraggableFlatList, { ScaleDecorator, RenderItemParams } from 'react-native-draggable-flatlist';
import TodoItem from './TodoItem';

interface Todo {
  _id: string;
  text: string;
  completed: boolean;
  order: number;
}

const TodoList = ({ 
  isDarkMode,
  filteredTodos,
  onToggleTodo,
  onDeleteTodo,
  onDragEnd
}: { 
  isDarkMode: boolean;
  filteredTodos: Todo[];
  onToggleTodo: (id: string) => void;
  onDeleteTodo: (id: string) => void;
  onDragEnd: ({ data }: { data: Todo[] }) => void;
}) => {
  return (
    <View
      style={{
        borderTopLeftRadius: 8,
        borderTopRightRadius: 8,
        overflow: 'hidden',
        backgroundColor: isDarkMode ? '#25273D' : '#FFFFFF',
        shadowColor: isDarkMode ? '#000' : '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
      }}
    >
      <DraggableFlatList
        data={filteredTodos}
        onDragEnd={onDragEnd}
        keyExtractor={(item) => item._id}
        renderItem={({ item, drag, isActive }: RenderItemParams<Todo>) => (
          <ScaleDecorator>
            <TodoItem
              item={item}
              isDarkMode={isDarkMode}
              onToggle={onToggleTodo}
              onRemove={onDeleteTodo}
              drag={drag}
              isActive={isActive}
            />
          </ScaleDecorator>
        )}
        ListEmptyComponent={
          <View style={{ paddingVertical: 32, alignItems: 'center' }}>
            <Ionicons
              name="checkmark-done-circle-outline"
              size={48}
              color={isDarkMode ? '#5B5E7E' : '#9495A5'}
              style={{ marginBottom: 12 }}
            />
            <Text
              style={{
                fontSize: 14,
                color: isDarkMode ? '#5B5E7E' : '#9495A5',
              }}
            >
              No todos yet. Create one above!
            </Text>
          </View>
        }
      />
    </View>
  );
};

export default TodoList;