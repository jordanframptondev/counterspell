import { View, Text, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export function SettingsScreen() {
  const navigation = useNavigation();

  return (
    <View className="flex-1 bg-white px-8 pt-16">
      <Pressable onPress={() => navigation.goBack()}>
        <Text className="text-secondary text-base mb-12">&larr; back</Text>
      </Pressable>

      <Text className="text-3xl font-bold text-primary text-center">
        Settings
      </Text>
    </View>
  );
}
