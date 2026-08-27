import React, { memo } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
} from 'react-native';

import { useTheme } from '@contexts/ThemeContext';

type Props = {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  outline?: boolean;
};

function ShopButton({
  title,
  onPress,
  disabled = false,
  outline = false,
}: Props) {
  const { colors } = useTheme();

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={[
        styles.button,
        {
          backgroundColor: outline
            ? colors.surface
            : colors.primary,
          borderColor: colors.primary,
          opacity: disabled ? 0.5 : 1,
        },
      ]}
    >
      <Text
        style={[
          styles.text,
          {
            color: outline
              ? colors.primary
              : '#FFFFFF',
          },
        ]}
      >
        {title}
      </Text>
    </Pressable>
  );
}

export default memo(ShopButton);

const styles = StyleSheet.create({
  button: {
    minHeight: 42,
    paddingHorizontal: 18,
    borderRadius: 10,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  text: {
    fontSize: 15,
    fontWeight: '700',
  },
});