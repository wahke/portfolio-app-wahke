// src/components/Gallery.tsx
import React, { useMemo } from "react";
import { View, Pressable, useWindowDimensions } from "react-native";
import { Image } from "expo-image";

const H_PADDING = 16;      // wie Section paddingHorizontal
const GAP = 6;             // Abstand zwischen Bildern
const MIN_ITEM = 100;      // kleinstes Kachelmaß
const MAX_ITEM = 160;      // größtes Kachelmaß
const MIN_COLS = 3;        // min. Spalten (Phone bleibt meist bei 3)
const MAX_COLS = 6;        // max. Spalten (iPad / große Screens)

export default function Gallery({
  images,
  onPressImage,
}: {
  images: (string | any)[];
  onPressImage?: (index: number) => void;
}) {
  const { width } = useWindowDimensions();
  if (!images || images.length === 0) return null;

  // verfügbare Breite innerhalb der Section
  const available = Math.max(0, width - H_PADDING * 2);

  // Spaltenzahl so wählen, dass die Kachelgröße zwischen MIN_ITEM und MAX_ITEM bleibt
  const tentativeCols = Math.floor((available + GAP) / (MIN_ITEM + GAP));
  const cols = Math.max(MIN_COLS, Math.min(MAX_COLS, tentativeCols || MIN_COLS));

  // endgültige Kachelgröße
  const size = Math.max(
    MIN_ITEM,
    Math.min(MAX_ITEM, Math.floor((available - GAP * (cols - 1)) / cols))
  );

  // tatsächliche Grid-Breite (für schöne Zentrierung)
  const gridWidth = cols * size + GAP * (cols - 1);

  // in Reihen zu je "cols" aufteilen
  const rows = useMemo(() => {
    const r: (typeof images)[] = [];
    for (let i = 0; i < images.length; i += cols) r.push(images.slice(i, i + cols));
    return r;
  }, [images, cols]);

  return (
    <View style={{ alignSelf: "center", width: gridWidth }}>
      {rows.map((row, ri) => (
        <View
          key={`row-${ri}`}
          style={{
            width: gridWidth,
            flexDirection: "row",
            justifyContent: "center", // zentriert die letzte (unvollständige) Zeile
            gap: GAP,
            marginBottom: ri < rows.length - 1 ? GAP : 0,
          }}
        >
          {row.map((src, ci) => {
            const index = ri * cols + ci; // globaler Index fürs Lightbox-Open
            const imgStyle = { width: size, height: size, borderRadius: 8 };
            return (
              <Pressable key={index} onPress={() => onPressImage?.(index)}>
                {typeof src === "string" ? (
                  <Image source={{ uri: src }} style={imgStyle} contentFit="cover" />
                ) : (
                  <Image source={src} style={imgStyle} contentFit="cover" />
                )}
              </Pressable>
            );
          })}
        </View>
      ))}
    </View>
  );
}
