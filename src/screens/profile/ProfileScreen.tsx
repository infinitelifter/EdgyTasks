import React, { useMemo } from 'react';
import { Pressable, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Text from '../../components/Text';
import ToggleSwitch from '../../components/ToggleSwitch';
import { useAuth } from '../../hooks/useAuth';
import { useTheme } from '../../theme/useTheme';
import getInitials from '../../utils/getInitials';

const formatCreated = (raw?: string) => {
  if (!raw) return null;
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString(undefined, { month: 'long', day: 'numeric' });
};

const ProfileScreen: React.FC = () => {
  const { colors, spacing, colorScheme, toggleColorScheme } = useTheme();
  const { user, logout } = useAuth();

  const initials = useMemo(
    () => getInitials(user?.first_name, user?.last_name),
    [user?.first_name, user?.last_name],
  );

  const createdLabel = useMemo(() => {
    const created = formatCreated((user as any)?.created_at ?? (user as any)?.createdAt);
    return created ? `Account created ${created}` : 'Account created';
  }, [user]);

  if (!user) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={['top']}>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text variant="body/regular" color={colors.textSecondary}>
            No user signed in.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={['top']}>
      <View style={{ paddingHorizontal: spacing.lg, paddingTop: spacing.lg }}>
        <Text variant="display/h1" color={colors.textPrimary} style={{ marginBottom: spacing.xs, includeFontPadding: false }}>
          Profile
        </Text>

        <Text variant="body/regular" color={colors.textSecondary} style={{ marginBottom: spacing.xl, includeFontPadding: false }}>
          Manage your profile’s settings.
        </Text>

        <View
          style={{
            width: 60,
            height: 60,
            borderRadius: 30,
            backgroundColor: colors.grey300,
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: spacing.xl,
          }}
        >
          <Text
            color={colors.white}
            numberOfLines={1}
            style={{
              fontFamily: 'ObjektivMk1-Bold',
              fontWeight: '700',
              fontSize: 14,
              lineHeight: 14,
              textAlign: 'center',
              includeFontPadding: false,
            }}
          >
            {initials}
          </Text>
        </View>

        <Text variant="body/regular" color={colors.textSecondary} style={{ marginBottom: spacing.xl, includeFontPadding: false }}>
          {createdLabel}
        </Text>

        <View style={{ rowGap: spacing.sm }}>
          <View
            style={{
              backgroundColor: colors.surface,
              borderRadius: 16,
              paddingVertical: spacing.md,
              paddingHorizontal: spacing.lg,
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <Text variant="body/highlight" color={colors.textSecondary} style={{ includeFontPadding: false }}>
              Dark theme
            </Text>
            <ToggleSwitch value={colorScheme === 'dark'} onValueChange={toggleColorScheme} />
          </View>

          <Pressable
            onPress={logout}
            style={{
              backgroundColor: colors.surface,
              borderRadius: 16,
              paddingVertical: spacing.md,
              paddingHorizontal: spacing.lg,
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <Text variant="body/highlight" color={colors.textSecondary} style={{ includeFontPadding: false }}>
              Sign out
            </Text>

            <Text
              color={colors.grey100}
              style={{
                fontSize: 26,
                lineHeight: 26,
                includeFontPadding: false,
              }}
            >
              ›
            </Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default ProfileScreen;
