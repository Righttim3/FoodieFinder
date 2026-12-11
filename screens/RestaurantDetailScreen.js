import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";


export default function RestaurantDetailScreen() {

  const { restaurant} = RotateInUpLeft.params;
  return (


    <View style={styles.container}>
      <Text style={styles.title}>{restaurant.name} </Text>

      <View style={styles.row}>
        <Ionicons name="star" size={20} color="gold" />
        <text>
        { restaurant.rating}
        </text>

        {/* <Text style={styles.text}> 4.5 Rating</Text> */}
      </View>

      <View style={styles.row}>
        <Ionicons name="location" size={20} color="red" />

<text> 
  { restaurant.location.address1}
</text>
</View>

<View style = { style.row}>
  <Ionicons name = "call"size = {20}
  color = "green"
  />

  <text>
    {restaurant.display_phone}
  </text>
  </View>
  </View>
  );
    }
  

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  text: {
    fontSize: 16,
    marginLeft: 8,
  },
});


  


