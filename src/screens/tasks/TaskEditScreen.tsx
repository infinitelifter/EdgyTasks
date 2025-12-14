import React, { useEffect, useMemo } from 'react';
import {
  ActivityIndicator,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  TextInput,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Controller, useForm } from 'react-hook-form';
import Button from '../../components/Button';
import Text from '../../components/Text';
import ToggleSwitch from '../../components/ToggleSwitch';
import { useTheme } from '../../theme/useTheme';
import { TaskStackParamList } from '../../navigation/TasksStack';
import { icons } from '../../../assets/icons';
import { useTaskDetailQuery, useUpdateTaskMutation } from '../../queries/tasks';
import { inferHighPriority, normalizeHighPriority } from '../../utils/taskPriority';

type Props = NativeStackScreenProps<TaskStackParamList, 'TaskEdit'>;

type FormValues = {
  name: string;
  description: string;
  estimation: string;
  highPriority: boolean;
};

const TaskEditScreen: React.FC<Props> = ({ route, navigation }) => {
  const { colors, spacing } = useTheme();
  const { taskId } = route.params;

  const close = () => navigation.goBack();

  const taskQuery = useTaskDetailQuery(taskId, true);
  const updateTaskMutation = useUpdateTaskMutation();

  const { control, handleSubmit, reset, watch } = useForm<FormValues>({
    defaultValues: {
      name: '',
      description: '',
      estimation: '',
      highPriority: false,
    },
  });

  const highPriority = watch('highPriority');

  useEffect(() => {
    if (!taskQuery.data) return;

    const detail = taskQuery.data;
    reset({
      name: detail.name ?? '',
      description: detail.description ?? '',
      estimation: detail.estimation ?? '',
      highPriority: inferHighPriority(detail.name),
    });
  }, [reset, taskQuery.data]);

  const headerIcon = useMemo(() => {
    const task = taskQuery.data;

    if (!task) return icons.task;
    if (task.status === 'done') return icons.taskDone;
    if (highPriority) return icons.taskHeart;
    return icons.task;
  }, [highPriority, taskQuery.data]);

  const inputBaseStyle = useMemo(
    () => ({
      height: 50,
      borderRadius: 12,
      borderWidth: 2,
      borderColor: colors.grey100,
      paddingHorizontal: spacing.md,
      fontFamily: 'ObjektivMk1-Medium',
      fontSize: 14,
      lineHeight: 18,
      includeFontPadding: false as const,
      color: colors.textPrimary,
      backgroundColor: colors.card,
    }),
    [colors.card, colors.grey100, colors.textPrimary, spacing.md],
  );

  const multilineStyle = useMemo(
    () => ({
      minHeight: 120,
      height: 120,
      paddingTop: spacing.md,
      paddingBottom: spacing.md,
      textAlignVertical: 'top' as const,
    }),
    [spacing.md],
  );

  const onSubmit = async (values: FormValues) => {
    const task = taskQuery.data;
    if (!task) return;

    const updatedName = normalizeHighPriority(values.name, values.highPriority);

    await updateTaskMutation.mutateAsync({
      id: task.id,
      payload: {
        name: updatedName,
        description: values.description.trim() ? values.description : '',
        estimation: values.estimation.trim() ? values.estimation : '',
      },
    });

    close();
  };

  const saving = updateTaskMutation.isPending;
  const loading = taskQuery.isLoading;
  const hasError = Boolean(taskQuery.error);
  const taskMissing = !taskQuery.data;

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <Pressable
        onPress={close}
        style={{
          ...Platform.select({ default: {} }),
          position: 'absolute',
          left: 0,
          right: 0,
          top: 0,
          bottom: 0,
          backgroundColor: colors.overlay,
        }}
      />

      <KeyboardAvoidingView style={{ flex: 1, justifyContent: 'flex-end' }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View
          style={{
            width: '100%',
            backgroundColor: colors.card,
            paddingTop: spacing.lg,
            paddingHorizontal: spacing.lg,
            paddingBottom: spacing.xl,
            borderTopLeftRadius: 12,
            borderTopRightRadius: 12,
            borderTopWidth: 2,
            borderTopColor: colors.grey200,
            shadowColor: '#000000',
            shadowOpacity: 0.15,
            shadowRadius: 20,
            shadowOffset: { width: 0, height: -12 },
            elevation: 20,
          }}
        >
          <View
            style={{
              alignSelf: 'center',
              width: 40,
              height: 3,
              borderRadius: 2,
              backgroundColor: colors.textSecondary,
              opacity: 0.5,
              marginBottom: spacing.lg,
            }}
          />

          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: spacing.xl,
            }}
          >
            <View
              style={{
                width: 40,
                height: 40,
                borderRadius: 12,
                borderWidth: 1,
                borderColor: colors.grey200,
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Image source={headerIcon} style={{ width: 20, height: 20 }} resizeMode="contain" />
            </View>

            <Pressable onPress={close} hitSlop={10}>
              <Text variant="special/tag" color={colors.grey300}>
                CLOSE
              </Text>
            </Pressable>
          </View>

          {loading ? (
            <View style={{ paddingVertical: spacing.xl, alignItems: 'center' }}>
              <ActivityIndicator color={colors.primary} />
            </View>
          ) : hasError || taskMissing ? (
            <View style={{ paddingVertical: spacing.xl }}>
              <Text variant="body/regular" color={colors.textSecondary}>
                Could not load task.
              </Text>
            </View>
          ) : (
            <>
              <Text
                color={colors.textPrimary}
                style={{
                  fontFamily: 'ObjektivMk1-Bold',
                  fontWeight: '700',
                  fontSize: 22,
                  lineHeight: 32,
                  includeFontPadding: false,
                  marginBottom: spacing.xs,
                }}
              >
                Edit task
              </Text>

              <Text
                color={colors.textSecondary}
                style={{
                  fontFamily: 'ObjektivMk1-Medium',
                  fontWeight: '500',
                  fontSize: 14,
                  lineHeight: 14,
                  includeFontPadding: false,
                  marginBottom: spacing.lg,
                }}
              >
                Update your task.
              </Text>

              <ScrollView
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{
                  rowGap: spacing.sm,
                  paddingBottom: spacing.xl,
                }}
              >
                <Controller
                  control={control}
                  name="name"
                  rules={{ required: true }}
                  render={({ field: { onChange, value } }) => (
                    <TextInput
                      value={value}
                      onChangeText={onChange}
                      placeholder="Task name"
                      placeholderTextColor={colors.grey300}
                      style={inputBaseStyle}
                    />
                  )}
                />

                <Controller
                  control={control}
                  name="description"
                  render={({ field: { onChange, value } }) => (
                    <TextInput
                      value={value}
                      onChangeText={onChange}
                      placeholder="Description"
                      placeholderTextColor={colors.grey300}
                      multiline
                      style={[inputBaseStyle, multilineStyle]}
                    />
                  )}
                />

                <Controller
                  control={control}
                  name="estimation"
                  render={({ field: { onChange, value } }) => (
                    <TextInput
                      value={value}
                      onChangeText={onChange}
                      placeholder="2w 1d 2h 30min"
                      placeholderTextColor={colors.grey300}
                      style={inputBaseStyle}
                    />
                  )}
                />

                <View
                  style={{
                    borderRadius: 16,
                    backgroundColor: colors.surface,
                    paddingVertical: spacing.sm,
                    paddingHorizontal: spacing.md,
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <Text
                    color={colors.textPrimary}
                    style={{
                      fontFamily: 'ObjektivMk1-Bold',
                      fontWeight: '700',
                      fontSize: 14,
                      lineHeight: 14,
                      includeFontPadding: false,
                    }}
                  >
                    Mark task as high priority
                  </Text>

                  <Controller
                    control={control}
                    name="highPriority"
                    render={({ field: { onChange, value } }) => <ToggleSwitch value={value} onValueChange={onChange} />}
                  />
                </View>

                <View style={{ flexDirection: 'row', columnGap: spacing.sm }}>
                  <View style={{ flex: 1 }}>
                    <Button variant="secondary" title="CANCEL" onPress={close} disabled={saving} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Button title="SAVE" onPress={handleSubmit(onSubmit)} disabled={saving} />
                  </View>
                </View>

                <View style={{ height: spacing.xl }} />
              </ScrollView>
            </>
          )}
        </View>
      </KeyboardAvoidingView>
    </View>
  );
};

export default TaskEditScreen;
