import React, { useEffect } from "react";
import { Text, LogBox, StatusBar, Platform } from "react-native";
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

function LoadingScreen() {
  return (
    <Text 
      style={{ 
        flex: 1, 
        textAlign: 'center', 
        textAlignVertical: 'center',
        fontSize: 16,
        color: '#333'
      }}
    >
      Cargando ComercianteHN...
    </Text>
  );
}


function ErrorBoundary({ children }: { children: React.ReactNode }) {
  const [hasError, setHasError] = React.useState(false);
  const [error, setError] = React.useState<Error | null>(null);

  React.useEffect(() => {
    const errorHandler = (error: Error) => {
      console.error('Error capturado:', error);
      setError(error);
      setHasError(true);
    };

    // Capturar errores no controlados
    const originalErrorHandler = ErrorUtils.getGlobalHandler();
    ErrorUtils.setGlobalHandler(errorHandler);

    return () => {
      ErrorUtils.setGlobalHandler(originalErrorHandler);
    };
  }, []);

  if (hasError) {
    return (
      <Text 
        style={{ 
          flex: 1, 
          textAlign: 'center', 
          textAlignVertical: 'center', 
          padding: 20,
          fontSize: 14,
          color: '#e53e3e'
        }}
      >
        ⚠️ Ocurrió un error. Reinicia la aplicación.
        {error && `\n\nError: ${error.message.substring(0, 100)}...`}
      </Text>
    );
  }

  return <>{children}</>;
}


const configureProductionSettings = () => {

  if (!__DEV__) {
    LogBox.ignoreAllLogs();
    console.log = () => {};
    console.warn = () => {};
    console.error = () => {};
  } else {

    LogBox.ignoreLogs([
      'Setting a timer',
      'VirtualizedLists should never be nested',
      'Require cycle:',
      'Non-serializable value',
    ]);
  }


  if (Platform.OS === 'android') {
    require('react-native').UIManager.setLayoutAnimationEnabledExperimental?.(true);
  }
};

function ReduxInitializer({ children }: { children: React.ReactNode }) {
  const dispatch = useDispatch();
  const [isReady, setIsReady] = React.useState(false);
  
  useEffect(() => {
    const initApp = async () => {
      try {
        
        configureProductionSettings();
        
    
        const initPromise = Promise.all([
          dispatch(initializeUser()),
          dispatch(initializeProgress())
        ]);

        
        const timeoutPromise = new Promise(resolve => 
          setTimeout(resolve, 3000)
        );

        await Promise.race([initPromise, timeoutPromise]);
        
        
        setTimeout(() => setIsReady(true), 300);
      } catch (error) {
        console.error('Error en inicialización:', error);
        setIsReady(true); 
      }
    };

    initApp();
  }, [dispatch]);

  if (!isReady) {
    return <LoadingScreen />;
  }

  return <>{children}</>;
}

export default function App() {
  const [appReady, setAppReady] = React.useState(false);

 
  useEffect(() => {
  
    configureProductionSettings();
    
   
    const timer = setTimeout(() => {
      setAppReady(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  if (!appReady) {
    return <LoadingScreen />;
  }

  return (
    <ErrorBoundary>
      <Provider store={store}>
        <ThemeProvider>
          <LanguageProvider>
            <AuthProvider>
              <ReduxInitializer>
                <NavigationContainer ref={navigationRef}>
                  <StatusBar 
                    backgroundColor="transparent"
                    translucent
                    barStyle={Platform.OS === 'ios' ? 'dark-content' : 'light-content'}
                  />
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