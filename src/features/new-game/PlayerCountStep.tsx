import { View, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../navigation/types';
import { BackButton } from '../../shared/components/BackButton';
import { SelectionTile } from '../../shared/components/SelectionTile';

type Nav = NativeStackNavigationProp<RootStackParamList, 'PlayerCount'>;

export function PlayerCountStep() {
  const navigation = useNavigation<Nav>();

  const handleSelect = (count: number) => {
    navigation.navigate('StartingLife', { playerCount: count });
  };

  return (
    <View className="flex-1 bg-white px-8 justify-center">
      <View className="absolute top-16 left-8 z-10">
        <BackButton />
      </View>

      <View>
        <Text className="absolute -top-14 left-0 right-0 text-3xl font-bold text-primary text-center">
          Players
        </Text>

        <View className="flex-row flex-wrap justify-center gap-4">
          {[1, 2, 3, 4, 5, 6].map(n => (
            <View key={n} className="w-[28%]">
              <SelectionTile
                label={String(n)}
                onPress={() => handleSelect(n)}
              />
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}
