import { StyleSheet, Text, TouchableOpacity } from 'react-native';

// One menu item shown as a card. Takes name, price and details.
// When details is not passed, the card shows "No details yet".
// Tapping the card calls onPress, passed from the menu screen (Q3).
export default function MenuCard({ name, price, details, onPress }) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.card}>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.price}>Rs. {price}</Text>
      <Text style={styles.details}>{details ? details : 'No details yet'}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    marginVertical: 6,
    backgroundColor: '#fff',
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  price: {
    fontSize: 16,
    color: '#2e7d32',
    marginTop: 4,
  },
  details: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
});
