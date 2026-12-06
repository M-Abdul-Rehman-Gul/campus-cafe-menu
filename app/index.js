import { useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import MenuCard from '../components/MenuCard';

// Menu of Campus Cafe. Each item has an id, a name and a price.
// Some items have details, some do not (the card shows "No details yet" for those).
const MENU_ITEMS = [
  { id: '1', name: 'Chai (Doodh Patti)', price: 60, details: 'Fresh milk tea with cardamom' },
  { id: '2', name: 'Samosa', price: 50 },
  { id: '3', name: 'Chicken Biryani', price: 250, details: 'Fragrant rice, chicken and raita' },
  { id: '4', name: 'Zinger Burger', price: 350 },
  { id: '5', name: 'Paratha Roll', price: 180, details: 'Flaky paratha with chicken tikka' },
];

export default function MenuScreen() {
  // Order state lives on the screen, so the count and total stay in one place.
  const [orderCount, setOrderCount] = useState(0);
  const [orderTotal, setOrderTotal] = useState(0);

  function handleAddToOrder(item) {
    setOrderCount(orderCount + 1);
    setOrderTotal(orderTotal + item.price);
  }

  function handleClear() {
    setOrderCount(0);
    setOrderTotal(0);
  }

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
          renderItem={({ item }) => (
            <MenuCard
              name={item.name}
              price={item.price}
              details={item.details}
              onPress={() => handleAddToOrder(item)}
            />
          )}
        />
      )}
      <View style={styles.order}>
        <Text style={styles.orderText}>Items: {orderCount}</Text>
        <Text style={styles.orderText}>Total: Rs. {orderTotal}</Text>
      </View>
      <TouchableOpacity onPress={handleClear} style={styles.clearButton}>
        <Text style={styles.clearText}>Clear Order</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  count: {
    fontSize: 16,
    color: '#555',
    marginBottom: 12,
  },
  empty: {
    fontSize: 16,
    color: '#888',
    marginTop: 20,
    textAlign: 'center',
  },
  order: {
    marginTop: 16,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#ddd',
  },
  orderText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  clearButton: {
    marginTop: 12,
    backgroundColor: '#c62828',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  clearText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
