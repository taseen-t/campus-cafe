import { FlatList, StyleSheet, Text, View } from 'react-native';

const menu = [
  { id: '1', name: 'Samosa', price: 100 },
  { id: '2', name: 'Chicken Roll', price: 120 },
  { id: '3', name: 'Zinger Burger', price: 350 },
  { id: '4', name: 'Chips', price: 80 },
  { id: '5', name: 'Tea', price: 60 },
];

export default function Menu() {
  return (
    <View style={styles.screen}>
      <Text>Campus Cafe</Text>
      <Text>{menu.length} items on the menu</Text>

      <FlatList
        data={menu}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Text>{item.name} Rs. {item.price}</Text>
        )}
        ListEmptyComponent={<Text>No items found</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 60 },
});
