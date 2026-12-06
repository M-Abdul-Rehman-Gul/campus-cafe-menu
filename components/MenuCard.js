import { StyleSheet, Text, View } from 'react-native';

export default function MenuCard({ name, price, details }) {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.price}>Rs. {price}</Text>
      <Text style={styles.details}>{details || 'No details yet'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 12, marginVertical: 6 },
  name: { fontSize: 18, fontWeight: '600' },
  price: { fontSize: 16, color: 'green', marginTop: 4 },
  details: { fontSize: 14, color: '#555', marginTop: 4 },
});
