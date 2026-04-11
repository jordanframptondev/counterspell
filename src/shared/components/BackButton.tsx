import { Pressable, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export function BackButton() {
  const navigation = useNavigation();

  return (
    <Pressable
      onPress={() => navigation.goBack()}
      className="flex-row items-center py-2"
    >
      <Text className="text-action text-6xl font-light leading-none mr-1.5">
        &#x2039;
      </Text>
      <Text className="text-action text-base font-light">back</Text>
    </Pressable>
  );
}
