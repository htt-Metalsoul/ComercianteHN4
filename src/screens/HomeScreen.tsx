// src/screens/HomeScreen.tsx
import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useAppSelector } from "../store/hooks";
import { useTheme } from "../contexts/ThemeContext";
import { getThemeColors } from "../utils/theme";
import CustomButton from "../components/CustomButton";
import { MaterialIcons } from "@expo/vector-icons";

const menuItems = [

  {
    title: "Formalización Paso a Paso",
    description: "Guía completa del proceso de formalización",
    icon: "list-alt" as const,
    screen: "Guia",
  },
  {
    title: "Documentos Necesarios", 
    description: "Lista de documentos requeridos para cada trámite",
    icon: "description" as const,
    screen: "Documentos",
  },
  

  {
    title: "Simulador de Costos",
    description: "Calcula los costos aproximados de formalización", 
    icon: "calculate" as const,
    screen: "Simulador",
  },
  {
    title: "Checklist de Trámites",
    description: "Sigue tu progreso y marca trámites completados",
    icon: "check-box" as const,
    screen: "Checklist", 
  },
  {
    title: "Recursos y Apoyo",
    description: "Capacitaciones, plantillas y asesoría",
    icon: "help-outline" as const,
    screen: "Recursos",
  },
];

export default function HomeScreen() {
  const navigation = useNavigation<any>();
  const user = useAppSelector((state) => state.user);
  const progress = useAppSelector((state) => state.progress);
  const { theme } = useTheme();
  const colors = getThemeColors(theme);

  
  const safeProgress = progress || { 
    tramites: [], 
    completedCount: 0, 
    totalCount: 0 
  };
  
  const completionPercentage = safeProgress.totalCount > 0 
    ? Math.round((safeProgress.completedCount / safeProgress.totalCount) * 100) 
    : 0;

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={[styles.welcome, { color: colors.text }]}>
          ¡Bienvenido{user?.name ? `, ${user.name}` : ''}!
        </Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          {user?.city ? `Emprendiendo en ${user.city}` : "Tu guía para formalizar tu emprendimiento"}
        </Text>
        
        {/* Progress Card */}
        <View style={[styles.progressCard, { backgroundColor: colors.card }]}>
          <Text style={[styles.progressTitle, { color: colors.text }]}>
            Progreso de Trámites
          </Text>
          <View style={styles.progressBarContainer}>
            <View 
              style={[
                styles.progressBar, 
                { 
                  backgroundColor: colors.primary,
                  width: `${completionPercentage}%` 
                }
              ]} 
            />
          </View>
          <Text style={[styles.progressText, { color: colors.textSecondary }]}>
            {safeProgress.completedCount} de {safeProgress.totalCount} trámites completados ({completionPercentage}%)
          </Text>
        </View>
      </View>

      {/* Menu Grid */}
      <View style={styles.menuGrid}>
        {menuItems.map((item, index) => (
          <View 
            key={index} 
            style={[styles.menuCard, { backgroundColor: colors.card }]}
          >
            <MaterialIcons 
              name={item.icon} 
              size={48} 
              color={colors.primary} 
              style={styles.menuIcon}
            />
            <Text style={[styles.menuTitle, { color: colors.text }]}>
              {item.title}
            </Text>
            <Text style={[styles.menuDescription, { color: colors.textSecondary }]}>
              {item.description}
            </Text>
            <CustomButton
              title="Ver más"
              onPress={() => navigation.navigate(item.screen)}
              variant="primary"
            />
          </View>
        ))}
      </View>

      {/* Información Adicional */}
      <View style={[styles.infoCard, { backgroundColor: colors.card }]}>
        <Text style={[styles.infoTitle, { color: colors.text }]}>
          💡 ¿Por qué formalizar tu emprendimiento?
        </Text>
        <Text style={[styles.infoText, { color: colors.textSecondary }]}>
          • Acceso a créditos y financiamiento{"\n"}
          • Protección legal de tu negocio{"\n"}
          • Posibilidad de facturar formalmente{"\n"}
          • Credibilidad con clientes y proveedores{"\n"}
          • Acceso a programas gubernamentales
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 24,
    paddingBottom: 16,
  },
  welcome: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 24,
  },
  progressCard: {
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 3,
  },
  progressTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 12,
  },
  progressBarContainer: {
    height: 8,
    backgroundColor: "#E2E8F0",
    borderRadius: 4,
    marginBottom: 8,
    overflow: "hidden",
  },
  progressBar: {
    height: "100%",
    borderRadius: 4,
  },
  progressText: {
    fontSize: 14,
    fontWeight: "500",
  },
  menuGrid: {
    padding: 16,
    gap: 16,
  },
  menuCard: {
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  menuIcon: {
    marginBottom: 12,
  },
  menuTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 8,
  },
  menuDescription: {
    fontSize: 14,
    marginBottom: 16,
    lineHeight: 20,
  },
  infoCard: {
    margin: 16,
    marginTop: 8,
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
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