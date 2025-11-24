
import React from "react";
import { View, Text, StyleSheet, ScrollView, Linking } from "react-native";
import { useTheme } from "../../contexts/ThemeContext";
import { getThemeColors } from "../../utils/theme";
import CustomButton from "../../components/CustomButton";

const recursos = [
  {
    categoria: "Capacitación",
    items: [
      {
        titulo: "SENPRENDE - Cursos Online",
        descripcion: "Programas de capacitación para emprendedores",
        enlace: "https://senprende.hn",
        tipo: "web"
      },
      {
        titulo: "Plan de Negocios Básico",
        descripcion: "Plantilla descargable para estructurar tu negocio",
        enlace: "plantilla_plan_negocios.pdf",
        tipo: "descarga"
      }
    ]
  },
  {
    categoria: "Financiamiento",
    items: [
      {
        titulo: "BANHPROVI - Créditos",
        descripcion: "Líneas de crédito para emprendedores",
        enlace: "https://banhprovi.hn",
        tipo: "web"
      },
      {
        titulo: "FIDE - Fondos de Inversión",
        descripcion: "Fondos de capital semilla para startups",
        enlace: "https://fide.hn",
        tipo: "web"
      }
    ]
  },
  {
    categoria: "Asesoría Legal",
    items: [
      {
        titulo: "Colegio de Abogados de Honduras",
        descripcion: "Directorio de abogados especializados",
        enlace: "https://cah.hn",
        tipo: "web"
      },
      {
        titulo: "Contrato de Servicios Básico",
        descripcion: "Plantilla de contrato para servicios",
        enlace: "plantilla_contrato_servicios.pdf",
        tipo: "descarga"
      }
    ]
  },
  {
    categoria: "Cámaras de Comercio",
    items: [
      {
        titulo: "CCIC - Tegucigalpa",
        descripcion: "Cámara de Comercio e Industrias de Cortés",
        enlace: "https://ccich.org",
        tipo: "web"
      },
      {
        titulo: "CCIS - San Pedro Sula",
        descripcion: "Cámara de Comercio e Industrias de San Pedro Sula",
        enlace: "https://ccis.hn",
        tipo: "web"
      }
    ]
  }
];

export default function RecursosScreen() {
  const { theme } = useTheme();
  const colors = getThemeColors(theme);

  const handleRecursoPress = (recurso: any) => {
    if (recurso.tipo === 'web') {
      Linking.openURL(recurso.enlace);
    } else {
      alert(`Descargando: ${recurso.titulo}`);
    }
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>
          Recursos y Apoyo
        </Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Accede a capacitaciones, financiamiento y asesoría especializada
        </Text>
      </View>

      <View style={styles.recursosContainer}>
        {recursos.map((categoria, index) => (
          <View 
            key={index} 
            style={[styles.categoriaCard, { backgroundColor: colors.card }]}
          >
            <Text style={[styles.categoriaTitle, { color: colors.text }]}>
              {categoria.categoria}
            </Text>
            
            <View style={styles.recursosList}>
              {categoria.items.map((recurso, recursoIndex) => (
                <View 
                  key={recursoIndex} 
                  style={[
                    styles.recursoItem,
                    { borderLeftColor: recurso.tipo === 'web' ? colors.primary : colors.accent }
                  ]}
                >
                  <View style={styles.recursoInfo}>
                    <Text style={[styles.recursoTitulo, { color: colors.text }]}>
                      {recurso.titulo}
                    </Text>
                    <Text style={[styles.recursoDescripcion, { color: colors.textSecondary }]}>
                      {recurso.descripcion}
                    </Text>
                  </View>
                  
                  <CustomButton
                    title={recurso.tipo === 'web' ? 'Visitar' : 'Descargar'}
                    onPress={() => handleRecursoPress(recurso)}
                    variant="primary"
                  />
                </View>
              ))}
            </View>
          </View>
        ))}
      </View>

      {/* Información de Contacto */}
      <View style={[styles.contactoCard, { backgroundColor: colors.card }]}>
        <Text style={[styles.contactoTitle, { color: colors.text }]}>
           ¿Necesitas ayuda personalizada?
        </Text>
        <Text style={[styles.contactoText, { color: colors.textSecondary }]}>
          Para asesoría específica sobre tu caso, contacta a:{'\n\n'}
          • SENPRENDE: 2230-8000{'\n'}
          • Cámara de Comercio de tu ciudad{'\n'}
          • SAR: 2236-0800{'\n\n'}
          Horario de atención: Lunes a Viernes 8:00 AM - 4:00 PM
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
  recursosContainer: {
    padding: 16,
    gap: 20,
  },
  categoriaCard: {
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  categoriaTitle: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 16,
  },
  recursosList: {
    gap: 16,
  },
  recursoItem: {
    borderLeftWidth: 4,
    paddingLeft: 16,
  },
  recursoInfo: {
    marginBottom: 12,
  },
  recursoTitulo: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 6,
  },
  recursoDescripcion: {
    fontSize: 14,
    lineHeight: 20,
  },
  contactoCard: {
    margin: 16,
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  contactoTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 12,
  },
  contactoText: {
    fontSize: 14,
    lineHeight: 20,
  },
});