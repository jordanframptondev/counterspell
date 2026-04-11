import { useState } from 'react';
import { View, Text, TextInput, Pressable } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';
import type { RootStackParamList } from '../../navigation/types';
import { BackButton } from '../../shared/components/BackButton';
import { SelectionTile } from '../../shared/components/SelectionTile';
import { LIFE_PRESETS } from '../../shared/utils/constants';

type Nav = NativeStackNavigationProp<RootStackParamList, 'StartingLife'>;
type Route = RouteProp<RootStackParamList, 'StartingLife'>;

export function StartingLifeStep() {
  const navigation = useNavigation<Nav>();
  const route = useRoute<Route>();
  const { playerCount } = route.params;

  const [showCustom, setShowCustom] = useState(false);
  const [customValue, setCustomValue] = useState('');

  const handleSelect = (life: number) => {
    navigation.navigate('TrackTurns', { playerCount, startingLife: life });
  };

  const handleCustomConfirm = () => {
    const parsed = parseInt(customValue, 10);
    if (parsed > 0 && parsed <= 999) {
      handleSelect(parsed);
    }
  };

  return (
    <View className="flex-1 bg-white px-8 justify-center">
      <View className="absolute top-16 left-8 z-10">
        <BackButton />
      </View>

      <View>
        <Text className="absolute -top-14 left-0 right-0 text-3xl font-bold text-primary text-center">
          Life
        </Text>

        <View className="flex-row justify-center gap-4 mb-4">
          {LIFE_PRESETS.map(life => (
            <View key={life} className="w-[28%]">
              <SelectionTile
                label={String(life)}
                onPress={() => handleSelect(life)}
              />
            </View>
          ))}
        </View>

        {!showCustom ? (
          <SelectionTile
            label="Custom"
            onPress={() => setShowCustom(true)}
            wide
          />
        ) : (
          <View className="flex-row items-center gap-4 mt-2">
            <TextInput
              className="flex-1 border-2 border-border rounded-lg py-4 px-4 text-xl text-primary text-center"
              keyboardType="number-pad"
              placeholder="1–999"
              value={customValue}
              onChangeText={setCustomValue}
              autoFocus
              maxLength={3}
            />
            <Pressable
              className="bg-action rounded-lg py-4 px-6"
              onPress={handleCustomConfirm}
            >
              <Text className="text-white font-semibold text-lg">Go</Text>
            </Pressable>
          </View>
        )}
      </View>
    </View>
  );
}
