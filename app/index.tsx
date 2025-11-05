importReact, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StatusBar,
  Animated,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter} from 'expo-router';
import WelcomeLogo from './components/WelcomeLogo';
import WelcomeTitle from './components/WelcomeTitle';
import WelcomeSubtitle from './components/WelcomeSubtitle';
import WelcomeFeatures from './components/WelcomeFeatures';
import WelcomeButton from './components/WelcomeButton';
import SkipLink from './components/SkipLink';

const { width, height } = Dimensions.get('window');

export default function WelcomeScreen() {
  const router = useRouter();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Fade in animation
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();

    // Slide up animation
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 800,
      delay: 300,
      useNativeDriver: true,
    }).start();

    //Scale animation
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 4,
      delay: 500,
      useNativeDriver: true,
    }).start();

    // Rotate animation for checkmark
    Animated.timing(rotateAnim, {
      toValue: 1,
duration: 1000,
      delay: 700,
      useNativeDriver: true,
    }).start();

    // Pulse animation loop
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const handleGetStarted = () => {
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
    ]).start(() => {
      router.replace('/(tabs)');
    });
  };

  const spin = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <View style={{ flex: 1, backgroundColor: '#171823' }}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      
      <ImageBackground
        source={require('../assets/images/bg-mobile-dark.jpg')}
        style={{ flex: 1 }}
        resizeMode="cover"
      >
        <LinearGradient
colors={['rgba(23, 24, 35, 0.3)', 'rgba(23, 24, 35, 0.95)']}
          style={{ flex: 1 }}
        >
          <Animated.View
            style={{
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center',
              paddingHorizontal: 30,
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            }}
          >
            {/* Animated Logo/Icon */}
            <WelcomeLogo spin={spin} scaleAnim={scaleAnim} />

            {/* Title */}
            <WelcomeTitle scaleAnim={scaleAnim} />

            {/* Subtitle */}
            <WelcomeSubtitle fadeAnim={fadeAnim} />

            {/* Features */}
            <WelcomeFeatures fadeAnim={fadeAnim} scaleAnim={scaleAnim} />

           {/* Get Started Button */}
            <WelcomeButton onPress={handleGetStarted} pulseAnim={pulseAnim} />

            {/* Skip text */}
            <SkipLink onPress={handleGetStarted} fadeAnim={fadeAnim} />
          </Animated.View>
        </LinearGradient>
      </ImageBackground>
    </View>
  );
}