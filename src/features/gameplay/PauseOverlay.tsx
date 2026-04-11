import { View, Text, Pressable } from 'react-native';

type Props = {
  onResume: () => void;
  onRestart: () => void;
  onEndGame: () => void;
  onQuit: () => void;
};

export function PauseOverlay({
  onResume,
  onRestart,
  onEndGame,
  onQuit,
}: Props) {
  return (
    <View className="absolute inset-0 bg-black/50 items-center justify-center z-50">
      <View className="bg-white rounded-xl p-6 w-64 gap-3">
        <Pressable
          className="bg-action rounded-lg py-3 items-center"
          onPress={onResume}
        >
          <Text className="text-white font-semibold text-base">Resume</Text>
        </Pressable>

        <Pressable
          className="border border-border rounded-lg py-3 items-center"
          onPress={onRestart}
        >
          <Text className="text-primary font-semibold text-base">
            Restart Game
          </Text>
        </Pressable>

        <Pressable
          className="border border-border rounded-lg py-3 items-center"
          onPress={onEndGame}
        >
          <Text className="text-primary font-semibold text-base">End Game</Text>
        </Pressable>

        <Pressable
          className="bg-danger rounded-lg py-3 items-center"
          onPress={onQuit}
        >
          <Text className="text-white font-semibold text-base">
            Quit to Home
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
