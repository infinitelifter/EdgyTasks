import React from 'react';
import { Modal, Pressable, StyleSheet, View, ViewStyle } from 'react-native';
import { useTheme } from '../../theme/useTheme';

type GenericModalProps = {
  visible: boolean;
  onClose: () => void;
  children: React.ReactNode;
  contentStyle?: ViewStyle;
};

const GenericModal: React.FC<GenericModalProps> = ({ visible, onClose, children, contentStyle }) => {
  const { colors, spacing } = useTheme();

  return (
    <Modal transparent visible={visible} animationType="slide" onRequestClose={onClose}>
      <View style={styles.screen}>
        <Pressable style={[styles.overlay, { backgroundColor: colors.overlay }]} onPress={onClose} />

        <View
          style={[
            styles.sheet,
            {
              backgroundColor: colors.card,
              borderTopColor: colors.border,
              paddingTop: spacing.lg,
              paddingRight: spacing.lg,
              paddingBottom: spacing.xl,
              paddingLeft: spacing.lg,
            },
            contentStyle,
          ]}
        >
          <View style={[styles.handle, { backgroundColor: colors.muted }]} />
          {children}
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
  },
  sheet: {
    width: '100%',
    borderTopWidth: 2,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    shadowColor: '#000000',
    shadowOpacity: 0.12,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: -9 },
    elevation: 18,
  },
  handle: {
    alignSelf: 'center',
    width: 40,
    height: 3,
    borderRadius: 2,
    opacity: 0.5,
    marginBottom: 40,
  },
});

export default GenericModal;
