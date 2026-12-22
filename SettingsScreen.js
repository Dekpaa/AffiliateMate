import { useState } from 'react';
import { ScrollView, Text } from 'react-native';
import { sendReminder } from '../notifications';
import { load } from '../storage';
import { Button, s } from '../ui';

export default function SettingsScreen({ user }) {
  const [message, setMessage] = useState('');
  const [stored, setStored] = useState('');

  const test = async () => {
    const ok = await sendReminder();
    setMessage(ok ? 'Reminder will appear in 5 seconds.' : 'Notification permission was denied.');
  };

  const showStored = async () => {
    const users = await load('users', []);
    const data = {
      users: users.map(({ username, email }) => ({ username, email })),
      favorites: (await load('favorites:' + user.email, [])).map(p => p.title),
    };
    setStored(JSON.stringify(data, null, 2));
  };

  return (
    <ScrollView contentContainerStyle={s.screen}>
      <Text style={s.title}>Settings</Text>
      <Text>Username: {user.username}</Text>
      <Text>Email: {user.email}</Text>
      <Button title="Send test notification" onPress={test} />
      <Text>{message}</Text>
      <Button title="View stored data" onPress={showStored} />
      <Text selectable>{stored}</Text>
    </ScrollView>
  );
}
