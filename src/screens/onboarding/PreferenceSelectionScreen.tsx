
import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, TextInput } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useAppDispatch } from "../../store/hooks";
import { setUserProfile } from "../../store/userSlice";
import CustomButton from "../../components/CustomButton";
import CustomInput from "../../components/CustomInput";
import { useTheme } from "../../contexts/ThemeContext";
import { getThemeColors } from "../../utils/theme";

const cities = [
  "Tegucigalpa",
  "San Pedro Sula", 
  "La Ceiba",
  "Comayagua",
  "Choluteca",
  "Santa Rosa de Copán",
  "Otra ciudad"
];

const emprendimientoTypes = [
  "Comercio",
  "Servicios",
  "Manufactura",
  "Tecnología",
  "Agricultura",
  "Otro"
];

export default function PreferenceSelectionScreen() {
  const [name, setName] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [hasStartedTramites, setHasStartedTramites] = useState(false);
  const [customCity, setCustomCity] = useState("");
  
  const navigation = useNavigation<any>();
  const dispatch = useAppDispatch();
  const { theme } = useTheme();
  const colors = getThemeColors(theme);

  const handleContinue = () => {
    const userData = {
      name: name.trim(),
      city: selectedCity === "Otra ciudad" ? customCity : selectedCity,
      emprendimientoType: selectedType,
      hasStartedTramites,
    };
    
    dispatch(setUserProfile(userData));
    navigation.navigate("Tabs");
  };

  const isFormValid = name.trim() && selectedCity && selectedType;

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.text }]}>
          Configura tu experiencia
        </Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Personaliza la app según tu ubicación y tipo de emprendimiento
        </Text>

        <CustomInput
          value={name}
          placeholder="Tu nombre completo"
          onChange={setName}
        />

        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Ciudad/Municipio
        </Text>
        <View style={styles.optionsContainer}>
          {cities.map((city) => (
            <CustomButton
              key={city}
              title={city}
              onPress={() => setSelectedCity(city)}
              variant={selectedCity === city ? "primary" : "secondary"}
            />
          ))}
        </View>

        {selectedCity === "Otra ciudad" && (
          <CustomInput
            value={customCity}
            placeholder="Especifica tu ciudad"
            onChange={setCustomCity}
          />
        )}

        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Tipo de emprendimiento
        </Text>
        <View style={styles.optionsContainer}>
          {emprendimientoTypes.map((type) => (
            <CustomButton
              key={type}
              title={type}
              onPress={() => setSelectedType(type)}
              variant={selectedType === type ? "primary" : "secondary"}
            />
          ))}
        </View>

        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          ¿Ya iniciaste algún trámite de formalización?
        </Text>
        <View style={styles.toggleContainer}>
          <CustomButton
            title="Sí, ya inicié"
            onPress={() => setHasStartedTramites(true)}
            variant={hasStartedTramites ? "primary" : "secondary"}
          />
          <CustomButton
            title="No, voy a empezar"
            onPress={() => setHasStartedTramites(false)}
            variant={!hasStartedTramites ? "primary" : "secondary"}
          />
        </View>

        <CustomButton
          title="Continuar al Inicio"
          onPress={handleContinue}
          variant="primary"
          disabled={!isFormValid}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 24,
    gap: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 30,
    lineHeight: 22,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 12,
  },
  optionsContainer: {
    gap: 8,
  },
  toggleContainer: {
    flexDirection: "column",
    gap: 12,
  },
});