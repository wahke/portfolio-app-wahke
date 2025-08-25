import React from "react";
import { Pressable, Text, View } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";

export default function Chip({ label, onPress, icon }: { label: string; onPress?: () => void; icon?: string }) {
  return (
    <Pressable onPress={onPress} accessibilityRole={onPress ? "button" : undefined}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 12, paddingVertical: 8, backgroundColor: "#eee", borderRadius: 999 }}>
        {icon ? <Ionicons name={(icon + "-outline") as any} size={16} /> : null}
        <Text style={{ fontWeight: "600" }}>{label}</Text>
      </View>
    </Pressable>
  );
}