import { Image } from 'expo-image';
import { Platform, StyleSheet } from 'react-native';

import { TouchableOpacity, Text } from 'react-native';

import { Button, View, Alert } from 'react-native';
import type { PropsWithChildren, ReactElement } from 'react';

import { HelloWave } from '@/components/HelloWave';
import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useColorScheme } from '@/hooks/useColorScheme';

type Props = PropsWithChildren<{
  headerBackgroundColor: { dark: string; light: string };
}>;
export default function HomeScreen({
  headerBackgroundColor,
}: Props) {
  headerBackgroundColor={ light: '#2d8006', dark: '#002902' }

  const handlePress = () => {
    Alert.alert('Button Pressed!');
    console.log('bl');
  };

  const colorScheme = useColorScheme() ?? 'light';
  return (
    
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#2d8006', dark: '#002902' }}
      headerImage={
        <Image
          source={require('@/assets/images/icon.png')}
          style={styles.reactLogo}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Pick a category!</ThemedText>
      </ThemedView>
      <View>
        <TouchableOpacity           style={[
            styles.button,
            { backgroundColor: headerBackgroundColor[colorScheme] },
            
          ]}
          onPress={handlePress}>
          <Text style={styles.text}>Home</Text>
        </TouchableOpacity>
      </View>
      <View>
        <TouchableOpacity           style={[
            styles.button,
            { backgroundColor: headerBackgroundColor[colorScheme] },
            
          ]}
          onPress={handlePress}>
          <Text style={styles.text}>Garden</Text>
        </TouchableOpacity>
      </View>
      <View>
        <TouchableOpacity           style={[
            styles.button,
            { backgroundColor: headerBackgroundColor[colorScheme] },
            
          ]}
          onPress={handlePress}>
          <Text style={styles.text}>DBT Coping Skills</Text>
        </TouchableOpacity>
      </View>

    </ParallaxScrollView>
  );
}



const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  button: {
    borderRadius:20,
    padding:10,
    alignItems: 'center',
  },
  text: {
    color:'#fff',
    fontWeight: 'bold', // This makes the text bold

  },
  reactLogo: {
    height: 370,
    width: 370,
    bottom: -120,
    left: -38,
    position: 'absolute',
  },
});
