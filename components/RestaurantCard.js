import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function RestaurantCard({ restaurant }) {
  return (
    <View style={ styles.card}>

      <Text style = { styles.name}>{restaurant.name}</Text>

      <View
        style={styles.row} ><Ionicons
          name="star"
          size={18}
          color="gold"
        />
        <Text>{restaurant.rating}</Text>
      </View>
    </View>
  );
}


const styles = StyleSheet.create({
  card: {
    padding: 15,  
    margin: 10,
    borderWidth: 1,
    borderRadius: 10, },

    name: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5, },

    row: {
    flexDirection: "row",
    alignItems: "center", 
    marginBottom: 5, 
    }
});