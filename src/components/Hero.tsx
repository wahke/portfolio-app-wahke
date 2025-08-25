import React from "react";
import { View, Text, Image } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

export default function Hero({ name, roles, avatar }: { name: string; roles: string[]; avatar?: any }) {
  return (
    <LinearGradient colors={["#dbeafe", "#ffffff"]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ padding: 16, paddingTop: 32 }}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 14 }}>
        {avatar ? (
          <Image source={avatar} style={{ width: 72, height: 72, borderRadius: 36 }} />
        ) : null}
        <View>
          <Text style={{ fontSize: 24, fontWeight: "800" }}>{name}</Text>
          <Text style={{ opacity: 0.8 }}>{roles.join(" · ")}</Text>
        </View>
      </View>
    </LinearGradient>
  );
}