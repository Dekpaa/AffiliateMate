import { useState } from 'react';
import { Text, View } from 'react-native';
import { load } from '../storage';
import { hash } from './SignupScreen';
import { Button, Input, s } from '../ui';

export default function LoginScreen({ goSignup, onAuth }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const login = async () => {
    const users = await load('users', []);
    const hashed = await hash(password);
    const user = users.find(u => u.email === email.trim().toLowerCase() && u.password === hashed);
    if (!user) return setError('Invalid email or password.');
    onAuth(user);
  };

  return (
    <View style={s.screen}>
      <Text style={s.title}>Login</Text>
      <Input placeholder="Email" keyboardType="email-address" value={email} onChangeText={setEmail} />
      <Input placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} />
      {!!error && <Text style={s.error}>{error}</Text>}
      <Button title="Login" onPress={login} />
      <Button title="Sign Up" onPress={goSignup} />
      <Text style={s.link} onPress={goSignup}>No account? Sign up here</Text>
    </View>
  );
}
