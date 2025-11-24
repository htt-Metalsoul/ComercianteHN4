
import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { setUserProfile, toggleNotifications } from "../../store/userSlice";
import { useTheme } from "../../contexts/ThemeContext";
import { getThemeColors } from "../../utils/theme";
import CustomButton from "../../components/CustomButton";
import CustomInput from "../../components/CustomInput";

export default function PerfilScreen() {
  const user = useAppSelector((state) => state.user);
  const progress = useAppSelector((state) => state.progress);
  const dispatch = useAppDispatch();
  const { theme } = useTheme();
  const colors = getThemeColors(theme);

  const completionPercentage = Math.round((progress.completedCount / progress.totalCount) * 100);

  const handleNotificationToggle = () => {
    dispatch(toggleNotifications());
  };

  const handleEditProfile = () => {
  
    alert('Funcionalidad de edición de perfil en desarrollo');
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>
          Mi Perfil
        </Text>
      </View>

      {/* Información del Usuario */}
      <View style={[styles.section, { backgroundColor: colors.card }]}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Información Personal
        </Text>
        
        <View style={styles.infoItem}>
          <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Nombre:</Text>
          <Text style={[styles.infoValue, { color: colors.text }]}>
            {user.name || "No especificado"}
          </Text>
        </View>
        
        <View style={styles.infoItem}>
          <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Ciudad:</Text>
          <Text style={[styles.infoValue, { color: colors.text }]}>
            {user.city || "No especificada"}
          </Text>
        </View>
        
        <View style={styles.infoItem}>
          <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Tipo de emprendimiento:</Text>
          <Text style={[styles.infoValue, { color: colors.text }]}>
            {user.emprendimientoType || "No especificado"}
          </Text>
        </View>

        <CustomButton
          title="Editar Perfil"
          onPress={handleEditProfile}
          variant="secondary"
        />
      </View>

      {/* Progreso */}
      <View style={[styles.section, { backgroundColor: colors.card }]}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Mi Progreso
        </Text>
        
        <View style={styles.progressContainer}>
          <View style={styles.progressCircle}>
            <Text style={[styles.progressText, { color: colors.primary }]}>
              {completionPercentage}%
            </Text>
          </View>
          <View style={styles.progressInfo}>
            <Text style={[styles.progressCount, { color: colors.text }]}>
              {progress.completedCount} de {progress.totalCount} trámites
            </Text>
            <Text style={[styles.progressDescription, { color: colors.textSecondary }]}>
              completados en tu proceso de formalización
            </Text>
          </View>
        </View>
  
          {completionPercentage === 100 && (
          <View style={[styles.completionBadge, { backgroundColor: colors.success }]}>
            <Text style={styles.completionText}>¡Felicidades! Has completado todos los trámites</Text>
          </View>
        )}
      </View>

      {/* Configuraciones */}
      <View style={[styles.section, { backgroundColor: colors.card }]}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Configuraciones
        </Text>
        
        <View style={styles.settingItem}>
          <View style={styles.settingInfo}>
            <Text style={[styles.settingLabel, { color: colors.text }]}>
              Notificaciones
            </Text>
            <Text style={[styles.settingDescription, { color: colors.textSecondary }]}>
              Recibir recordatorios de trámites y actualizaciones
            </Text>
          </View>
          <CustomButton
            title={user.notifications ? "Activadas" : "Desactivadas"}
            onPress={handleNotificationToggle}
            variant={user.notifications ? "primary" : "secondary"}
          />
        </View>

        <View style={styles.settingItem}>
          <View style={styles.settingInfo}>
            <Text style={[styles.settingLabel, { color: colors.text }]}>
              Estado de trámites
            </Text>
            <Text style={[styles.settingDescription, { color: colors.textSecondary }]}>
              {user.hasStartedTramites ? "Ya inicié trámites" : "Voy a empezar trámites"}
            </Text>
          </View>
        </View>
      </View>

      {/* Acciones Rápidas */}
      <View style={[styles.section, { backgroundColor: colors.card }]}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Acciones Rápidas
        </Text>
        
        <View style={styles.actionsGrid}>
          <CustomButton
            title="Ver Checklist"
            onPress={() => {}}
            variant="secondary"
          />
          <CustomButton
            title="Simular Costos"
            onPress={() => {}}
            variant="secondary"
          />
          <CustomButton
            title="Recursos"
            onPress={() => {}}
            variant="secondary"
          />
          <CustomButton
            title="Preguntas Frecuentes"
            onPress={() => {}}
            variant="secondary"
          />
        </View>
      </View>

      {/* Información de la App */}
      <View style={[styles.footer, { backgroundColor: colors.card }]}>
        <Text style={[styles.footerText, { color: colors.textSecondary }]}>
          FormalizaHN v1.0.0{'\n'}
          Tu guía completa para formalizar emprendimientos en Honduras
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
  title: {
    fontSize: 24,
    fontWeight: "700",
  },
  section: {
    margin: 16,
    marginTop: 0,
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 16,
  },
  infoItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
  },
  infoLabel: {
    fontSize: 14,
    fontWeight: "500",
  },
  infoValue: {
    fontSize: 14,
    fontWeight: "600",
  },
  progressContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  progressCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 4,
    borderColor: "#0EA5E9",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  progressText: {
    fontSize: 18,
    fontWeight: "700",
  },
  progressInfo: {
    flex: 1,
  },
  progressCount: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 4,
  },
  progressDescription: {
    fontSize: 14,
  },
  completionBadge: {
    marginTop: 12,
    padding: 12,
    borderRadius: 8,
  },
  completionText: {
    color: "white",
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
  },
  settingItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
  },
  settingInfo: {
    flex: 1,
    marginRight: 12,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: "500",
    marginBottom: 4,
  },
  settingDescription: {
    fontSize: 14,
  },
  actionsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  footer: {
    margin: 16,
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  footerText: {
    fontSize: 12,
    textAlign: "center",
    lineHeight: 16,
  },
});