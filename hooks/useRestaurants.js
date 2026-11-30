import { useState, useEffect } from "react";
import axios from "axios";

export default function useRestaurants() {
  const [restaurants, setRestaurants] = useState([]);

  useEffect(() => {
    const getRestaurants = async () => {
      try {
        const response = await axios.get(
          "  jWeHEMU0_SJC8PWwz5HWXmF3OA_jYktVJ5xurqqpwdRucEym81d8fRl5nGDi_NTEk_U8dCBNdi1wex2tE3L-ey4H2HBcTaWrxbDzeiX3j8bUa75nCUdJjAtR-DH7anYx "
        );

        setRestaurants(response.data.businesses);
      } catch (error) {
        console.log(error);
      }
    };

    getRestaurants();
  }, []);

  return restaurants;
}
