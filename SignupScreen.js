import { useState } from 'react';
import { Text, View } from 'react-native';
import * as Crypto from 'expo-crypto';
import { load, save } from '../storage';
import { Button, Input, s } from '../ui';

export const hash = text => Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, text);

export default function SignupScreen({ goLogin, onAuth }) {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const signup = async () => {
    const mail = email.trim().toLowerCase();
    if (!username.trim() || !mail || !password) return setError('All fields are required.');
    if (!/^\S+@\S+\.\S+$/.test(mail)) return setError('Enter a valid email address.');
    if (password.length < 6) return setError('Password must be at least 6 characters.');
    const users = await load('users', []);
    if (users.some(u => u.email === mail)) return setError('This email is already registered.');
    const user = { username: username.trim(), email: mail, password: await hash(password) };
    await save('users', [...users, user]);
    onAuth(user);
  };

  return (
    <View style={s.screen}>
      <Text style={s.title}>Sign Up</Text>
      <Input placeholder="Username" value={username} onChangeText={setUsername} />
      <Input placeholder="Email" keyboardType="email-address" value={email} onChangeText={setEmail} />
      <Input placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} />
      {!!error && <Text style={s.error}>{error}</Text>}
      <Button title="Sign Up" onPress={signup} />
      <Text style={s.link} onPress={goLogin}>Already have an account? Login</Text>
    </View>
  );
}
