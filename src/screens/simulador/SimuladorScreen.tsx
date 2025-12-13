// src/screens/simulador/SimuladorScreen.tsx - ARCHIVO NUEVO
import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, TextInput } from "react-native";
import { useTheme } from "../../contexts/ThemeContext";
import { useLanguage } from "../../contexts/LanguageContext";
import { getThemeColors } from "../../utils/theme";
import CustomButton from "../../components/CustomButton";

export default function SimuladorScreen() {
  const [notario, setNotario] = useState("1500");
  const [camara, setCamara] = useState("2000");
  const [municipal, setMunicipal] = useState("500");
  const [otros, setOtros] = useState("0");
  const { theme } = useTheme();
  const colors = getThemeColors(theme);

  const total = parseInt(notario || "0") + 
                parseInt(camara || "0") + 
                parseInt(municipal || "0") + 
                parseInt(otros || "0");

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>
          Simulador de Costos
        </Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Calcula los costos aproximados de formalización
        </Text>
      </View>

      <View style={styles.form}>
        <View style={styles.inputGroup}>
          <Text style={[styles.label, { color: colors.text }]}>
            Declaración ante notario (L.)
          </Text>
          <TextInput
            style={[styles.input, { 
              borderColor: colors.border, 
              color: colors.text,
              backgroundColor: colors.backgroundAlt 
            }]}
            value={notario}
            onChangeText={setNotario}
            keyboardType="numeric"
            placeholder="0"
            placeholderTextColor={colors.textSecondary}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={[styles.label, { color: colors.text }]}>
            Registro mercantil (L.)
          </Text>
          <TextInput
            style={[styles.input, { 
              borderColor: colors.border, 
              color: colors.text,
              backgroundColor: colors.backgroundAlt 
            }]}
            value={camara}
            onChangeText={setCamara}
            keyboardType="numeric"
            placeholder="0"
            placeholderTextColor={colors.textSecondary}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={[styles.label, { color: colors.text }]}>
            Permiso municipal (L.)
          </Text>
          <TextInput
            style={[styles.input, { 
              borderColor: colors.border, 
              color: colors.text,
              backgroundColor: colors.backgroundAlt 
            }]}
            value={municipal}
            onChangeText={setMunicipal}
            keyboardType="numeric"
            placeholder="0"
            placeholderTextColor={colors.textSecondary}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={[styles.label, { color: colors.text }]}>
            Otros gastos (L.)
          </Text>
          <TextInput
            style={[styles.input, { 
              borderColor: colors.border, 
              color: colors.text,
              backgroundColor: colors.backgroundAlt 
            }]}
            value={otros}
            onChangeText={setOtros}
            keyboardType="numeric"
            placeholder="0"
            placeholderTextColor={colors.textSecondary}
          />
        </View>

        <View style={[styles.totalCard, { backgroundColor: colors.card }]}>
          <Text style={[styles.totalLabel, { color: colors.text }]}>
            Costo total estimado:
          </Text>
          <Text style={[styles.totalAmount, { color: colors.primary }]}>
            L. {total.toLocaleString()}
          </Text>
        </View>

        <CustomButton
          title="Guardar simulación"
          onPress={() => alert(`Simulación guardada: L. ${total.toLocaleString()}`)}
          variant="primary"
        />

        <View style={[styles.infoCard, { backgroundColor: colors.card }]}>
          <Text style={[styles.infoTitle, { color: colors.text }]}>
            💡 Información importante
          </Text>
          <Text style={[styles.infoText, { color: colors.textSecondary }]}>
            • Los costos son aproximados y pueden variar según la ciudad{"\n"}
            • Incluye solo los trámites básicos de formalización{"\n"}
            • No incluye costos de asesoría legal o contable{"\n"}
            • Consulta con las instituciones para precios exactos
          </Text>
        </View>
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
  form: {
    padding: 24,
    gap: 20,
  },
  inputGroup: {
    gap: 8,
  },
  label: {
    fontSize: 16,
    fontWeight: "500",
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
  },
  totalCard: {
    borderRadius: 16,
    padding: 20,
    alignItems: "center",
    marginVertical: 10,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 8,
  },
  totalAmount: {
    fontSize: 32,
    fontWeight: "700",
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