import { StyleSheet, Text, TouchableOpacity } from 'react-native';

export default function MenuCard({ name, price, details, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Text>{name}</Text>
      <Text>Rs. {price}</Text>
      <Text>{details || 'No details yet'}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { borderWidth: 1, padding: 10 },
});
