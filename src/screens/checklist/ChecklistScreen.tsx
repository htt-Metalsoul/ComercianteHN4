
import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { toggleTramite } from "../../store/progressSlice";
import { useTheme } from "../../contexts/ThemeContext";
import { getThemeColors } from "../../utils/theme";
import CustomButton from "../../components/CustomButton";

export default function ChecklistScreen() {
  const progress = useAppSelector((state) => state.progress);
  const dispatch = useAppDispatch();
  const { theme } = useTheme();
  const colors = getThemeColors(theme);

 
  const safeProgress = progress || { 
    tramites: [], 
    completedCount: 0, 
    totalCount: 0 
  };

  const tramitesPorCategoria = {
    formalizacion: safeProgress.tramites.filter((t: any) => t.category === 'formalizacion'),
    documentos: safeProgress.tramites.filter((t: any) => t.category === 'documentos'),
  };

  const completionPercentage = safeProgress.totalCount > 0 
    ? Math.round((safeProgress.completedCount / safeProgress.totalCount) * 100) 
    : 0;

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>
          Checklist de Trámites
        </Text>
        
        {/* Progress Overview */}
        <View style={[styles.progressOverview, { backgroundColor: colors.card }]}>
          <View style={styles.progressCircle}>
            <Text style={[styles.progressPercentage, { color: colors.primary }]}>
              {completionPercentage}%
            </Text>
            <Text style={[styles.progressLabel, { color: colors.textSecondary }]}>
              Completado
            </Text>
          </View>
          <View style={styles.progressStats}>
            <Text style={[styles.progressStat, { color: colors.text }]}>
              {safeProgress.completedCount} de {safeProgress.totalCount} trámites
            </Text>
            <Text style={[styles.progressSubtext, { color: colors.textSecondary }]}>
              Sigue marcando los trámites que completes
            </Text>
          </View>
        </View>
      </View>

      {/*Formalización */}
      <View style={styles.categoriaSection}>
        <Text style={[styles.categoriaTitle, { color: colors.text }]}>
          Proceso de Formalización
        </Text>
        <View style={styles.tramitesList}>
          {tramitesPorCategoria.formalizacion.map((tramite) => (
            <View 
              key={tramite.id} 
              style={[
                styles.tramiteItem, 
                { backgroundColor: colors.card },
                tramite.completed && styles.tramiteCompletado
              ]}
            >
              <View style={styles.tramiteInfo}>
                <Text style={[
                  styles.tramiteTitle, 
                  { color: colors.text },
                  tramite.completed && styles.tramiteTitleCompletado
                ]}>
                  {tramite.title}
                </Text>
                {tramite.completed && (
                  <Text style={[styles.tramiteStatus, { color: colors.success }]}>
                    Completado ✓
                  </Text>
                )}
              </View>
              <CustomButton
                title={tramite.completed ? "Desmarcar" : "Completar"}
                onPress={() => dispatch(toggleTramite(tramite.id))}
                variant={tramite.completed ? "primary" : "secondary"}
              />
            </View>
          ))}
        </View>
      </View>

      {/* Documentos */}
      <View style={styles.categoriaSection}>
        <Text style={[styles.categoriaTitle, { color: colors.text }]}>
          Documentos Requeridos
        </Text>
        <View style={styles.tramitesList}>
          {tramitesPorCategoria.documentos.map((tramite) => (
            <View 
              key={tramite.id} 
              style={[
                styles.tramiteItem, 
                { backgroundColor: colors.card },
                tramite.completed && styles.tramiteCompletado
              ]}
            >
              <View style={styles.tramiteInfo}>
                <Text style={[
                  styles.tramiteTitle, 
                  { color: colors.text },
                  tramite.completed && styles.tramiteTitleCompletado
                ]}>
                  {tramite.title}
                </Text>
                {tramite.completed && (
                  <Text style={[styles.tramiteStatus, { color: colors.success }]}>
                    Obtenido ✓
                  </Text>
                )}
              </View>
              <CustomButton
                title={tramite.completed ? "Desmarcar" : "Obtenido"}
                onPress={() => dispatch(toggleTramite(tramite.id))}
                variant={tramite.completed ? "primary" : "secondary"}
              />
            </View>
          ))}
        </View>
      </View>

      {/* Consejos */}
      <View style={[styles.consejosCard, { backgroundColor: colors.card }]}>
        <Text style={[styles.consejosTitle, { color: colors.text }]}>
          💡 Consejos para tu checklist
        </Text>
        <Text style={[styles.consejosText, { color: colors.textSecondary }]}>
          • Marca los trámites a medida que los completes{"\n"}
          • Revisa los documentos necesarios antes de cada trámite{"\n"}
          • Mantén una carpeta física y digital de todos los documentos{"\n"}
          • Programa citas con anticipación para evitar retrasos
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
    marginBottom: 20,
  },
  progressOverview: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 3,
  },
  progressCircle: {
    alignItems: "center",
    marginRight: 20,
  },
  progressPercentage: {
    fontSize: 32,
    fontWeight: "700",
  },
  progressLabel: {
    fontSize: 14,
    marginTop: 4,
  },
  progressStats: {
    flex: 1,
  },
  progressStat: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 4,
  },
  progressSubtext: {
    fontSize: 14,
  },
  categoriaSection: {
    padding: 16,
    paddingTop: 0,
  },
  categoriaTitle: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 16,
  },
  tramitesList: {
    gap: 12,
  },
  tramiteItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderRadius: 12,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  tramiteCompletado: {
    borderLeftWidth: 4,
    borderLeftColor: "#10B981",
  },
  tramiteInfo: {
    flex: 1,
    marginRight: 12,
  },
  tramiteTitle: {
    fontSize: 16,
    fontWeight: "500",
    marginBottom: 4,
  },
  tramiteTitleCompletado: {
    textDecorationLine: "line-through",
    opacity: 0.7,
  },
  tramiteStatus: {
    fontSize: 14,
    fontWeight: "500",
  },
  consejosCard: {
    margin: 16,
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  consejosTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 12,
  },
  consejosText: {
    fontSize: 14,
    lineHeight: 20,
  },
});