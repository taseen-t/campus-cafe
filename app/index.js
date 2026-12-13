import { useState } from 'react';
import { Button, FlatList, StyleSheet, Text, View } from 'react-native';
import MenuCard from '../components/MenuCard';

const menu = [
  { id: '1', name: 'Samosa', price: 100, details: 'Plate of two' },
  { id: '2', name: 'Chicken Roll', price: 120, details: 'With chutney' },
  { id: '3', name: 'Zinger Burger', price: 350, details: 'With fries' },
  { id: '4', name: 'Chips', price: 80 },
  { id: '5', name: 'Tea', price: 60 },
];

export default function Menu() {
  const [count, setCount] = useState(0);
  const [total, setTotal] = useState(0);

  const handleAdd = (price) => {
    setCount(count + 1);
    setTotal(total + price);
  };

  const handleClear = () => {
    setCount(0);
    setTotal(0);
  };

  return (
    <View style={styles.screen}>
      <Text>Campus Cafe</Text>
      <Text>{menu.length} items on the menu</Text>

      <FlatList
        data={menu}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MenuCard
            name={item.name}
            price={item.price}
            details={item.details}
            onPress={() => handleAdd(item.price)}
          />
        )}
        ListEmptyComponent={<Text>No items found</Text>}
      />

      <Text>Items: {count}</Text>
      <Text>Total: Rs. {total}</Text>
      <Button title="Clear Order" onPress={handleClear} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 60 },
});
