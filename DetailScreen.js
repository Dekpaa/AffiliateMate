import { Image, ScrollView, Share, Text } from 'react-native';
import { Button, s } from '../ui';

export default function DetailScreen({ product, isFavorite, toggleFavorite }) {
  const caption = `Jom tengok ${product.title}! Harga US$${product.price}. Link kat bio. #racunshopee`;
  return (
    <ScrollView contentContainerStyle={s.screen}>
      <Image source={{ uri: product.thumbnail }} style={{ height: 220 }} resizeMode="contain" />
      <Text style={s.title}>{product.title}</Text>
      <Text>Price: US${product.price}</Text>
      <Text>Rating: {product.rating} ★</Text>
      <Text>Category: {product.category}</Text>
      <Text style={{ marginVertical: 10 }}>{product.description}</Text>
      <Text style={s.title}>Caption idea</Text>
      <Text selectable>{caption}</Text>
      <Button title="Share caption" onPress={() => Share.share({ message: caption })} />
      <Button title={isFavorite ? '❤️ Remove favorite' : '🤍 Add favorite'} onPress={() => toggleFavorite(product)} />
    </ScrollView>
  );
}
