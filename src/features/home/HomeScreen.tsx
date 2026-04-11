import { View, Text, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList, 'Home'>;

export function HomeScreen() {
  const navigation = useNavigation<Nav>();

  return (
    <View className="flex-1 bg-white items-center justify-center px-8">
      <Text className="text-5xl font-bold text-primary mb-24">
        Counterspell
      </Text>

      <View className="w-full gap-6">
        <Pressable
          className="w-full bg-action rounded-lg py-4 items-center"
          onPress={() => navigation.navigate('PlayerCount')}
        >
          <Text className="text-lg font-semibold text-white">New Game</Text>
        </Pressable>

        <Pressable
          className="w-full border border-border rounded-lg py-4 items-center"
          onPress={() => navigation.navigate('Settings')}
        >
          <Text className="text-lg font-semibold text-secondary">Settings</Text>
        </Pressable>
      </View>
    </View>
  );
}
