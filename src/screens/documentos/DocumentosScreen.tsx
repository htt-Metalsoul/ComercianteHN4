
import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useTheme } from "../../contexts/ThemeContext";
import { getThemeColors } from "../../utils/theme";

const documentos = [
  {
    categoria: "Documentos Personales Básicos",
    documentos: [
      {
        nombre: "Cédula de Identidad",
        descripcion: "Documento de identificación vigente",
        dondeObtener: "Registro Nacional de las Personas (RNP)",
        tiempo: "Inmediato si ya se tiene",
        obligatorio: true
      },
      {
        nombre: "RTN Personal",
        descripcion: "Registro Tributario Nacional personal",
        dondeObtener: "Servicio de Administración de Rentas (SAR)",
        tiempo: "1 día hábil",
        obligatorio: true
      }
    ]
  },
  {
    categoria: "Para Declaración Notarial",
    documentos: [
      {
        nombre: "Comprobante de Domicilio",
        descripcion: "Recibo de luz, agua o teléfono no mayor a 3 meses",
        dondeObtener: "Empresas de servicios públicos",
        tiempo: "Inmediato si ya se tiene",
        obligatorio: true
      },
      {
        nombre: "Formulario de Declaración",
        descripcion: "Formulario proporcionado por el notario",
        dondeObtener: "Notaría pública",
        tiempo: "En el momento",
        obligatorio: true
      }
    ]
  },
  {
    categoria: "Para Registro Mercantil",
    documentos: [
      {
        nombre: "Declaración Notarial Original",
        descripcion: "Documento notarial de la actividad comercial",
        dondeObtener: "Notaría pública",
        tiempo: "1-2 días hábiles",
        obligatorio: true
      },
      {
        nombre: "Formulario de Inscripción",
        descripcion: "Formulario de la Cámara de Comercio",
        dondeObtener: "Cámara de Comercio correspondiente",
        tiempo: "En el momento",
        obligatorio: true
      }
    ]
  },
  {
    categoria: "Para Permiso Municipal",
    documentos: [
      {
        nombre: "Plano de Ubicación",
        descripcion: "Croquis de ubicación del local comercial",
        dondeObtener: "Dibujado por el solicitante",
        tiempo: "Inmediato",
        obligatorio: true
      },
      {
        nombre: "Inscripción Mercantil",
        descripcion: "Certificado de registro en cámara de comercio",
        dondeObtener: "Cámara de Comercio",
        tiempo: "3-5 días hábiles",
        obligatorio: true
      }
    ]
  }
];

export default function DocumentosScreen() {
  const [categoriaExpandida, setCategoriaExpandida] = useState<string | null>(null);
  const { theme } = useTheme();
  const colors = getThemeColors(theme);

  const toggleCategoria = (categoria: string) => {
    setCategoriaExpandida(categoriaExpandida === categoria ? null : categoria);
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>
          Documentos Necesarios
        </Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Lista completa de documentos requeridos para cada trámite
        </Text>
      </View>

      <View style={styles.documentosContainer}>
        {documentos.map((categoria, index) => {
          const isExpanded = categoriaExpandida === categoria.categoria;
          
          return (
            <View 
              key={index} 
              style={[styles.categoriaCard, { backgroundColor: colors.card }]}
            >
              <View 
                style={styles.categoriaHeader}
                onTouchEnd={() => toggleCategoria(categoria.categoria)}
              >
                <Text style={[styles.categoriaTitle, { color: colors.text }]}>
                  {categoria.categoria}
                </Text>
                <Text style={[styles.expandIcon, { color: colors.primary }]}>
                  {isExpanded ? "▲" : "▼"}
                </Text>
              </View>

              {isExpanded && (
                <View style={styles.documentosList}>
                  {categoria.documentos.map((documento, docIndex) => (
                    <View 
                      key={docIndex} 
                      style={[
                        styles.documentoItem,
                        { borderLeftColor: documento.obligatorio ? colors.success : colors.warning }
                      ]}
                    >
                      <View style={styles.documentoHeader}>
                        <Text style={[styles.documentoNombre, { color: colors.text }]}>
                          {documento.nombre}
                        </Text>
                        {documento.obligatorio && (
                          <View style={[styles.obligatorioBadge, { backgroundColor: colors.success }]}>
                            <Text style={styles.obligatorioText}>Obligatorio</Text>
                          </View>
                        )}
                      </View>
                      
                      <Text style={[styles.documentoDescripcion, { color: colors.textSecondary }]}>
                        {documento.descripcion}
                      </Text>
                      
                      <View style={styles.documentoMeta}>
                        <View style={styles.metaItem}>
                          <Text style={[styles.metaLabel, { color: colors.text }]}>
                            Dónde obtener:
                          </Text>
                          <Text style={[styles.metaValue, { color: colors.textSecondary }]}>
                            {documento.dondeObtener}
                          </Text>
                        </View>
                        <View style={styles.metaItem}>
                          <Text style={[styles.metaLabel, { color: colors.text }]}>
                            Tiempo estimado:
                          </Text>
                          <Text style={[styles.metaValue, { color: colors.textSecondary }]}>
                            {documento.tiempo}
                          </Text>
                        </View>
                      </View>
                    </View>
                  ))}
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
  documentosContainer: {
    padding: 16,
    gap: 16,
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
  categoriaHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  categoriaTitle: {
    fontSize: 18,
    fontWeight: "600",
    flex: 1,
  },
  expandIcon: {
    fontSize: 16,
    fontWeight: "600",
  },
  documentosList: {
    marginTop: 16,
    gap: 16,
  },
  documentoItem: {
    borderLeftWidth: 4,
    paddingLeft: 16,
  },
  documentoHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 8,
  },
  documentoNombre: {
    fontSize: 16,
    fontWeight: "600",
    flex: 1,
  },
  obligatorioBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  obligatorioText: {
    color: "white",
    fontSize: 12,
    fontWeight: "600",
  },
  documentoDescripcion: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 12,
  },
  documentoMeta: {
    gap: 6,
  },
  metaItem: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  metaLabel: {
    fontSize: 14,
    fontWeight: "500",
  },
  metaValue: {
    fontSize: 14,
    flex: 1,
    textAlign: "right",
  },
});