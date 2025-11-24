
import React, { useEffect } from "react";
import { Text } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { Provider, useDispatch } from "react-redux";
import { store } from "./src/store";
import { ThemeProvider } from "./src/contexts/ThemeContext";
import { LanguageProvider } from "./src/contexts/LanguageContext";
import { AuthProvider } from "./src/contexts/AuthContext";
import StackNavigator from "./src/navigation/StackNavigator";
import { navigationRef } from "./src/navigation/navigationRef";
import { initializeUser } from "./src/store/userSlice";
import { initializeProgress } from "./src/store/progressSlice";


function ErrorBoundary({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

function ReduxInitializer({ children }: { children: React.ReactNode }) {
  const dispatch = useDispatch();
  
  useEffect(() => {
    try {
      dispatch(initializeUser());
      dispatch(initializeProgress());
    } catch (error) {
      console.error('Error inicializando Redux:', error);
    }
  }, [dispatch]);

  return <>{children}</>;
}

export default function App() {
  return (
    <ErrorBoundary>
      <Provider store={store}>
        <ThemeProvider>
          <LanguageProvider>
            <AuthProvider>
              <ReduxInitializer>
                <NavigationContainer >
                  <StackNavigator />
                </NavigationContainer>
              </ReduxInitializer>
            </AuthProvider>
          </LanguageProvider>
        </ThemeProvider>
      </Provider>
    </ErrorBoundary>
  );
}