
import React, { useState } from "react";
import {View,Text,StyleSheet,ScrollView,Alert,KeyboardAvoidingView,Platform,TouchableOpacity, Image} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useAuth } from "../../contexts/AuthContext";
import { useTheme } from "../../contexts/ThemeContext";
import { getThemeColors } from "../../utils/theme";
import CustomButton from "../../components/CustomButton";
import CustomInput from "../../components/CustomInput";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigation = useNavigation<any>();
  const { theme } = useTheme();
  const colors = getThemeColors(theme);

  const handleLogin = async () => {
    // Validaciones básicas
    if (!email.trim()) {
      Alert.alert("Error", "Por favor ingresa tu correo electrónico");
      return;
    }

    if (!password.trim()) {
      Alert.alert("Error", "Por favor ingresa tu contraseña");
      return;
    }

    // Validación simple de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Alert.alert("Error", "Por favor ingresa un correo electrónico válido");
      return;
    }

    setIsLoading(true);
    try {
      const success = await login(email, password);
      if (success) {
      
        navigation.navigate("Tabs");
      } else {
        Alert.alert(
          "Error de autenticación",
          "Correo o contraseña incorrectos. Por favor verifica tus credenciales."
        );
      }
    } catch (error) {
      console.error("Login error:", error);
      Alert.alert(
        "Error",
        "Ocurrió un error al iniciar sesión. Por favor intenta nuevamente."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = () => {
    Alert.alert(
      "Recuperar Contraseña",
      "Funcionalidad en desarrollo. Por favor contacta al soporte si olvidaste tu contraseña."
    );
  };

  const handleRegister = () => {
    navigation.navigate("Register");
  };

  const handleSkipLogin = () => {
    Alert.alert(
      "Acceso rápido",
      "¿Deseas continuar sin una cuenta? Algunas funcionalidades estarán limitadas.",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Continuar",
          onPress: () => {
          
            navigation.navigate("Tabs");
          }
        }
      ]
    );
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background }]}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
         
          <View style={styles.logoContainer}>
            {}
            <View style={[styles.placeholderLogo, { backgroundColor: colors.primary }]}>
              <Text style={styles.placeholderLogoText}>CH</Text>
            </View>
            <Text style={[styles.title, { color: colors.text }]}>
              ComercianteHN
            </Text>
            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
              Tu guía para formalizar tu emprendimiento
            </Text>
          </View>

         
          <View style={styles.formContainer}>
            <Text style={[styles.formTitle, { color: colors.text }]}>
              Iniciar Sesión
            </Text>
            
            <CustomInput
              type="email"
              value={email}
              placeholder="Correo electrónico"
              onChange={setEmail}
              required
            />
            
            <CustomInput
              type="password"
              value={password}
              placeholder="Contraseña"
              onChange={setPassword}
              required
            />
            
            <TouchableOpacity
              onPress={handleForgotPassword}
            >
              <Text style={[styles.forgotPassword, { color: colors.primary }]}>
                ¿Olvidaste tu contraseña?
              </Text>
            </TouchableOpacity>
            
            <CustomButton
              title={isLoading ? "Iniciando sesión..." : "Iniciar Sesión"}
              onPress={handleLogin}
              variant="primary"
              disabled={isLoading}
            />
            
            <View style={styles.divider}>
              <View style={[styles.dividerLine, { backgroundColor: colors.border }]} />
              <Text style={[styles.dividerText, { color: colors.textSecondary }]}>
                o
              </Text>
              <View style={[styles.dividerLine, { backgroundColor: colors.border }]} />
            </View>
            
            <CustomButton
              title="Crear una cuenta"
              onPress={handleRegister}
              variant="secondary"
            />
            
            <TouchableOpacity
              onPress={handleSkipLogin}
              style={styles.skipContainer}
            >
              <Text style={[styles.skipText, { color: colors.textSecondary }]}>
                Continuar sin cuenta
              </Text>
              <Text style={[styles.skipHint, { color: colors.primary }]}>
                (Funcionalidades limitadas)
              </Text>
            </TouchableOpacity>
          </View>

          
          <View style={[styles.infoCard, { backgroundColor: colors.card }]}>
            <Text style={[styles.infoTitle, { color: colors.text }]}>
              🔒 Seguridad
            </Text>
            <Text style={[styles.infoText, { color: colors.textSecondary }]}>
              • Tus datos están protegidos con encriptación{"\n"}
              • Nunca compartimos tu información personal{"\n"}
              • Puedes eliminar tu cuenta en cualquier momento
            </Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
  },
  content: {
    paddingHorizontal: 24,
    paddingVertical: 40,
  },
  logoContainer: {
    alignItems: "center",
    marginBottom: 40,
  },
  placeholderLogo: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  placeholderLogoText: {
    color: 'white',
    fontSize: 32,
    fontWeight: 'bold',
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    textAlign: "center",
    lineHeight: 22,
  },
  formContainer: {
    marginBottom: 30,
  },
  formTitle: {
    fontSize: 24,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 24,
  },
  forgotPassword: {
    fontSize: 14,
    fontWeight: "500",
    textAlign: "right",
    marginBottom: 24,
    marginTop: 8,
  },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
  },
  dividerText: {
    marginHorizontal: 16,
    fontSize: 14,
    fontWeight: "500",
  },
  skipContainer: {
    alignItems: "center",
    marginTop: 24,
  },
  skipText: {
    fontSize: 14,
    fontWeight: "500",
    marginBottom: 4,
  },
  skipHint: {
    fontSize: 12,
    fontStyle: "italic",
  },
  infoCard: {
    borderRadius: 16,
    padding: 20,
    marginTop: 20,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 12,
  },
  infoText: {
    fontSize: 14,
    lineHeight: 20,
  },
});