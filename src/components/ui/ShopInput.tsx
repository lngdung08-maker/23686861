import React, { memo } from 'react';
import {
  StyleSheet,
  TextInput,
} from 'react-native';

import { STUDENT } from '@constants/student';
import { useTheme } from '@contexts/ThemeContext';

type Props = {
  value: string;
  onChangeText: (text: string) => void;
};

function ShopInput({
  value,
  onChangeText,
}: Props) {
  const { colors } = useTheme();

  return (
    <TextInput
      value={value}
      onChangeText={onChangeText}
      placeholder={`Tìm món tại CampusMart - ${STUDENT.mssv}`}
      placeholderTextColor={colors.textLight}
      style={[
        styles.input,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
          color: colors.text,
        },
      ]}
    />
  );
}

export default memo(ShopInput);

const styles = StyleSheet.create({
  input: {
    height: 48,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 15,
  },
});