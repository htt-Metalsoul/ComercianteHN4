import React from "react";
 import { createNativeStackNavigator } from "@react-navigation/native-stack";
    import OnboardingScreen from "../screens/onboarding/OnboardingScreen";
    import PreferenceSelectionScreen from "../screens/onboarding/PreferenceSelectionScreen";
 import TabsNavigator from "./TabsNavigator";
 import DocumentosScreen from "../screens/documentos/DocumentosScreen"; 


 export type RootStackParamList = {
   Onboarding: undefined;
  PreferenceSelection: undefined;
   Tabs: undefined;
   Documentos: undefined;
 };

 const Stack = createNativeStackNavigator<RootStackParamList>();

 export default function StackNavigator() {

   return (
     <Stack.Navigator 
       initialRouteName="Onboarding"
       screenOptions={{ 
        headerShown: false,
         animation: 'slide_from_right',
        gestureEnabled: true
       }}
     >
       <Stack.Screen 
         name="Onboarding" 
         component={OnboardingScreen}
         options={{
           animation: 'fade'
         }}
       />
       <Stack.Screen 
         name="PreferenceSelection" 
         component={PreferenceSelectionScreen}
       />
       <Stack.Screen 
         name="Tabs" 
         component={TabsNavigator}
       />
     <Stack.Screen 
        name="Documentos" 
         component={DocumentosScreen}       />
    </Stack.Navigator>
  );
}

