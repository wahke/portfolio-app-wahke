import type { ExpoConfig } from "expo/config";

export default ({ config }: { config: ExpoConfig }): ExpoConfig => ({
  ...config,
  name: "Portfolio",
  slug: "portfolio",
  scheme: "portfolio",
  orientation: "portrait",
});
//{
//  "plugins": [
//    "expo-font"
//  ]
//}