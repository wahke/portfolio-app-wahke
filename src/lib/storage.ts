import AsyncStorage from "@react-native-async-storage/async-storage";

const LANG_KEY = "app.language";

export async function saveLanguage(l: string) {
  try { await AsyncStorage.setItem(LANG_KEY, l); } catch {}
}

export async function getSavedLanguage() {
  try { return await AsyncStorage.getItem(LANG_KEY); } catch { return null; }
}