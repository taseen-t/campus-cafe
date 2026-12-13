import { StyleSheet, Text, View } from 'react-native';

export default function MenuCard({ name, price, details }) {
  return (
    <View style={styles.card}>
      <Text>{name}</Text>
      <Text>Rs. {price}</Text>
      <Text>{details || 'No details yet'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderWidth: 1, padding: 10 },
});
