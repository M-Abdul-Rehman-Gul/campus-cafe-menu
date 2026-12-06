import { FlatList, StyleSheet, Text, View } from 'react-native';
import MenuCard from '../components/MenuCard';

const MENU_ITEMS = [
  { id: '1', name: 'Chai (Doodh Patti)', price: 60, details: 'Fresh milk tea with cardamom' },
  { id: '2', name: 'Samosa', price: 50 },
  { id: '3', name: 'Chicken Biryani', price: 250, details: 'Fragrant rice, chicken and raita' },
  { id: '4', name: 'Zinger Burger', price: 350 },
  { id: '5', name: 'Paratha Roll', price: 180, details: 'Flaky paratha with chicken tikka' },
];

function handleRenderItem({ item }) {
  return (
    <MenuCard name={item.name} price={item.price} details={item.details} />
  );
}

export default function MenuScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Campus Cafe</Text>
      <Text style={styles.count}>{MENU_ITEMS.length} items on the menu</Text>
      {MENU_ITEMS.length === 0 ? (
        <Text style={styles.empty}>No items found</Text>
      ) : (
        <FlatList
          data={MENU_ITEMS}
          keyExtractor={(item) => item.id}
          renderItem={handleRenderItem}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 4 },
  count: { fontSize: 16, color: '#555', marginBottom: 12 },
  empty: { fontSize: 16, color: '#888', textAlign: 'center', marginTop: 32 },
});
