import React from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  Alert,
} from "react-native";
import { router } from "expo-router";
import { useCart } from "../context/CartContext";

type FoodItem = {
  id: string;
  name: string;
  price: number;
  image: string;
};

const foodItems: FoodItem[] = [
  {
    id: "1",
    name: "Cheese Burger",
    price: 65,
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500",
  },
  {
    id: "2",
    name: "Pizza",
    price: 85,
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500",
  },
  {
    id: "3",
    name: "Chicken Wrap",
    price: 55,
    image:
      "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=500",
  },
  {
    id: "4",
    name: "French Fries",
    price: 35,
    image:
      "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500",
  },
];

export default function MenuScreen() {
  const { cart, addToCart } = useCart();

  const handleAddToCart = (item: FoodItem) => {
    addToCart(item);
    Alert.alert("Success", `${item.name} added to cart`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🍔 Food Delivery App</Text>

      <FlatList
        data={foodItems}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image
              source={{ uri: item.image }}
              style={styles.image}
            />

            <Text style={styles.foodName}>{item.name}</Text>

            <Text style={styles.price}>R{item.price}</Text>

            <TouchableOpacity
              style={styles.button}
              onPress={() => handleAddToCart(item)}
            >
              <Text style={styles.buttonText}>
                Add to Cart
              </Text>
            </TouchableOpacity>
          </View>
        )}
      />

      <TouchableOpacity
        style={styles.cartButton}
        onPress={() => router.push("/cart")}
      >
        <Text style={styles.cartButtonText}>
          🛒 View Cart ({cart.length})
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 20,
    marginBottom: 10,
  },

  list: {
    padding: 15,
  },

  card: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    elevation: 4,
  },

  image: {
    width: "100%",
    height: 160,
    borderRadius: 10,
  },

  foodName: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 10,
  },

  price: {
    fontSize: 18,
    marginTop: 5,
  },

  button: {
    backgroundColor: "#2196F3",
    padding: 12,
    borderRadius: 8,
    marginTop: 10,
  },

  buttonText: {
    color: "white",
    textAlign: "center",
    fontWeight: "bold",
  },

  cartButton: {
    backgroundColor: "#4CAF50",
    padding: 15,
    margin: 15,
    borderRadius: 10,
  },

  cartButtonText: {
    color: "white",
    textAlign: "center",
    fontSize: 18,
    fontWeight: "bold",
  },
});