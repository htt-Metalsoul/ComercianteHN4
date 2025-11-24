
import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useAppSelector } from "../../store/hooks";
import { useTheme } from "../../contexts/ThemeContext";
import { getThemeColors } from "../../utils/theme";
import CustomButton from "../../components/CustomButton";

const servicios = [
  { id: 'notario', nombre: 'Declaración Notarial', costoBase: 2000, variable: true },
  { id: 'registro', nombre: 'Registro Mercantil', costoBase: 3500, variable: false },
  { id: 'rtn', nombre: 'RTN', costoBase: 0, variable: false },
  { id: 'municipal', nombre: 'Permiso Municipal', costoBase: 1000, variable: true },
  { id: 'oncoe', nombre: 'ONCAE (Opcional)', costoBase: 500, variable: false },
];

const ciudades = [
  { nombre: "Tegucigalpa", factor: 1.0 },
  { nombre: "San Pedro Sula", factor: 1.1 },
  { nombre: "La Ceiba", factor: 0.9 },
  { nombre: "Comayagua", factor: 0.8 },
  { nombre: "Choluteca", factor: 0.85 },
  { nombre: "Santa Rosa de Copán", factor: 0.8 },
];

export default function SimuladorCostosScreen() {
  const [serviciosSeleccionados, setServiciosSeleccionados] = useState<string[]>([]);
  const [ciudadSeleccionada, setCiudadSeleccionada] = useState("");
  const user = useAppSelector((state) => state.user);
  const { theme } = useTheme();
  const colors = getThemeColors(theme);

  const toggleServicio = (id: string) => {
    setServiciosSeleccionados(prev =>
      prev.includes(id) 
        ? prev.filter(servicioId => servicioId !== id)
        : [...prev, id]
    );
  };

  const calcularTotal = () => {
    let total = 0;
    const factorCiudad = ciudades.find(c => c.nombre === ciudadSeleccionada)?.factor || 1.0;
    
    serviciosSeleccionados.forEach(servicioId => {
      const servicio = servicios.find(s => s.id === servicioId);
      if (servicio) {
        total += servicio.costoBase * (servicio.variable ? factorCiudad : 1);
      }
    });
    
    return Math.round(total);
  };

  const total = calcularTotal();

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>
          Simulador de Costos
        </Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Calcula los costos aproximados de formalización según tu ubicación
        </Text>
      </View>

      {/* Selección de Ciudad */}
      <View style={[styles.section, { backgroundColor: colors.card }]}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Selecciona tu ciudad
        </Text>
        <View style={styles.ciudadesGrid}>
          {ciudades.map((ciudad) => (
            <CustomButton
              key={ciudad.nombre}
              title={ciudad.nombre}
              onPress={() => setCiudadSeleccionada(ciudad.nombre)}
              variant={ciudadSeleccionada === ciudad.nombre ? "primary" : "secondary"}
            />
          ))}
        </View>
      </View>

      {/* Selección de Servicios */}
      <View style={[styles.section, { backgroundColor: colors.card }]}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Servicios a incluir
        </Text>
        <View style={styles.serviciosList}>
          {servicios.map((servicio) => (
            <View key={servicio.id} style={styles.servicioItem}>
              <View style={styles.servicioInfo}>
                <Text style={[styles.servicioNombre, { color: colors.text }]}>
                  {servicio.nombre}
                </Text>
                <Text style={[styles.servicioCosto, { color: colors.textSecondary }]}>
                  {servicio.costoBase === 0 ? 'Gratuito' : `L. ${servicio.costoBase}`}
                </Text>
              </View>
              <CustomButton
                title={serviciosSeleccionados.includes(servicio.id) ? "Seleccionado " : "Seleccionar"}
                onPress={() => toggleServicio(servicio.id)}
                variant={serviciosSeleccionados.includes(servicio.id) ? "primary" : "secondary"}
              />
            </View>
          ))}
        </View>
      </View>

      {/* Resultado */}
      {serviciosSeleccionados.length > 0 && ciudadSeleccionada && (
        <View style={[styles.resultadoCard, { backgroundColor: colors.primary }]}>
          <Text style={styles.resultadoTitle}>Costo Total Estimado</Text>
          <Text style={styles.resultadoMonto}>L. {total}</Text>
          <Text style={styles.resultadoDetalle}>
            Para {serviciosSeleccionados.length} servicio(s) en {ciudadSeleccionada}
          </Text>
          <Text style={styles.resultadoNota}>
            * Los costos son aproximados y pueden variar según el proveedor
          </Text>
        </View>
      )}

      {/* Información Adicional */}
      <View style={[styles.infoCard, { backgroundColor: colors.card }]}>
        <Text style={[styles.infoTitle, { color: colors.text }]}>
          Consideraciones importantes
        </Text>
        <Text style={[styles.infoText, { color: colors.textSecondary }]}>
          • Los costos de notaría y permisos municipales pueden variar significativamente{"\n"}
          • El registro de RTN es gratuito{"\n"}
          • Algunos municipios ofrecen descuentos para emprendedores{"\n"}
          • Considera costos adicionales como transporte y fotocopias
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
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 22,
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
  ciudadesGrid: {
    gap: 8,
  },
  serviciosList: {
    gap: 12,
  },
  servicioItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
  },
  servicioInfo: {
    flex: 1,
  },
  servicioNombre: {
    fontSize: 16,
    fontWeight: "500",
    marginBottom: 4,
  },
  servicioCosto: {
    fontSize: 14,
  },
  resultadoCard: {
    margin: 16,
    borderRadius: 16,
    padding: 24,
    alignItems: "center",
  },
  resultadoTitle: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 8,
  },
  resultadoMonto: {
    color: "white",
    fontSize: 32,
    fontWeight: "700",
    marginBottom: 8,
  },
  resultadoDetalle: {
    color: "white",
    fontSize: 14,
    marginBottom: 8,
    textAlign: "center",
  },
  resultadoNota: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 12,
    textAlign: "center",
    fontStyle: "italic",
  },
  infoCard: {
    margin: 16,
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 12,
  },
  infoText: {
    fontSize: 14,
    lineHeight: 20,
  },
});