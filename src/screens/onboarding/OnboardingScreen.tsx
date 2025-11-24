
import React, { useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useAppDispatch } from "../../store/hooks";
import { setUserProfile } from "../../store/userSlice";
import CustomButton from "../../components/CustomButton";
import { useTheme } from "../../contexts/ThemeContext";
import { getThemeColors } from "../../utils/theme";
import { MaterialIcons } from "@expo/vector-icons"; 

const onboardingSteps = [
  {
    title: "Bienvenido a ComercianteHN",
    description: "Tu guía completa para impulsar tu emprendimiento en Honduras",
    icon: "rocket-launch" as const, 
  },
  {
    title: "Formalización Paso a Paso", 
    description: "Te guiamos en cada etapa del proceso de creacion y formalización de tu negocio",
    icon: "list-alt" as const, 
  },
  {
    title: "Recursos y Apoyo",
    description: "Accede a plantillas, capacitaciones y asesoría especializada", 
    icon: "help-outline" as const, 
  },
];

export default function OnboardingScreen() {
  const [currentStep, setCurrentStep] = useState(0);
  const navigation = useNavigation<any>();
  const dispatch = useAppDispatch();
  const { theme } = useTheme();
  const colors = getThemeColors(theme);

  const handleNext = () => {
    if (currentStep < onboardingSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      dispatch(setUserProfile({ hasStartedTramites: false }));
      navigation.navigate("PreferenceSelection");
    }
  };

  const handleSkip = () => {
    dispatch(setUserProfile({ hasStartedTramites: false }));
    navigation.navigate("PreferenceSelection");
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        <MaterialIcons 
          name={onboardingSteps[currentStep].icon} 
          size={120} 
          color={colors.primary} 
          style={styles.icon}
        />
        
        <View style={styles.textContainer}>
          <Text style={[styles.title, { color: colors.text }]}>
            {onboardingSteps[currentStep].title}
          </Text>
          <Text style={[styles.description, { color: colors.textSecondary }]}>
            {onboardingSteps[currentStep].description}
          </Text>
        </View>

        <View style={styles.indicatorContainer}>
          {onboardingSteps.map((_, index) => (
            <View
              key={index}
              style={[
                styles.indicator,
                {
                  backgroundColor: index === currentStep ? colors.primary : colors.border,
                },
              ]}
            />
          ))}
        </View>

        <View style={styles.buttonContainer}>
          {currentStep < onboardingSteps.length - 1 && (
            <CustomButton
              title="Saltar"
              onPress={handleSkip}
              variant="secondary"
            />
          )}
          
          <CustomButton
            title={currentStep === onboardingSteps.length - 1 ? "Comenzar" : "Siguiente"}
            onPress={handleNext}
            variant="primary"
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 40,
    justifyContent: "space-between",
  },
  icon: {
    alignSelf: "center",
    marginBottom: 40,
  },
  textContainer: {
    alignItems: "center",
    marginBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 16,
    lineHeight: 34,
  },
  description: {
    fontSize: 16,
    textAlign: "center",
    lineHeight: 24,
  },
  indicatorContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 30,
  },
  indicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
  buttonContainer: {
    gap: 12,
  },
});