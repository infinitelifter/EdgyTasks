import React, { useEffect, useMemo, useRef } from 'react';
import { View, Image, Pressable, Animated } from 'react-native';
import Text from '../../../components/Text';
import { useTheme } from '../../../theme/useTheme';
import { icons } from '../../../../assets/icons';

type ViewMode = 'rows' | 'columns';

type TasksHeaderProps = {
  viewMode: ViewMode;
  onToggleViewMode: () => void;
  onOpenFilters: () => void;
};

const TasksHeader: React.FC<TasksHeaderProps> = ({
  viewMode,
  onToggleViewMode,
  onOpenFilters,
}) => {
  const { colors, spacing } = useTheme();

  const rotationProgress = useRef(
    new Animated.Value(viewMode === 'columns' ? 1 : 0),
  ).current;

  useEffect(() => {
    Animated.timing(rotationProgress, {
      toValue: viewMode === 'columns' ? 1 : 0,
      duration: 180,
      useNativeDriver: true,
    }).start();
  }, [rotationProgress, viewMode]);

  const orientationRotate = useMemo(
    () => ({
      transform: [
        {
          rotate: rotationProgress.interpolate({
            inputRange: [0, 1],
            outputRange: ['0deg', '90deg'],
          }),
        },
      ],
    }),
    [rotationProgress],
  );

  return (
    <View
      style={{
        paddingTop: spacing.sm,
        paddingHorizontal: spacing.md,
        paddingBottom: spacing.md,
      }}
    >
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          marginBottom: spacing.lg,
        }}
      >
        <View
          style={{
            width: 36,
            height: 36,
            borderRadius: 10,
            borderWidth: 1,
            borderColor: colors.border,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Image
            source={icons.dashboard}
            style={{ width: 20, height: 20 }}
            resizeMode="contain"
          />
        </View>

        <View style={{ flexDirection: 'row', columnGap: spacing.sm }}>
          <Pressable
            onPress={onToggleViewMode}
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              borderWidth: 1,
              borderColor: colors.border,
              backgroundColor: colors.surface,
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Animated.Image
              source={icons.orientation}
              style={[{ width: 20, height: 20 }, orientationRotate]}
              resizeMode="contain"
            />
          </Pressable>

          <Pressable
            onPress={onOpenFilters}
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              borderWidth: 1,
              borderColor: colors.border,
              backgroundColor: colors.surface,
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Image
              source={icons.filters}
              style={{ width: 20, height: 20 }}
              resizeMode="contain"
            />
          </Pressable>
        </View>
      </View>

      <Text
        color={colors.textPrimary}
        style={{
          fontFamily: 'ObjektivMk1-Bold',
          fontSize: 22,
          lineHeight: 32,
          includeFontPadding: false,
          marginBottom: spacing.xs,
        }}
      >
        Dashboard
      </Text>

      <Text
        color={colors.textSecondary}
        style={{
          fontFamily: 'ObjektivMk1-Medium',
          fontSize: 14,
          lineHeight: 14,
          includeFontPadding: false,
          marginBottom: spacing.lg,
        }}
      >
        All of your team&apos;s work in one place.
      </Text>
    </View>
  );
};

export default TasksHeader;
