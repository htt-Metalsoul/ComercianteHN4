import React from "react";
import { View, Text, StyleSheet, ScrollView, Image } from "react-native"; 
import { useNavigation } from "@react-navigation/native";
import { useAppSelector } from "../store/hooks";
import { useTheme } from "../contexts/ThemeContext";
import { getThemeColors } from "../utils/theme";
import CustomButton from "../components/CustomButton";

const menuItems = [
  {
    title: "Mi Perfil",
    description: "Gestiona tu cuenta y configuración",
    //image: require("../imagene/assets/images/onboarding/welcome.png"), 
    screen: "Perfil", 
  },
  {
    title: "Formalización Paso a Paso",
    description: "Guía completa del proceso de formalización",
    //image: require("../imagene/assets/images/icons/camara.png"), 
    screen: "Guia",
  },
  {
    title: "Documentos Necesarios", 
    description: "Lista de documentos requeridos para cada trámite",
    //image: require("../imagene/assets/images/icons/documentos.png"), 
    screen: "Documentos",
  },
  {
    title: "Simulador de Costos",
    description: "Calcula los costos aproximados de formalización", 
    //image: require("../imagene/assets/images/icons/costos.png"), 
    screen: "Simulador",
  },
  {
    title: "Checklist de Trámites",
    description: "Sigue tu progreso y marca trámites completados",
    //image: require("../imagene/assets/images/icons/checklist.png"), 
    screen: "Checklist", 
  },
  {
    title: "Recursos y Apoyo",
    description: "Capacitaciones, plantillas y asesoría",
    //image: require("../imagene/assets/images/icons/recursos.png"), 
    screen: "Recursos",
  },
  {
    title: "Preguntas Frecuentes",
    description: "Respuestas a dudas comunes sobre formalización",
    //image: require("../imagene/assets/images/icons/notario.png"), 
    screen: "FAQ",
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

      {/* Menu Grid - 2 columnas */}
      <View style={styles.menuGrid}>
        {menuItems.map((item, index) => (
          <View 
            key={index} 
            style={[styles.menuCard, { backgroundColor: colors.card }]}
          >
            <Image 
              //source={item.image}
              style={styles.menuImage}
              resizeMode="contain"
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
             // style={styles.menuButton} 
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
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 16,
  },
  menuCard: {
    width: "50%", 
    borderRadius: 16,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
    alignItems: "center",
  },
  menuImage: {
    width: 60,
    height: 60,
    marginBottom: 12,
  },
  menuTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
    textAlign: "center",
  },
  menuDescription: {
    fontSize: 12,
    marginBottom: 12,
    lineHeight: 16,
    textAlign: "center",
  },
  menuButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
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