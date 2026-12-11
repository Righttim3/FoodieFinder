import { View, FlatList, Text } from "react-native";
import RestaurantCard from "../components/RestaurantCard";
import useRestaurants from "../hooks/useRestaurants";
import { TouchableOpacity } from "react-native";

export default function RestaurantListScreen( { navigation}) {

  const  restaurants  = useRestaurants();

  return (
    <View style={{ flex: 1, padding: 20 }}>

<Text>
      Restaurants Found: {restaurants.length}
    </Text>

      <FlatList
        data={restaurants}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity onPress ={() => 
            navigation.navigate( "RestauarantDetail",{
              restaurant:item,
            })
          }
          >

          <RestaurantCard restaurant={item} />
          </TouchableOpacity>
        )}
        />
    </View>
  );
}


