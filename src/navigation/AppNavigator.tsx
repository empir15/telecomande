import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types';
import SplashScreen from '../screens/SplashScreen';
import HomeScreen from '../screens/HomeScreen';
import DeviceListScreen from '../screens/DeviceListScreen';
import AddRemoteScreen from '../screens/AddRemoteScreen';
import BrandSelectScreen from '../screens/BrandSelectScreen';
import TestIRScreen from '../screens/TestIRScreen';
import SettingsScreen from '../screens/SettingsScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
        <Stack.Screen name="Splash"      component={SplashScreen} />
        <Stack.Screen name="DeviceList"  component={DeviceListScreen} />
        <Stack.Screen name="Home"        component={HomeScreen} />
        <Stack.Screen name="AddRemote"   component={AddRemoteScreen} />
        <Stack.Screen name="BrandSelect" component={BrandSelectScreen} />
        <Stack.Screen name="TestIR"      component={TestIRScreen} />
        <Stack.Screen name="Settings"    component={SettingsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
