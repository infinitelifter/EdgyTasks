import React, { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { View, TextInput, StyleSheet, Alert } from 'react-native';
import Button from '../../components/Button';
import Text from '../../components/Text';
import { useTheme } from '../../theme/useTheme';
import { useAuth } from '../../hooks/useAuth';

type LoginFormValues = {
  email: string;
  password: string;
};

const schema = yup.object({
  email: yup.string().email('Enter a valid email').required('Email is required'),
  password: yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
});

const LoginScreen: React.FC = () => {
  const { colors, spacing } = useTheme();
  const { login } = useAuth();
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: yupResolver(schema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (values: LoginFormValues) => {
    setSubmitting(true);
    setErrorMessage(null);
    try {
      await login(values.email, values.password);
    } catch (error) {
      setErrorMessage('Invalid email or password');
      Alert.alert('Login failed', 'Invalid email or password');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background, padding: spacing.lg }]}>
      <Text variant="display/h1" style={{ marginBottom: spacing.lg }}>
        Log in
      </Text>
      <View style={{ gap: spacing.sm }}>
        <Controller
          control={control}
          name="email"
          render={({ field: { onChange, onBlur, value } }) => (
            <View>
              <Text variant="body/highlight" style={{ marginBottom: spacing.xs }}>
                Email
              </Text>
              <TextInput
                autoCapitalize="none"
                autoCorrect={false}
                keyboardType="email-address"
                onBlur={onBlur}
                onChangeText={onChange}
                placeholder="you@example.com"
                placeholderTextColor={colors.textSecondary}
                style={[
                  styles.input,
                  {
                    backgroundColor: colors.card,
                    color: colors.textPrimary,
                    borderColor: colors.border,
                    padding: spacing.sm,
                  },
                ]}
                value={value}
              />
              {errors.email ? (
                <Text variant="special/tag" color={colors.primary} style={{ marginTop: spacing.xs }}>
                  {errors.email.message}
                </Text>
              ) : null}
            </View>
          )}
        />
        <Controller
          control={control}
          name="password"
          render={({ field: { onChange, onBlur, value } }) => (
            <View>
              <Text variant="body/highlight" style={{ marginBottom: spacing.xs }}>
                Password
              </Text>
              <TextInput
                secureTextEntry
                onBlur={onBlur}
                onChangeText={onChange}
                placeholder="••••••••"
                placeholderTextColor={colors.textSecondary}
                style={[
                  styles.input,
                  {
                    backgroundColor: colors.card,
                    color: colors.textPrimary,
                    borderColor: colors.border,
                    padding: spacing.sm,
                  },
                ]}
                value={value}
              />
              {errors.password ? (
                <Text variant="special/tag" color={colors.primary} style={{ marginTop: spacing.xs }}>
                  {errors.password.message}
                </Text>
              ) : null}
            </View>
          )}
        />
        {errorMessage ? (
          <Text variant="special/tag" color={colors.primary}>
            {errorMessage}
          </Text>
        ) : null}
        <Button title="Log in" onPress={handleSubmit(onSubmit)} disabled={submitting} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  input: {
    borderRadius: 12,
    borderWidth: 1,
  },
});

export default LoginScreen;
