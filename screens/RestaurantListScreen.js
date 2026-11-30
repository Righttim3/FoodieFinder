import { View, FlatList, Text } from "react-native";
import RestaurantCard from "../components/RestaurantCard";
import useRestaurants from "../hooks/useRestaurants";


export default function RestaurantListScreen() {

  const  restaurants  = useRestaurants();

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <FlatList
        data={restaurants}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (

          <RestaurantCard restaurant={item} />
        )}
        />
    </View>
  );
}