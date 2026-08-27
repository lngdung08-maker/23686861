import React, { memo } from 'react';
import {
  Text,
  TextProps,
  StyleSheet,
} from 'react-native';

import { useTheme } from '@contexts/ThemeContext';

type TypographyProps = TextProps & {
  children: React.ReactNode;
};

function Typography({
  children,
  style,
  ...props
}: TypographyProps) {
  const { colors } = useTheme();

  return (
    <Text
      {...props}
      style={[
        styles.text,
        {
          color: colors.text,
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
}

export default memo(Typography);

const styles = StyleSheet.create({
  text: {
    fontSize: 16,
  },
});