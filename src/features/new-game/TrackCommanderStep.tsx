import { View, Text } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';
import type { RootStackParamList } from '../../navigation/types';
import type { GameConfig } from '../../shared/types/game';
import { BackButton } from '../../shared/components/BackButton';
import { SelectionTile } from '../../shared/components/SelectionTile';

type Nav = NativeStackNavigationProp<RootStackParamList, 'TrackCommander'>;
type Route = RouteProp<RootStackParamList, 'TrackCommander'>;

export function TrackCommanderStep() {
  const navigation = useNavigation<Nav>();
  const route = useRoute<Route>();
  const { playerCount, startingLife, trackTurns } = route.params;

  const handleSelect = (trackCommanderDamage: boolean) => {
    const config: GameConfig = {
      playerCount,
      startingLife,
      trackTurns,
      trackCommanderDamage,
    };
    navigation.navigate('Confirmation', { config });
  };

  return (
    <View className="flex-1 bg-white px-8 justify-center">
      <View className="absolute top-16 left-8 z-10">
        <BackButton />
      </View>

      <View>
        <Text className="absolute -top-14 left-0 right-0 text-3xl font-bold text-primary text-center">
          Commander Damage?
        </Text>

        <View className="flex-row justify-center gap-4">
          <View className="w-[40%]">
            <SelectionTile label="Yes" onPress={() => handleSelect(true)} />
          </View>
          <View className="w-[40%]">
            <SelectionTile label="No" onPress={() => handleSelect(false)} />
          </View>
        </View>
      </View>
    </View>
  );
}
