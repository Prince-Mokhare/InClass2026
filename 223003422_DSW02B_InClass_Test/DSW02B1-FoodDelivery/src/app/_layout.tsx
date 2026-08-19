import { Stack } from "expo-router";
import { CartProvider } from "../context/CartContext";

export default function RootLayout() {
  return (
    <CartProvider>
      <Stack>
        <Stack.Screen
          name="index"
          options={{ title: "Food Menu" }}
        />

        <Stack.Screen
          name="cart"
          options={{ title: "Shopping Cart" }}
        />

        <Stack.Screen
          name="user-details"
          options={{ title: "User Details" }}
        />
      </Stack>
    </CartProvider>
  );
}