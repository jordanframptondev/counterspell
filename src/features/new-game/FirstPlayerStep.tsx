import { View, Text } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';
import type { RootStackParamList } from '../../navigation/types';
import type { GameConfig } from '../../shared/types/game';
import { BackButton } from '../../shared/components/BackButton';
import { SelectionTile } from '../../shared/components/SelectionTile';
import { PLAYER_NAMES } from '../../shared/utils/constants';

type Nav = NativeStackNavigationProp<RootStackParamList, 'FirstPlayer'>;
type Route = RouteProp<RootStackParamList, 'FirstPlayer'>;

export function FirstPlayerStep() {
  const navigation = useNavigation<Nav>();
  const route = useRoute<Route>();
  const { playerCount, startingLife } = route.params;

  const handleSelect = (playerIndex: number) => {
    const config: GameConfig = {
      playerCount,
      startingLife,
      trackTurns: true,
      firstPlayer: playerIndex,
    };
    navigation.navigate('Confirmation', { config });
  };

  return (
    <View className="flex-1 bg-white px-8 pt-16">
      <BackButton />

      <Text className="text-3xl font-bold text-primary text-center mt-12 mb-10">
        First Player
      </Text>

      <View className="flex-row flex-wrap justify-center gap-4">
        {Array.from({ length: playerCount }, (_, i) => (
          <View key={i} className="w-[45%]">
            <SelectionTile
              label={PLAYER_NAMES[i]}
              onPress={() => handleSelect(i)}
            />
          </View>
        ))}
      </View>
    </View>
  );
}
