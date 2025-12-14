import React, { useCallback, useState } from 'react';
import { View, Image } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import TasksStack from './TasksStack';
import ProfileScreen from '../screens/profile/ProfileScreen';
import { useTheme } from '../theme/useTheme';
import NewTaskModal from '../components/modals/NewTaskModal';
import { icons } from '../../assets/icons';

export type AppTabParamList = {
  Dashboard: undefined;
  NewTask: undefined;
  Profile: undefined;
};

const Tab = createBottomTabNavigator<AppTabParamList>();

const EmptyScreen: React.FC = () => <View />;

const TAB_BTN = 44;
const DOT_SIZE = 6;
const DOT_GAP = 10;

const AppTabs: React.FC = () => {
  const { colors, spacing } = useTheme();
  const [isNewTaskModalVisible, setIsNewTaskModalVisible] = useState(false);

  const openNewTaskModal = useCallback(() => setIsNewTaskModalVisible(true), []);
  const closeNewTaskModal = useCallback(() => setIsNewTaskModalVisible(false), []);

  const renderDot = (focused: boolean) => (
    <View
      style={{
        width: DOT_SIZE,
        height: DOT_SIZE,
        borderRadius: DOT_SIZE / 2,
        backgroundColor: focused ? colors.textPrimary : 'transparent',
        marginTop: DOT_GAP,
      }}
    />
  );

  return (
    <>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarShowLabel: false,
          tabBarStyle: {
            backgroundColor: colors.card,
            borderTopColor: colors.border,
            borderTopWidth: 2,

            paddingTop: spacing.lg,
            paddingLeft: spacing.xxl,
            paddingRight: spacing.xxl,

            paddingBottom: spacing.xl,

            height: TAB_BTN + spacing.lg + spacing.xl + DOT_GAP + DOT_SIZE,
          },
          tabBarItemStyle: {
            flex: 1,
            alignItems: 'center',
            justifyContent: 'center',
          },
          tabBarIcon: ({ focused }) => {
            if (route.name === 'Dashboard') {
              return (
                <View style={{ alignItems: 'center' }}>
                  <View
                    style={{
                      width: TAB_BTN,
                      height: TAB_BTN,
                      borderRadius: 12,
                      backgroundColor: focused ? colors.surface : 'transparent',
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}
                  >
                    <Image source={icons.dashboard} style={{ width: 22, height: 22 }} resizeMode="contain" />
                  </View>
                  {renderDot(focused)}
                </View>
              );
            }

            if (route.name === 'NewTask') {
              return (
                <View style={{ alignItems: 'center' }}>
                  <View
                    style={{
                      width: TAB_BTN,
                      height: TAB_BTN,
                      borderRadius: 12,
                      backgroundColor: colors.primary,
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}
                  >
                    <Image source={icons.plus} style={{ width: 22, height: 22 }} resizeMode="contain" />
                  </View>
                  {renderDot(false)}
                </View>
              );
            }

            if (route.name === 'Profile') {
              return (
                <View style={{ alignItems: 'center' }}>
                  <View
                    style={{
                      width: TAB_BTN,
                      height: TAB_BTN,
                      borderRadius: 12,
                      backgroundColor: focused ? colors.surface : 'transparent',
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}
                  >
                    <Image source={icons.profile} style={{ width: 22, height: 22 }} resizeMode="contain" />
                  </View>
                  {renderDot(focused)}
                </View>
              );
            }

            return null;
          },
        })}
      >
        <Tab.Screen name="Dashboard" component={TasksStack} />
        <Tab.Screen
          name="NewTask"
          component={EmptyScreen}
          listeners={{
            tabPress: event => {
              event.preventDefault();
              openNewTaskModal();
            },
          }}
        />
        <Tab.Screen name="Profile" component={ProfileScreen} />
      </Tab.Navigator>

      <NewTaskModal visible={isNewTaskModalVisible} onClose={closeNewTaskModal} />
    </>
  );
};

export default AppTabs;
