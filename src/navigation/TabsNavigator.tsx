
import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { MaterialIcons } from "@expo/vector-icons";
import { useTheme } from "../contexts/ThemeContext";
import { getThemeColors } from "../utils/theme";
import HomeScreen from "../screens/HomeScreen";
import FormalizacionGuideScreen from "../screens/formalizacion/FormalizacionGuideScreen";
import ChecklistScreen from "../screens/checklist/ChecklistScreen"; 
import RecursosScreen from "../screens/recursos/RecursosScreen";
import PerfilScreen from "../screens/perfil/PerfilScreen";
import DocumentosScreen from "../screens/documentos/DocumentosScreen"; 

export type TabsParamList = {
  Home: undefined;
  Guia: undefined;
  Checklist: undefined;
  Recursos: undefined;
  Perfil: undefined;
  Documentos: undefined; 
};

const Tab = createBottomTabNavigator<TabsParamList>();

export default function TabsNavigator() {
  const { theme } = useTheme();
  const colors = getThemeColors(theme);

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: true,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: {
          backgroundColor: colors.card,
          borderTopColor: colors.border,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: "Inicio",
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="home" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Guia"
        component={FormalizacionGuideScreen}
        options={{
          title: "Guía",
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="list-alt" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Checklist"
        component={ChecklistScreen}
        options={{
          title: "Checklist",
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="check-box" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Recursos"
        component={RecursosScreen}
        options={{
          title: "Recursos",
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="help-outline" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Perfil"
        component={PerfilScreen}
        options={{
          title: "Perfil",
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="person" size={size} color={color} />
          ),
        }}
      />
      { }
      <Tab.Screen
        name="Documentos"
        component={DocumentosScreen}
        options={{
          title: "Documentos",
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="description" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}