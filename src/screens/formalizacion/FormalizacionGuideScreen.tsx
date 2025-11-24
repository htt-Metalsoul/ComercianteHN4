
import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { setTramiteCompleted } from "../../store/progressSlice";
import { useTheme } from "../../contexts/ThemeContext";
import { getThemeColors } from "../../utils/theme";
import CustomButton from "../../components/CustomButton";

const etapas = [
  {
    id: '1',
    title: "Declaración ante Notario",
    description: "Documento legal que acredita tu actividad comercial",
    requisitos: [
      "Cédula de identidad vigente",
      "Comprobante de domicilio",
      "Nombre comercial propuesto",
      "Actividad económica a desarrollar"
    ],
    costo: "L. 1,500 - L. 3,000",
    duracion: "1-2 días hábiles"
  },
  {
    id: '2',
    title: "Registro Mercantil",
    description: "Inscripción en la Cámara de Comercio correspondiente",
    requisitos: [
      "Declaración notarial original",
      "Formulario de inscripción",
      "Pago de derechos de registro",
      "Constancia de no tener deudas anteriores"
    ],
    costo: "L. 2,000 - L. 5,000",
    duracion: "3-5 días hábiles"
  },
  {
    id: '3', 
    title: "Registro Tributario (RTN)",
    description: "Obtención del Registro Tributario Nacional en el SAR",
    requisitos: [
      "Cédula de identidad",
      "Inscripción mercantil",
      "Comprobante de domicilio",
      "Formulario SAR-901"
    ],
    costo: "Gratuito",
    duracion: "1 día hábil"
  },
  {
    id: '4',
    title: "Permiso Municipal",
    description: "Autorización de la municipalidad para operar",
    requisitos: [
      "RTN",
      "Inscripción mercantil", 
      "Plano de ubicación del local",
      "Inspección municipal (en algunos casos)"
    ],
    costo: "L. 500 - L. 2,000",
    duracion: "5-10 días hábiles"
  }
];

export default function FormalizacionGuideScreen() {
  const [etapaExpandida, setEtapaExpandida] = useState<string | null>(null);
  const progress = useAppSelector((state) => state.progress);
  const dispatch = useAppDispatch();
  const { theme } = useTheme();
  const colors = getThemeColors(theme);

  const toggleEtapa = (id: string) => {
    setEtapaExpandida(etapaExpandida === id ? null : id);
  };

  const handleToggleTramite = (id: string, completed: boolean) => {
    dispatch(setTramiteCompleted({ id, completed: !completed }));
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>
          Logra tu emprendimiento Paso a Paso
        </Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Sigue estas etapas en orden para formalizar tu emprendimiento
        </Text>
      </View>

      <View style={styles.etapasContainer}>
        {etapas.map((etapa, index) => {
          const isCompleted = progress?.tramites?.find(t => t.id === etapa.id)?.completed || false;
          const isExpanded = etapaExpandida === etapa.id;
          
          return (
            <View 
              key={etapa.id} 
              style={[
                styles.etapaCard, 
                { backgroundColor: colors.card },
                isCompleted && styles.etapaCompletada
              ]}
            >
              <View style={styles.etapaHeader}>
                <View style={styles.etapaInfo}>
                  <View style={styles.etapaNumber}>
                    <Text style={styles.etapaNumberText}>{index + 1}</Text>
                  </View>
                  <View style={styles.etapaText}>
                    <Text style={[styles.etapaTitle, { color: colors.text }]}>
                      {etapa.title}
                    </Text>
                    <Text style={[styles.etapaDescription, { color: colors.textSecondary }]}>
                      {etapa.description}
                    </Text>
                  </View>
                </View>
                
                <View style={styles.etapaActions}>
                  <CustomButton
                    title={isCompleted ? "Completado ✓" : "Marcar"}
                    onPress={() => handleToggleTramite(etapa.id, isCompleted)}
                    variant={isCompleted ? "primary" : "secondary"}
                  />
                  <CustomButton
                    title={isExpanded ? "▲" : "▼"}
                    onPress={() => toggleEtapa(etapa.id)}
                    variant="secondary"
                  />
                </View>
              </View>

              {isExpanded && (
                <View style={styles.etapaDetalles}>
                  <Text style={[styles.detalleTitle, { color: colors.text }]}>
                    Requisitos:
                  </Text>
                  {etapa.requisitos.map((requisito, reqIndex) => (
                    <Text 
                      key={reqIndex} 
                      style={[styles.requisito, { color: colors.textSecondary }]}
                    >
                      • {requisito}
                    </Text>
                  ))}
                  
                  <View style={styles.metaInfo}>
                    <View style={styles.metaItem}>
                      <Text style={[styles.metaLabel, { color: colors.text }]}>
                        Costo aproximado:
                      </Text>
                      <Text style={[styles.metaValue, { color: colors.primary }]}>
                        {etapa.costo}
                      </Text>
                    </View>
                    <View style={styles.metaItem}>
                      <Text style={[styles.metaLabel, { color: colors.text }]}>
                        Duración estimada:
                      </Text>
                      <Text style={[styles.metaValue, { color: colors.primary }]}>
                        {etapa.duracion}
                      </Text>
                    </View>
                  </View>
                </View>
              )}
            </View>
          );
        })}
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
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 22,
  },
  etapasContainer: {
    padding: 16,
    gap: 16,
  },
  etapaCard: {
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  etapaCompletada: {
    borderLeftWidth: 4,
    borderLeftColor: "#10B981",
  },
  etapaHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  etapaInfo: {
    flexDirection: "row",
    flex: 1,
    marginRight: 12,
  },
  etapaNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#0EA5E9",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  etapaNumberText: {
    color: "white",
    fontWeight: "600",
    fontSize: 14,
  },
  etapaText: {
    flex: 1,
  },
  etapaTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 4,
  },
  etapaDescription: {
    fontSize: 14,
    lineHeight: 20,
  },
  etapaActions: {
    gap: 8,
  },
  etapaDetalles: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: "#E2E8F0",
  },
  detalleTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 12,
  },
  requisito: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 6,
  },
  metaInfo: {
    marginTop: 16,
    gap: 8,
  },
  metaItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  metaLabel: {
    fontSize: 14,
    fontWeight: "500",
  },
  metaValue: {
    fontSize: 14,
    fontWeight: "600",
  },
});