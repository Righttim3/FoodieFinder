
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import Header from "../components/Header";
import SearchBar from "../components/SearchBar";

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Header />

      <Text style={styles.label}>Search Restaurants</Text>

      <SearchBar />

      <TouchableOpacity style={styles.searchButton}>
        <Text style={styles.buttonText}>Search</Text>
      </TouchableOpacity>

      <Text style={styles.categoryTitle}>Popular Categories</Text>

      <TouchableOpacity
        style={styles.categoryCard}
        onPress={() =>
          navigation.navigate("RestaurantList", {
            category: "pizza",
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
    backgroundColor: "#f5f5f5",
  },

  label: {
    fontSize: 20,
    marginTop: 20,
    marginBottom: 10,
  },

  searchButton: {
    height: 60,
    borderWidth: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
    marginBottom: 30,
  },

  buttonText: {
    fontSize: 20,
  },

  categoryTitle: {
    fontSize: 22,
    marginBottom: 15,
  },

  categoryCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderWidth: 1,
    height: 90,
    paddingHorizontal: 15,
  },

  icon: {
    fontSize: 32,
    marginRight: 20,
  },

  categoryText: {
    flex: 1,
    fontSize: 20,
  },

  arrow: {
    fontSize: 24,
  },
});