import { Pressable, Text } from 'react-native';

type Props = {
  label: string;
  onPress: () => void;
  selected?: boolean;
  wide?: boolean;
};

export function SelectionTile({ label, onPress, selected, wide }: Props) {
  return (
    <Pressable
      onPress={onPress}
      className={`
        items-center justify-center rounded-lg border-2 py-5
        ${wide ? 'px-8' : 'px-5'}
        ${selected ? 'border-accent-blue bg-surface' : 'border-border bg-white'}
      `}
    >
      <Text
        className={`text-xl font-semibold ${
          selected ? 'text-accent-blue' : 'text-primary'
        }`}
      >
        {label}
      </Text>
    </Pressable>
  );
}
