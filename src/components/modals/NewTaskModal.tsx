import React, { useMemo } from 'react';
import { Image, Pressable, StyleSheet, TextInput, View } from 'react-native';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import GenericModal from './GenericModal';
import Text from '../Text';
import Button from '../Button';
import { useTheme } from '../../theme/useTheme';
import { icons } from '../../../assets/icons';
import ToggleSwitch from '../ToggleSwitch';
import { useCreateTaskMutation } from '../../queries/tasks';

type NewTaskModalProps = {
  visible: boolean;
  onClose: () => void;
  onCreated?: () => void;
};

const schema = yup.object({
  taskName: yup.string().trim().required(),
  description: yup.string().default(''),
  estimation: yup.string().default(''),
  isHighPriority: yup.boolean().required(),
});

type FormValues = yup.InferType<typeof schema>;

const NewTaskModal: React.FC<NewTaskModalProps> = ({ visible, onClose, onCreated }) => {
  const { colors, spacing } = useTheme();
  const createMutation = useCreateTaskMutation();

  const defaultValues = useMemo<FormValues>(
    () => ({
      taskName: '',
      description: '',
      estimation: '',
      isHighPriority: false,
    }),
    [],
  );

  const {
    control,
    handleSubmit,
    reset,
    formState: { isValid },
  } = useForm<FormValues>({
    defaultValues,
    mode: 'onChange',
    resolver: yupResolver(schema),
  });

  const closeAndReset = () => {
    reset(defaultValues);
    onClose();
  };

  const submit = async (values: FormValues) => {
    const trimmedName = values.taskName.trim();
    const name = values.isHighPriority ? `High priority - ${trimmedName}` : trimmedName;

    await createMutation.mutateAsync({
      name,
      description: values.description.trim() ? values.description.trim() : undefined,
      estimation: values.estimation.trim() ? values.estimation.trim() : undefined,
      status: 'backlog',
    });

    onCreated?.();
    closeAndReset();
  };

  const submitting = createMutation.isPending;

  return (
    <GenericModal visible={visible} onClose={closeAndReset}>
      <View style={styles.headerRow}>
        <View style={[styles.headerIconBox, { borderColor: colors.grey100, backgroundColor: colors.white }]}>
          <Image source={icons.task} style={styles.headerIcon} resizeMode="contain" />
        </View>

        <Pressable onPress={closeAndReset} hitSlop={12}>
          <Text style={[styles.closeText, { color: colors.grey300 }]}>CLOSE</Text>
        </Pressable>
      </View>

      <Text style={[styles.titleText, { color: colors.grey900 }]}>New task</Text>
      <Text style={[styles.subtitleText, { color: colors.grey300, marginTop: spacing.xs }]}>Create a new task.</Text>

      <View style={{ marginTop: spacing.lg, rowGap: spacing.sm }}>
        <Controller
          control={control}
          name="taskName"
          render={({ field: { value, onChange, onBlur } }) => (
            <TextInput
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              placeholder="Task name"
              placeholderTextColor={colors.grey300}
              style={[
                styles.input,
                {
                  borderColor: colors.grey100,
                  paddingHorizontal: spacing.md,
                  color: colors.grey900,
                },
              ]}
            />
          )}
        />

        <Controller
          control={control}
          name="description"
          render={({ field: { value, onChange, onBlur } }) => (
            <TextInput
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              placeholder="Description"
              placeholderTextColor={colors.grey300}
              multiline
              textAlignVertical="top"
              style={[
                styles.textArea,
                {
                  borderColor: colors.grey100,
                  paddingHorizontal: spacing.md,
                  paddingTop: spacing.md,
                  color: colors.grey900,
                },
              ]}
            />
          )}
        />

        <Controller
          control={control}
          name="estimation"
          render={({ field: { value, onChange, onBlur } }) => (
            <TextInput
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              placeholder="2w 1d 2h 30min"
              placeholderTextColor={colors.grey300}
              style={[
                styles.input,
                {
                  borderColor: colors.grey100,
                  paddingHorizontal: spacing.md,
                  color: colors.grey900,
                },
              ]}
            />
          )}
        />

        <Controller
          control={control}
          name="isHighPriority"
          render={({ field: { value, onChange } }) => (
            <View style={[styles.toggleRow, { backgroundColor: colors.grey200, paddingHorizontal: spacing.md }]}>
              <Text style={[styles.toggleLabel, { color: colors.grey900 }]}>Mark task as high priority</Text>
              <ToggleSwitch value={value} onValueChange={onChange} disabled={submitting} />
            </View>
          )}
        />
      </View>

      <View style={[styles.buttonsRow, { marginTop: spacing.xl, columnGap: spacing.sm }]}>
        <View style={{ flex: 1 }}>
          <Button variant="secondary" title="Cancel" onPress={closeAndReset} disabled={submitting} />
        </View>
        <View style={{ flex: 1 }}>
          <Button title="Add task" onPress={handleSubmit(submit)} disabled={!isValid || submitting} />
        </View>
      </View>
    </GenericModal>
  );
};

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 40,
  },
  headerIconBox: {
    width: 50,
    height: 50,
    borderRadius: 12,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerIcon: {
    width: 22,
    height: 22,
  },
  closeText: {
    fontFamily: 'ObjektivMk1',
    fontWeight: '800',
    fontSize: 12,
    lineHeight: 12,
    letterSpacing: 1.8,
    textTransform: 'uppercase',
    textAlign: 'center',
  },
  titleText: {
    fontFamily: 'ObjektivMk1',
    fontWeight: '700',
    fontSize: 22,
    lineHeight: 32,
  },
  subtitleText: {
    fontFamily: 'ObjektivMk1',
    fontWeight: '500',
    fontSize: 14,
    lineHeight: 14,
  },
  input: {
    height: 50,
    borderRadius: 12,
    borderWidth: 2,
    fontFamily: 'ObjektivMk1',
    fontWeight: '500',
    fontSize: 14,
  },
  textArea: {
    minHeight: 150,
    borderRadius: 12,
    borderWidth: 2,
    fontFamily: 'ObjektivMk1',
    fontWeight: '500',
    fontSize: 14,
  },
  toggleRow: {
    height: 58,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  toggleLabel: {
    fontFamily: 'ObjektivMk1',
    fontWeight: '600',
    fontSize: 14,
  },
  buttonsRow: {
    flexDirection: 'row',
  },
});

export default NewTaskModal;
