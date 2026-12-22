import AsyncStorage from '@react-native-async-storage/async-storage';

export const load = async (key, fallback) => {
  const value = await AsyncStorage.getItem(key);
  return value ? JSON.parse(value) : fallback;
};
export const save = (key, value) => AsyncStorage.setItem(key, JSON.stringify(value));
export const remove = key => AsyncStorage.removeItem(key);
