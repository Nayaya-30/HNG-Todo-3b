importReact, { useState, useRef, useEffect } from 'react';
import {
<<<<<<< HEAD
	View,
	Text,
	TextInput,
	TouchableOpacity,
	KeyboardAvoidingView,
	Platform,
	StatusBar,
	ImageBackground,
	Animated,
	LayoutAnimation,
	UIManager,
	Dimensions,
	ActivityIndicator,
=======
 View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  ImageBackground,
  Animated,
  LayoutAnimation,
  UIManager,
>>>>>>> refs/remotes/origin/main
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useQuery, useMutation } from 'convex/react';
import { api } from '../../convex/_generated/api';
<<<<<<< HEAD
import DraggableFlatList, { ScaleDecorator, RenderItemParams } from 'react-native-draggable-flatlist';
import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
=======
import {Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import TodoHeader from '../components/TodoHeader';
import TodoInput from '../components/TodoInput';
import TodoList from '../components/TodoList';
import TodoFooter from '../components/TodoFooter';
import TodoFilter from '../components/TodoFilter';
import DragHint from '../components/DragHint';
>>>>>>> refs/remotes/origin/main

// Enable LayoutAnimation on Android
if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const { width } = Dimensions.get('window');

// Types
type FilterType = 'all' | 'active' | 'completed';

interfaceTodo {
 _id: string;
  text: string;
  completed: boolean;
  order: number;
}

<<<<<<< HEAD
// Theme Storage Key
const THEME_STORAGE_KEY = '@todo_app_theme';

// Todo Item Component
const TodoItem = ({ item, isDarkMode, onToggle, onRemove, drag, isActive }: {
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
			Animated.timing(fadeAnim, { toValue: 1, duration: 300, useNativeDriver: true }),
			Animated.spring(slideAnim, { toValue: 0, friction: 8, tension: 40, useNativeDriver: true }),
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
			Animated.timing(scaleAnim, { toValue: 0.95, duration: 100, useNativeDriver: true }),
			Animated.spring(scaleAnim, { toValue: 1, friction: 3, useNativeDriver: true }),
		]).start();
		onToggle(item._id);
	};

	const handleRemove = () => {
		Animated.parallel([
			Animated.timing(fadeAnim, { toValue: 0, duration: 300, useNativeDriver: true }),
			Animated.timing(scaleAnim, { toValue: 0.8, duration: 300, useNativeDriver: true }),
			Animated.timing(slideAnim, { toValue: -50, duration: 300, useNativeDriver: true }),
		]).start(() => onRemove(item._id));
	};

	return (
		<ScaleDecorator>
			<Animated.View style={{ opacity: fadeAnim, transform: [{ scale: scaleAnim }, { translateX: slideAnim }] }}>
				<TouchableOpacity
					onLongPress={drag}
					disabled={isActive}
					activeOpacity={0.9}
					style={{
						flexDirection: 'row',
						alignItems: 'center',
						justifyContent: 'space-between',
						paddingHorizontal: 20,
						paddingVertical: 18,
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
								width: 24,
								height: 24,
								borderRadius: 12,
								marginRight: 16,
								alignItems: 'center',
								justifyContent: 'center',
								borderWidth: item.completed ? 0 : 1.5,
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
											width: 24,
											height: 24,
											borderRadius: 12,
											alignItems: 'center',
											justifyContent: 'center',
										}}
									>
										<Ionicons name="checkmark" size={16} color="white" />
									</LinearGradient>
								</Animated.View>
							) : null}
						</TouchableOpacity>

						<Text
							style={{
								fontSize: 18,
								flex: 1,
								textDecorationLine: item.completed ? 'line-through' : 'none',
								color: item.completed
									? isDarkMode ? '#4D5067' : '#D1D2DA'
									: isDarkMode ? '#C8CBE7' : '#494C6B',
								fontFamily: 'System',
							}}
							numberOfLines={2}
						>
							{item.text}
						</Text>
					</View>

					<TouchableOpacity onPress={handleRemove} style={{ padding: 8, marginLeft: 8 }} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
						<Ionicons name="close" size={20} color={isDarkMode ? '#5B5E7E' : '#9495A5'} />
					</TouchableOpacity>
				</TouchableOpacity>
			</Animated.View>
		</ScaleDecorator>
	);
};

// Main Todo Screen
export default function TodoScreen() {
	const [isDarkMode, setIsDarkMode] = useState(true);
	const [inputText, setInputText] = useState('');
	const [searchQuery, setSearchQuery] = useState('');
	const [filter, setFilter] = useState<FilterType>('all');

	const bgColorAnim = useRef(new Animated.Value(0)).current;
	const headerAnim = useRef(new Animated.Value(0)).current;
	const inputScaleAnim = useRef(new Animated.Value(1)).current;
	const filterUnderlineAnim = useRef(new Animated.Value(0)).current;
=======
// Main Todo Screen
export default function TodoScreen() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [inputText, setInputText] = useState('');
  const [filter,setFilter] = useState<FilterType>('all');

  const bgColorAnim = useRef(new Animated.Value(0)).current;
  const headerAnim = useRef(new Animated.Value(0)).current;
  const inputScaleAnim = useRef(new Animated.Value(1)).current;
>>>>>>> refs/remotes/origin/main

  const todos = useQuery(api.todos.getTodos)?? [];
  const addTodo = useMutation(api.todos.addTodo);
  const toggleTodo = useMutation(api.todos.toggleTodo);
  const deleteTodo = useMutation(api.todos.deleteTodo);
  const clearCompleted = useMutation(api.todos.clearCompleted);
  const reorderTodos = useMutation(api.todos.reorderTodos);

<<<<<<< HEAD
	// Theme persistence
	useEffect(() => {
		loadThemePreference();
	}, []);

	const loadThemePreference = async () => {
		try {
			const savedTheme = await AsyncStorage.getItem(THEME_STORAGE_KEY);
			if (savedTheme !== null) {
				setIsDarkMode(savedTheme === 'dark');
			}
		} catch (err) {
			console.error('Error loading theme preference', err);
		}
	};

	const saveThemePreference = async (theme: 'dark' | 'light') => {
		try {
			await AsyncStorage.setItem(THEME_STORAGE_KEY, theme);
		} catch (err) {
			console.error('Error saving theme preference', err);
		}
	};

	// Animate background on theme change
	useEffect(() => {
		Animated.timing(bgColorAnim, {
			toValue: isDarkMode ? 0 : 1,
			duration: 500,
			useNativeDriver: false,
		}).start();
	}, [isDarkMode]);

	// Header entrance animation
	useEffect(() => {
		Animated.spring(headerAnim, {
			toValue: 1,
			friction: 8,
			tension: 40,
			useNativeDriver: true,
		}).start();
	}, []);

	const filteredTodos = todos
		.filter((todo) => {
			if (filter === 'active') return !todo.completed;
			if (filter === 'completed') return todo.completed;
			return true;
		})
		.filter((todo) => todo.text.toLowerCase().includes(searchQuery.toLowerCase()));

	const activeCount = todos.filter((todo) => !todo.completed).length;
	const completedCount = todos.filter((todo) => todo.completed).length;
	const isLoading = todos === undefined;
=======
  constfilteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const activeCount = todos.filter((todo) => !todo.completed).length;

  useEffect(() => {
    Animated.timing(bgColorAnim, {
      toValue: isDarkMode ? 0 : 1,
      duration: 500,
      useNativeDriver: false,
    }).start();
  }, [isDarkMode]);

  useEffect(() => {
    Animated.spring(headerAnim, {
      toValue: 1,
friction: 8,
      tension: 40,
      useNativeDriver: true,
    }).start();
  }, []);

  const backgroundColor = bgColorAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['#171823', '#FAFAFA'],
  });
>>>>>>> refs/remotes/origin/main

 const handleAddTodo = async () => {
    if (inputText.trim().length > 0) {
      LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);

      Animated.sequence([
        Animated.timing(inputScaleAnim, {
          toValue: 0.95,
          duration: 100,
          useNativeDriver: true,
        }),
        Animated.spring(inputScaleAnim, {
          toValue: 1,
          friction: 3,
          useNativeDriver: true,
        }),
      ]).start();

      await addTodo({ text: inputText.trim() });
      setInputText('');
    }
  };

const handleToggleTodo = async (id: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    await toggleTodo({ id });
  };

  const handleDeleteTodo = async (id: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    await deleteTodo({ id });
  };

<<<<<<< HEAD
	const handleClearCompleted = async () => {
		if (completedCount > 0) {
			LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
			await clearCompleted();
		}
	};
=======
  const handleClearCompleted = async () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    await clearCompleted();
  };
>>>>>>> refs/remotes/origin/main

  const handleDragEnd = async ({ data }: { data: Todo[] }) => {
    const updates = data.map((item,index) => ({
      id: item._id,
      order: index,
    }));
    await reorderTodos({ updates });
  };

<<<<<<< HEAD
	const handleThemeToggle = () => {
		LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
		const newTheme = !isDarkMode;
		setIsDarkMode(newTheme);
		saveThemePreference(newTheme ? 'dark' : 'light');
	};

	const handleFilterChange = (newFilter: FilterType) => {
		LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
		setFilter(newFilter);

		const filterIndex = ['all', 'active', 'completed'].indexOf(newFilter);
		Animated.spring(filterUnderlineAnim, {
			toValue: filterIndex,
			friction: 6,
			tension: 100,
			useNativeDriver: true,
		}).start();
	};

	const filterWidth = (width - 64) / 3;
=======
  const handleThemeToggle = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setIsDarkMode(!isDarkMode);
  };

  const filterUnderlineAnim = useRef(new Animated.Value(0)).current;

  const handleFilterChange = (newFilter: FilterType) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setFilter(newFilter);

    // Animate underline position
    const filterIndex = ['all', 'active', 'completed'].indexOf(newFilter);
    Animated.spring(filterUnderlineAnim, {
      toValue: filterIndex,
      friction: 6,
      tension: 100,
      useNativeDriver: true,
    }).start();
  };

  const { width } = Dimensions.get('window');
  constfilterWidth = (width - 64) / 3; // 64 = padding (32 * 2)
>>>>>>> refs/remotes/origin/main

  const bgImage = isDarkMode
    ? require('../../assets/images/bg-mobile-dark.jpg')
    : require('../../assets/images/bg-mobile-light.jpg');

<<<<<<< HEAD
	return (
		<Animated.View style={{ flex: 1, backgroundColor: bgColorAnim.interpolate({ inputRange: [0, 1], outputRange: ['#171823', '#FAFAFA'] }) }}>
			<SafeAreaView style={{ flex: 1 }}>
				<StatusBar
					barStyle={isDarkMode ? 'light-content' : 'dark-content'}
					backgroundColor="transparent"
					translucent
				/>

				<ImageBackground source={bgImage} style={{ height: 200 }} resizeMode="cover" />

				<KeyboardAvoidingView
					behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
					style={{ flex: 1, marginTop: -160 }}
				>
					<View style={{ flex: 1, paddingHorizontal: 24 }}>
						{/* Header */}
						<Animated.View
							style={{
								flexDirection: 'row',
								justifyContent: 'space-between',
								alignItems: 'center',
								marginBottom: 32,
								opacity: headerAnim,
								transform: [{ translateY: Animated.multiply(headerAnim, -10) }],
							}}
						>
							<Text
								style={{
									color: 'white',
									fontSize: 40,
									fontWeight: 'bold',
									letterSpacing: 15,
								}}
							>
								TODO
							</Text>
							<TouchableOpacity
								onPress={handleThemeToggle}
								activeOpacity={0.7}
								style={{
									width: 44,
									height: 44,
									borderRadius: 22,
									alignItems: 'center',
									justifyContent: 'center',
								}}
								accessibilityLabel="Toggle theme"
								accessibilityRole="button"
							>
								<Ionicons name={isDarkMode ? 'sunny' : 'moon'} size={26} color="white" />
							</TouchableOpacity>
						</Animated.View>

						{/* Input */}
						<Animated.View style={{ transform: [{ scale: inputScaleAnim }] }}>
							<View
								style={{
									flexDirection: 'row',
									alignItems: 'center',
									marginBottom: 16,
									borderRadius: 5,
									paddingHorizontal: 20,
									backgroundColor: isDarkMode ? '#25273D' : '#FFFFFF',
									shadowColor: '#000',
									shadowOffset: { width: 0, height: 2 },
									shadowOpacity: 0.1,
									shadowRadius: 20,
									elevation: 5,
								}}
							>
								<TouchableOpacity
									onPress={handleAddTodo}
									activeOpacity={0.7}
									style={{
										width: 24,
										height: 24,
										borderRadius: 12,
										marginRight: 16,
										borderWidth: 1.5,
										borderColor: isDarkMode ? '#767992' : '#D1D2DA',
									}}
									accessibilityLabel="Add todo"
									accessibilityRole="button"
								/>
								<TextInput
									value={inputText}
									onChangeText={setInputText}
									onSubmitEditing={handleAddTodo}
									placeholder="Create a new todo..."
									placeholderTextColor={isDarkMode ? '#767992' : '#9495A5'}
									style={{
										flex: 1,
										paddingVertical: 18,
										fontSize: 18,
										color: isDarkMode ? '#C8CBE7' : '#494C6B',
										fontFamily: 'System',
									}}
									returnKeyType="done"
									accessibilityLabel="Todo input"
								/>
							</View>
						</Animated.View>

						{/* Search Bar - appears only when todos exist */}
						{todos.length > 0 && (
							<View
								style={{
									flexDirection: 'row',
									alignItems: 'center',
									marginBottom: 16,
									borderRadius: 5,
									paddingHorizontal: 20,
									backgroundColor: isDarkMode ? '#25273D' : '#FFFFFF',
									shadowColor: '#000',
									shadowOffset: { width: 0, height: 2 },
									shadowOpacity: 0.1,
									shadowRadius: 20,
									elevation: 5,
								}}
							>
								<Ionicons
									name="search"
									size={20}
									color={isDarkMode ? '#767992' : '#9495A5'}
									style={{ marginRight: 12 }}
								/>
								<TextInput
									value={searchQuery}
									onChangeText={setSearchQuery}
									placeholder="Search todos..."
									placeholderTextColor={isDarkMode ? '#767992' : '#9495A5'}
									style={{
										flex: 1,
										paddingVertical: 16,
										fontSize: 16,
										color: isDarkMode ? '#C8CBE7' : '#494C6B',
										fontFamily: 'System',
									}}
									accessibilityLabel="Search todos"
								/>
								{searchQuery.length > 0 && (
									<TouchableOpacity onPress={() => setSearchQuery('')}>
										<Ionicons
											name="close-circle"
											size={20}
											color={isDarkMode ? '#767992' : '#9495A5'}
										/>
									</TouchableOpacity>
								)}
							</View>
						)}

						{/* Todos List */}
						<View
							style={{
								borderTopLeftRadius: 5,
								borderTopRightRadius: 5,
								overflow: 'hidden',
								backgroundColor: isDarkMode ? '#25273D' : '#FFFFFF',
								shadowColor: '#000',
								shadowOffset: { width: 0, height: 2 },
								shadowOpacity: 0.1,
								shadowRadius: 20,
								elevation: 5,
								flex: 1,
							}}
						>
							{isLoading ? (
								<View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
									<ActivityIndicator size="large" color="#3A7CFD" />
									<Text
										style={{
											marginTop: 16,
											fontSize: 16,
											color: isDarkMode ? '#5B5E7E' : '#9495A5',
										}}
									>
										Loading todos...
									</Text>
								</View>
							) : (
								<DraggableFlatList
									data={filteredTodos}
									onDragEnd={handleDragEnd}
									keyExtractor={(item) => item._id}
									renderItem={({ item, drag, isActive }: RenderItemParams<Todo>) => (
										<TodoItem
											item={item}
											isDarkMode={isDarkMode}
											onToggle={handleToggleTodo}
											onRemove={handleDeleteTodo}
											drag={drag}
											isActive={isActive}
										/>
									)}
									ListEmptyComponent={
										<View style={{ paddingVertical: 60, alignItems: 'center' }}>
											<Ionicons
												name="checkmark-done-circle-outline"
												size={64}
												color={isDarkMode ? '#5B5E7E' : '#9495A5'}
												style={{ marginBottom: 16 }}
											/>
											<Text
												style={{
													fontSize: 18,
													color: isDarkMode ? '#5B5E7E' : '#9495A5',
													marginBottom: 8,
													fontWeight: '600',
												}}
											>
												{searchQuery
													? 'No todos found'
													: filter === 'completed'
														? 'No completed todos'
														: filter === 'active'
															? 'No active todos'
															: 'No todos yet'}
											</Text>
											<Text
												style={{
													fontSize: 14,
													color: isDarkMode ? '#5B5E7E' : '#9495A5',
													textAlign: 'center',
												}}
											>
												{searchQuery
													? 'Try a different search term'
													: 'Create one above to get started!'}
											</Text>
										</View>
									}
								/>
							)}
						</View>

						{/* Footer (items left + clear completed) */}
						<View
							style={{
								flexDirection: 'row',
								justifyContent: 'space-between',
								alignItems: 'center',
								paddingHorizontal: 20,
								paddingVertical: 16,
								borderBottomLeftRadius: 5,
								borderBottomRightRadius: 5,
								backgroundColor: isDarkMode ? '#25273D' : '#FFFFFF',
								shadowColor: '#000',
								shadowOffset: { width: 0, height: 2 },
								shadowOpacity: 0.1,
								shadowRadius: 20,
								elevation: 5,
							}}
						>
							<Text
								style={{
									fontSize: 14,
									color: isDarkMode ? '#5B5E7E' : '#9495A5',
								}}
							>
								{activeCount} {activeCount === 1 ? 'item' : 'items'} left
							</Text>
							<TouchableOpacity
								onPress={handleClearCompleted}
								activeOpacity={0.7}
								disabled={completedCount === 0}
							>
								<Text
									style={{
										fontSize: 14,
										color:
											completedCount === 0
												? isDarkMode
													? '#393A4B'
													: '#E3E4F1'
												: isDarkMode
													? '#5B5E7E'
													: '#9495A5',
									}}
								>
									Clear Completed
								</Text>
							</TouchableOpacity>
						</View>

						{/* Filters with animated underline */}
						<View
							style={{
								paddingHorizontal: 20,
								paddingTop: 16,
								paddingBottom: 12,
								marginTop: 16,
								borderRadius: 5,
								backgroundColor: isDarkMode ? '#25273D' : '#FFFFFF',
								shadowColor: '#000',
								shadowOffset: { width: 0, height: 2 },
								shadowOpacity: 0.1,
								shadowRadius: 20,
								elevation: 5,
							}}
						>
							<View
								style={{
									flexDirection: 'row',
									justifyContent: 'space-around',
									position: 'relative',
								}}
							>
								{(['all', 'active', 'completed'] as FilterType[]).map((f) => {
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
												onPress={() => handleFilterChange(f)}
												activeOpacity={0.7}
												style={{
													paddingVertical: 8,
													alignItems: 'center',
												}}
												accessibilityLabel={`Filter ${f}`}
												accessibilityRole="button"
												accessibilityState={{ selected: isActive }}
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

							{/* Animated underline */}
							<Animated.View
								style={{
									position: 'absolute',
									bottom: 8,
									left: 20,
									width: filterWidth,
									height: 3,
									borderRadius: 2,
									backgroundColor: '#3A7CFD',
									transform: [
										{
											translateX: Animated.multiply(filterUnderlineAnim, filterWidth),
										},
									],
								}}
							/>
						</View>

						{/* Drag Hint */}
						<Text
							style={{
								textAlign: 'center',
								fontSize: 14,
								marginTop: 24,
								marginBottom: 16,
								color: isDarkMode ? '#5B5E7E' : '#9495A5',
							}}
						>
							Drag and drop to reorder list
						</Text>
					</View>
				</KeyboardAvoidingView>
			</SafeAreaView>
		</Animated.View>
	);
=======
  return (
    <Animated.Viewstyle={{ flex: 1, backgroundColor }}>
      <SafeAreaView style={{ flex: 1 }}>
        <StatusBar
          barStyle={isDarkMode ? 'light-content' : 'dark-content'}
          backgroundColor="transparent"
          translucent
        />

        <ImageBackground
          source={bgImage}
          style={{height: 200 }}
          resizeMode="cover"
        />

        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={{ flex: 1, marginTop: -160 }}
        >
          <View style={{ flex: 1,paddingHorizontal: 24 }}>
            {/* Header with animation */}
            <TodoHeader 
              isDarkMode={isDarkMode} 
              headerAnim={headerAnim}
              onThemeToggle={handleThemeToggle}
            />

            {/* Input with animation */}
            <TodoInput 
              isDarkMode={isDarkMode}
inputText={inputText}
              setInputText={setInputText}
              onAddTodo={handleAddTodo}
              inputScaleAnim={inputScaleAnim}
            />

            {/* Todos List */}
            <TodoList
              isDarkMode={isDarkMode}
              filteredTodos={filteredTodos}
              onToggleTodo={handleToggleTodo}
              onDeleteTodo={handleDeleteTodo}
              onDragEnd={handleDragEnd}
            />

            {/* Footer - Mobile */}
            <TodoFooter
              isDarkMode={isDarkMode}
              activeCount={activeCount}
              onClearCompleted={handleClearCompleted}
            />

            {/* Filterswith animation */}
            <TodoFilter
              isDarkMode={isDarkMode}
              filter={filter}
              onFilterChange={handleFilterChange}
              filterUnderlineAnim={filterUnderlineAnim}
            />

            {/* Drag and Drop hint */}
            <DragHint isDarkMode={isDarkMode} />
         </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Animated.View>
  );
>>>>>>> refs/remotes/origin/main
}