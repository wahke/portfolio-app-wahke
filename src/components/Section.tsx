// src/components/Section.tsx
import React, { PropsWithChildren } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  useColorScheme,
  StyleProp,
  ViewStyle,
  TextStyle,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";

type SectionProps = PropsWithChildren<{
  title?: string;
  subtitle?: string;
  right?: React.ReactNode;          // z.B. <Text>Mehr</Text> oder ein Icon-Button
  titleIcon?: string;               // Ionicons-Name, z.B. "sparkles-outline"
  collapsible?: boolean;            // Inhalt ein-/ausklappbar
  defaultCollapsed?: boolean;       // Startzustand, wenn collapsible
  dividerTop?: boolean;             // feine Linie oben
  centerTitle?: boolean;            // Titel zentrieren
  dense?: boolean;                  // kleinerer Titel
  style?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>;
  titleStyle?: StyleProp<TextStyle>;
  subtitleStyle?: StyleProp<TextStyle>;
  paddingHorizontal?: number;       // default 16
  paddingVertical?: number;         // default 12
}>;

export default function Section({
  title,
  subtitle,
  right,
  titleIcon,
  collapsible,
  defaultCollapsed = false,
  dividerTop,
  centerTitle,
  dense,
  style,
  contentStyle,
  titleStyle,
  subtitleStyle,
  paddingHorizontal = 16,
  paddingVertical = 12,
  children,
}: SectionProps) {
  const isDark = useColorScheme() === "dark";
  const [open, setOpen] = React.useState(!defaultCollapsed);

  const HeaderComp = collapsible ? Pressable : View;
  const headerProps = collapsible
    ? ({
        onPress: () => setOpen((v) => !v),
        accessibilityRole: "button",
      } as any)
    : ({} as any);

  return (
    <View
      style={[
        {
          paddingHorizontal,
          paddingVertical,
          borderTopWidth: dividerTop ? StyleSheet.hairlineWidth : 0,
          borderTopColor: isDark ? "#23262b" : "#e5e7eb",
        },
        style,
      ]}
    >
      {title ? (
        <HeaderComp
          {...headerProps}
          style={[
            styles.headerRow,
            centerTitle && { justifyContent: "center" },
          ]}
        >
          {/* Icon links vom Titel (optional) */}
          {titleIcon ? (
            <Ionicons
              name={titleIcon as any}
              size={18}
              style={{ marginRight: 8, opacity: 0.9 }}
            />
          ) : null}

          {/* Titel + Untertitel */}
          <View
            style={[
              { flexShrink: 1 },
              centerTitle && { alignItems: "center" },
            ]}
          >
            <Text
              style={[
                styles.title,
                { color: isDark ? "#fff" : "#111" },
                dense && { fontSize: 18, marginBottom: 4 },
                titleStyle,
              ]}
            >
              {title}
            </Text>
            {subtitle ? (
              <Text
                style={[
                  styles.subtitle,
                  { color: isDark ? "#b7b7b7" : "#555" },
                  subtitleStyle,
                ]}
              >
                {subtitle}
              </Text>
            ) : null}
          </View>

          {/* Spacer & rechte Action / Chevron */}
          {!centerTitle && <View style={{ flex: 1 }} />}

          {right ? <View style={{ marginLeft: 10 }}>{right}</View> : null}

          {collapsible ? (
            <Ionicons
              name={(open ? "chevron-up" : "chevron-down") as any}
              size={18}
              style={{ marginLeft: right ? 6 : 10, opacity: 0.9 }}
            />
          ) : null}
        </HeaderComp>
      ) : null}

      {/* Inhalt */}
      {(!collapsible || open) && (
        <View style={[{ marginTop: title ? 8 : 0 }, contentStyle]}>
          {children}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 2,
  },
  subtitle: {
    fontSize: 13,
    fontWeight: "600",
    opacity: 0.9,
  },
});
