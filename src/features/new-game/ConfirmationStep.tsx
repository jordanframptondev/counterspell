import { View, Text, Pressable } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';
import type { RootStackParamList } from '../../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList, 'Confirmation'>;
type Route = RouteProp<RootStackParamList, 'Confirmation'>;

export function ConfirmationStep() {
  const navigation = useNavigation<Nav>();
  const route = useRoute<Route>();
  const { config } = route.params;

  const handleBegin = () => {
    navigation.navigate('Gameplay', { config });
  };

  return (
    <View className="flex-1 bg-white px-8 justify-center">
      <Pressable
        onPress={() => navigation.goBack()}
        className="absolute top-16 left-8 z-10"
      >
        <Text className="text-secondary text-base">&larr; back</Text>
      </Pressable>

      <View>
        <Text className="absolute -top-14 left-0 right-0 text-3xl font-bold text-primary text-center">
          Start Game
        </Text>

        <View className="gap-6 mb-16">
          <View className="flex-row justify-between items-center">
            <Text className="text-xl text-primary">Players</Text>
            <View className="border border-border rounded-lg px-5 py-3">
              <Text className="text-xl font-semibold text-primary">
                {config.playerCount}
              </Text>
            </View>
          </View>

          <View className="flex-row justify-between items-center">
            <Text className="text-xl text-primary">Life</Text>
            <View className="border border-border rounded-lg px-5 py-3">
              <Text className="text-xl font-semibold text-primary">
                {config.startingLife}
              </Text>
            </View>
          </View>

          <View className="flex-row justify-between items-center">
            <Text className="text-xl text-primary">Turn Clock</Text>
            <View className="border border-border rounded-lg px-5 py-3">
              <Text className="text-xl font-semibold text-primary">
                {config.trackTurns ? 'Yes' : 'No'}
              </Text>
            </View>
          </View>

          <View className="flex-row justify-between items-center">
            <Text className="text-xl text-primary">Commander</Text>
            <View className="border border-border rounded-lg px-5 py-3">
              <Text className="text-xl font-semibold text-primary">
                {config.trackCommanderDamage ? 'Yes' : 'No'}
              </Text>
            </View>
          </View>
        </View>

        <Pressable
          className="w-full bg-action rounded-lg py-4 items-center"
          onPress={handleBegin}
        >
          <Text className="text-lg font-semibold text-white">Begin</Text>
        </Pressable>
      </View>
    </View>
  );
}
