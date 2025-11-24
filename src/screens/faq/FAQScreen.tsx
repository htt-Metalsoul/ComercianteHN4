// src/screens/faq/FAQScreen.tsx
import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useTheme } from "../../contexts/ThemeContext";
import { getThemeColors } from "../../utils/theme";
import CustomButton from "../../components/CustomButton";

const faqs = [
  {
    pregunta: "¿Qué es un comerciante individual?",
    respuesta: "Un comerciante individual es una persona natural que realiza actividades comerciales de forma habitual y profesional. Es la forma más simple de emprender, donde el negocio y la persona son la misma entidad legal."
  },
  {
    pregunta: "¿Qué pasa si no me registro como comerciante?",
    respuesta: "Operar sin registro puede acarrear multas municipales, imposibilidad de facturar legalmente, restricciones para acceder a créditos, y limitaciones para participar en licitaciones públicas. La formalización te da protección legal y acceso a beneficios."
  },
  {
    pregunta: "¿Necesito contratar empleados para registrarme?",
    respuesta: "No, puedes registrarte como comerciante individual sin empleados. El registro es para tu actividad comercial, independientemente de si tienes personal a cargo o trabajas solo."
  },
  {
    pregunta: "¿Cuándo debo declarar impuestos?",
    respuesta: "Como comerciante individual, debes declarar y pagar impuestos mensualmente ante el SAR. Las declaraciones se presentan normalmente antes del día 15 de cada mes por el período anterior."
  },
  {
    pregunta: "¿Qué es el RTN y por qué lo necesito?",
    respuesta: "El RTN (Registro Tributario Nacional) es tu identificación fiscal. Es obligatorio para facturar, declarar impuestos, importar/exportar, y realizar cualquier transacción comercial formal en Honduras."
  },
  {
    pregunta: "¿Cuánto tiempo toma todo el proceso de formalización?",
    respuesta: "El proceso completo puede tomar entre 2 a 4 semanas, dependiendo de la ciudad y la agilidad en la obtención de documentos. Los tiempos aproximados son: Notaría (1-2 días), Cámara de Comercio (3-5 días), RTN (1 día), Permiso Municipal (5-10 días)."
  },
  {
    pregunta: "¿Puedo operar en todo el país con un solo registro?",
    respuesta: "El registro mercantil es nacional, pero el permiso municipal es local. Si operas en múltiples municipios, necesitarás permisos en cada uno. El RTN y registro mercantil son válidos en todo el territorio nacional."
  },
  {
    pregunta: "¿Qué ventajas tiene formalizarme?",
    respuesta: "Acceso a créditos bancarios, posibilidad de facturar, protección legal, acceso a programas gubernamentales, credibilidad con clientes y proveedores, y oportunidad de crecer tu negocio de manera formal."
  }
];

export default function FAQScreen() {
  const [preguntaExpandida, setPreguntaExpandida] = useState<number | null>(null);
  const { theme } = useTheme();
  const colors = getThemeColors(theme);

  const togglePregunta = (index: number) => {
    setPreguntaExpandida(preguntaExpandida === index ? null : index);
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>
          Preguntas Frecuentes
        </Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Encuentra respuestas a las dudas más comunes sobre formalización
        </Text>
      </View>

      <View style={styles.faqContainer}>
        {faqs.map((faq, index) => {
          const isExpanded = preguntaExpandida === index;
          
          return (
            <View 
              key={index} 
              style={[styles.faqCard, { backgroundColor: colors.card }]}
            >
              <View 
                style={styles.faqHeader}
                onTouchEnd={() => togglePregunta(index)}
              >
                <Text style={[styles.pregunta, { color: colors.text }]}>
                  {faq.pregunta}
                </Text>
                <Text style={[styles.expandIcon, { color: colors.primary }]}>
                  {isExpanded ? "▲" : "▼"}
                </Text>
              </View>

              {isExpanded && (
                <View style={styles.respuestaContainer}>
                  <Text style={[styles.respuesta, { color: colors.textSecondary }]}>
                    {faq.respuesta}
                  </Text>
                </View>
              )}
            </View>
          );
        })}
      </View>

      {/* Sección de Contacto */}
      <View style={[styles.contactSection, { backgroundColor: colors.card }]}>
        <Text style={[styles.contactTitle, { color: colors.text }]}>
          ¿No encontraste tu respuesta?
        </Text>
        <Text style={[styles.contactText, { color: colors.textSecondary }]}>
          Si tienes una pregunta específica que no aparece aquí, contáctanos directamente:
        </Text>
        
        <View style={styles.contactButtons}>
          <CustomButton
            title="Llamar a SENPRENDE"
            onPress={() => {}}
            variant="primary"
          />
          <CustomButton
            title="Consultar con Cámara"
            onPress={() => {}}
            variant="secondary"
          />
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
  faqContainer: {
    padding: 16,
    gap: 12,
  },
  faqCard: {
    borderRadius: 12,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  faqHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  pregunta: {
    fontSize: 16,
    fontWeight: "600",
    flex: 1,
    marginRight: 12,
    lineHeight: 22,
  },
  expandIcon: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: 2,
  },
  respuestaContainer: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#E2E8F0",
  },
  respuesta: {
    fontSize: 14,
    lineHeight: 20,
  },
  contactSection: {
    margin: 16,
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  contactTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 8,
  },
  contactText: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 16,
  },
  contactButtons: {
    gap: 8,
  },
});