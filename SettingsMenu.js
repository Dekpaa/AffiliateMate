import { Text, View } from 'react-native';
import { Button, s } from '../ui';

export default function SettingsMenu({ open, logout }) {
  return (
    <View style={s.screen}>
      <Text style={s.title}>Menu</Text>
      <Button title="⚙️ Settings" onPress={() => open('settings')} />
      <Button title="🏠 Home" onPress={() => open('home')} />
      <Button title="🚪 Logout" onPress={logout} />
    </View>
  );
}
