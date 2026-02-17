import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Import des écrans
import Home from './index';
import lyceepriv from './lyceepriv';
import nbrlyceeac from './nbrlyceeac';
import accpro from './accpro';
import creteilmail from './creteilmail';
import majlyceecreteil from './majlyceecreteil';

const Stack = createNativeStackNavigator();

export default function Navigation() {
  return (
    <Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: '#2c3e50' }, headerTintColor: '#fff' }}>
        <Stack.Screen name="Home" component={Home} options={{ title: 'TP Lycées' }} />
        <Stack.Screen name="lyceepriv" component={lyceepriv} options={{ title: 'Privés Paris' }} />
        <Stack.Screen name="nbrlyceeac" component={nbrlyceeac} options={{ title: 'Stats Académies' }} />
        <Stack.Screen name="accpro" component={accpro} options={{ title: 'Top Lycées Pro' }} />
        <Stack.Screen name="creteilmail" component={creteilmail} options={{ title: 'Emails Créteil' }} />
        <Stack.Screen name="majlyceecreteil" component={majlyceecreteil} options={{ title: 'Mises à jour 2026' }} />
      </Stack.Navigator>
  );
}