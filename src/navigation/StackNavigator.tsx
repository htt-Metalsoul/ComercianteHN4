import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { View, ActivityIndicator } from 'react-native';
import { useAuth } from '../contexts/AuthContext';
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';
import HomeScreen from '../screens/HomeScreen';
import PerfilScreen from '../screens/perfil/PerfilScreen';
import GuiaScreen from '../screens/formalizacion/FormalizacionGuideScreen';
import DocumentosScreen from '../screens/documentos/DocumentosScreen';
import SimuladorScreen from '../screens/simulador/SimuladorScreen';
import ChecklistScreen from '../screens/checklist/ChecklistScreen';
import RecursosScreen from '../screens/recursos/RecursosScreen';
import FAQScreen from '../screens/faq/FAQScreen';


export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
    Home: undefined;
  Guia: undefined;
  Documentos: undefined;
  Simulador: undefined;
  Perfil: undefined;
  Checklist: undefined;
  Recursos: undefined;
  FAQ: undefined;
  PreferenceSelection?: undefined; 
};

const Stack = createStackNavigator<RootStackParamList>();

const StackNavigator = () => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <View style={{ 
        flex: 1, 
        justifyContent: 'center', 
        alignItems: 'center',
        backgroundColor: '#fff'
      }}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
   // <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: '#007AFF',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        {user ? (
  
          <>
            <Stack.Screen 
              name="Home" 
              component={HomeScreen}
              options={{
                title: 'Inicio',
                headerLeft: () => null,
              }}
            />
            <Stack.Screen 
              name="Perfil" 
              component={PerfilScreen}
              options={{
                title: 'Mi Perfil',
                headerBackTitle: 'Atrás',
              }}
            />
            <Stack.Screen 
              name="Guia" 
              component={GuiaScreen}
              options={{ title: 'Guía Paso a Paso' }}
            />
            <Stack.Screen 
              name="Documentos" 
              component={DocumentosScreen}
              options={{ title: 'Documentos Necesarios' }}
            />
            <Stack.Screen 
              name="Simulador" 
              component={SimuladorScreen}
              options={{ title: 'Simulador de Costos' }}
            />
            <Stack.Screen 
              name="Checklist" 
              component={ChecklistScreen}
              options={{ title: 'Checklist de Trámites' }}
            />
            <Stack.Screen 
              name="Recursos" 
              component={RecursosScreen}
              options={{ title: 'Recursos y Apoyo' }}
            />
            <Stack.Screen 
              name="FAQ" 
              component={FAQScreen}
              options={{ title: 'Preguntas Frecuentes' }}
            />
           
          </>
        ) : (
          // Usuario NO autenticado
          <>
            <Stack.Screen 
              name="Login" 
              component={LoginScreen}
              options={{ title: 'Iniciar Sesión', headerShown: false }}
            />
            <Stack.Screen 
              name="Register" 
              component={RegisterScreen}
              options={{ title: 'Registrarse' }}
            />
          </>
        )}
      </Stack.Navigator>
    ////</NavigationContainer>
  );
};

export default StackNavigator;