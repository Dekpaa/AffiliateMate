import { Pressable, StyleSheet, Text, TextInput } from 'react-native';

export const Button = ({ title, onPress }) => (
  <Pressable style={s.button} onPress={onPress}><Text style={s.buttonText}>{title}</Text></Pressable>
);
export const Input = props => <TextInput style={s.input} autoCapitalize="none" {...props} />;

export const s = StyleSheet.create({
  screen: { padding: 16 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 8 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 12, marginVertical: 6, backgroundColor: '#fff' },
  button: { backgroundColor: '#6d28d9', padding: 12, borderRadius: 8, alignItems: 'center', marginVertical: 6 },
  buttonText: { color: '#fff', fontWeight: 'bold' },
  link: { color: '#6d28d9', textAlign: 'center', padding: 12 },
  error: { color: '#b3261e', marginVertical: 6 },
  card: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: '#fff', padding: 10, borderRadius: 10, marginBottom: 8 },
});
