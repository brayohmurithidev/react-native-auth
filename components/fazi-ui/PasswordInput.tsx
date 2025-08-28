import React, { useState } from "react";
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
} from "react-native";
import { Eye, EyeOff } from "lucide-react-native";
import { useThemeColor } from "@/hooks/useThemeColor";
import { TextInputProps } from "@/types/input";

export const PasswordInput: React.FC<TextInputProps> = ({
  value,
  onChangeText,
  placeholder = "Password",
  error,
  disabled = false,
  label,
  style,
  ...props
}) => {
  const [isVisible, setIsVisible] = useState(false);

  // Theme colors
  const backgroundColor = useThemeColor({}, "inputBackground");
  const textColor = useThemeColor({}, "text");
  const placeholderColor = useThemeColor({}, "textSecondary");
  const borderColor = useThemeColor({}, "border");
  const errorColor = useThemeColor({}, "error");
  const iconColor = useThemeColor({}, "textSecondary");
  const labelColor = useThemeColor({}, "text");

  const toggleVisibility = () => {
    setIsVisible(!isVisible);
  };

  return (
    <View style={[styles.container, style]}>
      {label && (
        <Text style={[styles.label, { color: labelColor }]}>{label}</Text>
      )}

      <View
        style={[
          styles.inputContainer,
          {
            backgroundColor,
            borderColor: error ? errorColor : borderColor,
            opacity: disabled ? 0.6 : 1,
          },
        ]}
      >
        <TextInput
          style={[
            styles.input,
            {
              color: textColor,
            },
          ]}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={placeholderColor}
          secureTextEntry={!isVisible}
          editable={!disabled}
          autoCapitalize="none"
          autoCorrect={false}
          {...props}
        />

        <TouchableOpacity
          onPress={toggleVisibility}
          disabled={disabled}
          style={styles.eyeButton}
          hitSlop={{ top: 10, right: 10, bottom: 10, left: 10 }}
        >
          {isVisible ? (
            <EyeOff size={20} color={iconColor} />
          ) : (
            <Eye size={20} color={iconColor} />
          )}
        </TouchableOpacity>
      </View>

      {error && (
        <Text style={[styles.errorText, { color: errorColor }]}>{error}</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: "500",
    marginBottom: 8,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 12,
    paddingRight: 8,
  },
  eyeButton: {
    padding: 4,
  },
  errorText: {
    fontSize: 12,
    marginTop: 4,
    marginLeft: 4,
  },
});
