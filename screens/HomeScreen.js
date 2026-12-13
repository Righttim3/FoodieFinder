
import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import SearchBar from "../components/SearchBar";

export default function HomeScreen({ navigation }) {

const [searchTerm, setSearchTerm] = useState("");

  return (
    <View style={styles.container}>
      <Text style={styles.title}>FoodieFinder</Text>

      <Text style={styles.label}>Search Restaurants</Text>

      <SearchBar value={searchTerm}
  onChangeText={setSearchTerm}
/>  

      <TouchableOpacity style={styles.searchButton} onPress = {() =>
       navigation.navigate ( "RestaurantList",{ searchTerm,})
      }>

        <Text style={styles.buttonText}>Search</Text>
      </TouchableOpacity>

      <Text style={styles.categoryTitle}>Popular Categories</Text>

      <TouchableOpacity
        style={styles.categoryCard}
        onPress={() =>
          navigation.navigate("RestaurantList", {
            searchTerm,
          })
        }
      >
        <Text style={styles.icon}>🍕</Text>
        <Text style={styles.categoryText}>Pizza</Text>
        <Text style={styles.arrow}>{">"}</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.categoryCard}
        onPress={() =>
          navigation.navigate("RestaurantList", {
            category: "burgers",
          })
        }
      >
        <Text style={styles.icon}>🍔</Text>
        <Text style={styles.categoryText}>Burgers</Text>
        <Text style={styles.arrow}>{">"}</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.categoryCard}
        onPress={() =>
          navigation.navigate("RestaurantList", {
            category: "coffee",
          })
        }
      >
        <Text style={styles.icon}>☕</Text>
        <Text style={styles.categoryText}>Coffee</Text>
        <Text style={styles.arrow}>{">"}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#ff8f5",
  },

  label: {
    fontSize: 20,
    marginTop: 20,
    marginBottom: 10,
  },

  searchButton: {
  backgroundColor: "#FF6B35",
  height: 55,
  borderRadius: 15,
  justifyContent: "center",
  alignItems: "center",
  marginBottom: 30,
  elevation: 4,
},

  buttonText: {
  color: "#fff",
  fontSize: 18,
  fontWeight: "bold",
},

  categoryTitle: {
  fontSize: 24,
  fontWeight: "bold",
  color: "#333",
  marginBottom: 15,
},
  categoryCard: {
  flexDirection: "row",
  alignItems: "center",
  backgroundColor: "#FFFFFF",
  borderRadius: 18,
  padding: 18,
  marginBottom: 15,
  elevation: 3,
  shadowColor: "#000",
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.1,
  shadowRadius: 3,
},

  icon: {
    fontSize: 40,
    marginRight: 20,
  },

  categoryText: {
  flex: 1,
  fontSize: 18,
  fontWeight: "600",
  color: "#333",
},
  arrow: {
    fontSize: 24,
  },


  title: {
  fontSize: 32,
  fontWeight: 'bold',
  textAlign: 'center',
  color:"ff6B35",
  marginTop: 20,
  marginBottom: 5,

},
});