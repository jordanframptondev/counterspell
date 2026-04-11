import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeScreen } from '../features/home/HomeScreen';
import { SettingsScreen } from '../features/settings/SettingsScreen';
import { PlayerCountStep } from '../features/new-game/PlayerCountStep';
import { StartingLifeStep } from '../features/new-game/StartingLifeStep';
import { TrackTurnsStep } from '../features/new-game/TrackTurnsStep';
import { TrackCommanderStep } from '../features/new-game/TrackCommanderStep';
import { ConfirmationStep } from '../features/new-game/ConfirmationStep';
import { GameplayScreen } from '../features/gameplay/GameplayScreen';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="PlayerCount" component={PlayerCountStep} />
      <Stack.Screen name="StartingLife" component={StartingLifeStep} />
      <Stack.Screen name="TrackTurns" component={TrackTurnsStep} />
      <Stack.Screen name="TrackCommander" component={TrackCommanderStep} />
      <Stack.Screen name="Confirmation" component={ConfirmationStep} />
      <Stack.Screen name="Gameplay" component={GameplayScreen} />
      <Stack.Screen name="Settings" component={SettingsScreen} />
    </Stack.Navigator>
  );
}
