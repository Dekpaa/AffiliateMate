import { useEffect, useState } from 'react';
import { Image, Pressable, SafeAreaView, StatusBar, Text, View } from 'react-native';
import { load, save, remove } from './src/storage';
import SignupScreen from './src/screens/SignupScreen';
import LoginScreen from './src/screens/LoginScreen';
import HomeScreen from './src/screens/HomeScreen';
import DetailScreen from './src/screens/DetailScreen';
import SettingsMenu from './src/screens/SettingsMenu';
import SettingsScreen from './src/screens/SettingsScreen';

export default function App() {
  const [user, setUser] = useState(null);
  const [screen, setScreen] = useState('login');
  const [product, setProduct] = useState(null);
  const [favorites, setFavorites] = useState([]);

  const enter = async u => {
    await save('session', u);
    setFavorites(await load('favorites:' + u.email, []));
    setUser(u);
    setScreen('home');
  };
  useEffect(() => { load('session', null).then(u => u && enter(u)); }, []);

  const logout = async () => {
    await remove('session');
    setUser(null);
    setScreen('login');
  };

  const toggleFavorite = item => {
    const next = favorites.some(f => f.id === item.id) ? favorites.filter(f => f.id !== item.id) : [...favorites, item];
    setFavorites(next);
    save('favorites:' + user.email, next);
  };

  let body;
  if (!user) {
    body = screen === 'signup'
      ? <SignupScreen goLogin={() => setScreen('login')} onAuth={enter} />
      : <LoginScreen goSignup={() => setScreen('signup')} onAuth={enter} />;
  } else if (screen === 'detail') {
    body = <DetailScreen product={product} isFavorite={favorites.some(f => f.id === product.id)} toggleFavorite={toggleFavorite} />;
  } else if (screen === 'menu') {
    body = <SettingsMenu open={setScreen} logout={logout} />;
  } else if (screen === 'settings') {
    body = <SettingsScreen user={user} />;
  } else {
    body = <HomeScreen favorites={favorites} openDetail={p => { setProduct(p); setScreen('detail'); }} />;
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f6f3ff', paddingTop: StatusBar.currentHeight }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, padding: 12 }}>
        {user && screen !== 'home' && <Pressable onPress={() => setScreen('home')}><Text style={{ fontSize: 24 }}>←</Text></Pressable>}
        <Image source={require('./assets/logo.png')} style={{ width: 36, height: 36, borderRadius: 8 }} />
        <Text style={{ flex: 1, fontSize: 20, fontWeight: 'bold' }}>AffiliateMate</Text>
        {user && <Pressable onPress={() => setScreen('menu')} accessibilityLabel="Menu"><Text style={{ fontSize: 26 }}>☰</Text></Pressable>}
      </View>
      <View style={{ flex: 1 }}>{body}</View>
    </SafeAreaView>
  );
}
