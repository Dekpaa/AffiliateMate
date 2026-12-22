import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Image, Pressable, Text, View } from 'react-native';
import { fetchProducts } from '../api';
import { Button, s } from '../ui';

export default function HomeScreen({ favorites, openDetail }) {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState('loading');
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  const refresh = () => {
    setStatus('loading');
    fetchProducts().then(p => { setProducts(p); setStatus('ready'); }).catch(() => setStatus('error'));
  };
  useEffect(refresh, []);

  return (
    <FlatList
      contentContainerStyle={s.screen}
      data={onlyFavorites ? favorites : products}
      keyExtractor={p => String(p.id)}
      ListHeaderComponent={
        <View>
          <Button title={onlyFavorites ? 'Show all products' : `❤️ Favorites (${favorites.length})`} onPress={() => setOnlyFavorites(!onlyFavorites)} />
          {status === 'loading' && <ActivityIndicator />}
          {status === 'error' && <Button title="Could not load products. Retry" onPress={refresh} />}
        </View>
      }
      renderItem={({ item }) => (
        <Pressable style={s.card} onPress={() => openDetail(item)}>
          <Image source={{ uri: item.thumbnail }} style={{ width: 60, height: 60 }} />
          <View style={{ flex: 1 }}>
            <Text>{item.title}</Text>
            <Text>US${item.price}</Text>
          </View>
          <Text style={s.title}>›</Text>
        </Pressable>
      )}
    />
  );
}
