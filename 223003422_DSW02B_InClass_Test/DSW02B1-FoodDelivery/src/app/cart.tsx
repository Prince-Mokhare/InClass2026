import React from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from "react-native";
import { router } from "expo-router";
import { useCart } from "../context/CartContext";

export default function CartScreen() {
  const { cart, removeFromCart } = useCart();

  const total = cart.reduce(
    (sum, item) => sum + item.price,
    0
  );

  if (cart.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>
          🛒 Your cart is empty
        </Text>

        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => router.push("/")}
        >
          <Text style={styles.buttonText}>
            Back to Menu
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Cart</Text>

      <FlatList
        data={cart}
        keyExtractor={(item, index) =>
          `${item.id}-${index}`
        }
        renderItem={({ item }) => (
          <View style={styles.item}>
            <View>
              <Text style={styles.itemName}>
                {item.name}
              </Text>

              <Text style={styles.itemPrice}>
                R{item.price}
              </Text>
            </View>

            <TouchableOpacity
              style={styles.removeButton}
              onPress={() => removeFromCart(item.id)}
            >
              <Text style={styles.removeText}>
                Remove
              </Text>
            </TouchableOpacity>
          </View>
        )}
      />

      <Text style={styles.total}>
        Total: R{total}
      </Text>

      <TouchableOpacity
        style={styles.checkoutButton}
        onPress={() => router.push("/user-details")}
      >
        <Text style={styles.buttonText}>
          Continue to User Details
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f5f5",
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },

  item: {
    backgroundColor: "white",
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  itemName: {
    fontSize: 18,
    fontWeight: "bold",
  },

  itemPrice: {
    fontSize: 16,
    marginTop: 5,
  },

  removeButton: {
    backgroundColor: "#e53935",
    padding: 10,
    borderRadius: 7,
  },

  removeText: {
    color: "white",
    fontWeight: "bold",
  },

  total: {
    fontSize: 22,
    fontWeight: "bold",
    marginVertical: 15,
  },

  checkoutButton: {
    backgroundColor: "#4CAF50",
    padding: 15,
    borderRadius: 10,
  },

  menuButton: {
    backgroundColor: "#2196F3",
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
  },

  buttonText: {
    color: "white",
    textAlign: "center",
    fontWeight: "bold",
  },

  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    padding: 20,
  },

  emptyText: {
    fontSize: 24,
    fontWeight: "bold",
  },
});