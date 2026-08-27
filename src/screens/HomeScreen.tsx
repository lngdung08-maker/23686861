import React from 'react';
import {
  StyleSheet,
  View,
} from 'react-native';

import Typography from '@components/ui/Typography';
import { useTheme } from '@contexts/ThemeContext';

function HomeScreen() {
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.background,
        },
      ]}
    >
      <Typography>
        CampusMart
      </Typography>
    </View>
  );
}

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
});