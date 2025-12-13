
import { 
  KeyboardTypeOptions,
  StyleSheet,
  Text, 
  TextInput, 
  TouchableOpacity, 
  View 
} from "react-native";
import {MaterialIcons, Ionicons} from "@expo/vector-icons";
import { useState } from "react";
import { useTheme } from "../contexts/ThemeContext";
import { getThemeColors } from "../utils/theme";

type Props = {
  required? : boolean;
  type?: 'text' | 'email' | 'password' | 'number';
  value: string;
  placeholder : string;
  onChange: (text: string) => void;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  keyboardType?: KeyboardTypeOptions;
  secureTextEntry?: boolean;
  accessibilityLabel?: string;
  accessibilityHint?: string;
}
export default function CustomInput ({type = "text", required, value, placeholder, onChange}: Props){
    const [isSecureText, setIsSecureText] = useState(type === "password");
    const isPasswordField = type === 'password';
    const { theme } = useTheme();
    const colors = getThemeColors(theme);
   
    const icon = type === 'email' ? 'email' : 
                    type === 'password' ? 'lock' : ''

    const keyboardType: KeyboardTypeOptions = 
        type==='email'? 'email-address' : 
        type === 'number' ? 'numeric' :
        'default';

    const getError = () => {
        if (required && !value) return 'Este campo es obligatorio';
        if (type === 'email' && value && !value.includes('@')) return 'Correo inválido';
        if (type === 'password' && value && value.length < 6) return 'La contraseña debe ser más fuerte';
        return '';
    }
    
    const error = getError();    
    return(
        <View style={styles.wrapper}>
            <View style={[
                styles.inputContainer, 
                { 
                    borderColor: error ? colors.error : colors.border,
                    backgroundColor: colors.backgroundAlt 
                }
            ]}>
                {icon && <MaterialIcons name={icon as any} size={20} color={colors.textSecondary} />}
                <TextInput 
                 placeholder={placeholder}
                 value={value} 
                 onChangeText={onChange}
                 secureTextEntry={isSecureText}
                 keyboardType={keyboardType}
                 style={[styles.input, { color: colors.text }]}
                 placeholderTextColor={colors.textSecondary}
                 />
                
              { isPasswordField && (
                <TouchableOpacity 
                    onPress={() => setIsSecureText(!isSecureText)}
                > 
                    <Ionicons 
                        name={isSecureText ? 'eye' : 'eye-off'} 
                        size={22} 
                        color={colors.textSecondary}
                    />
                </TouchableOpacity>
              )}
            </View>
            { error ? (
                <Text style={[styles.inputError, { color: colors.error }]}> 
                    {error} 
                </Text>
            ) : null}
        </View>
    );
}

const styles = StyleSheet.create({
   wrapper:{
        marginBottom: 16,
   },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderRadius: 12, 
        paddingHorizontal: 16,
        height: 56,
    },
    input:{
        flex: 1,
        paddingHorizontal: 12,
        fontSize: 16,
    },
    inputError: {
        marginTop: 8,
        fontSize: 14,
        fontWeight: '500',
    }
})