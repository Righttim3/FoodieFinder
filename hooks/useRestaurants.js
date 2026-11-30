import { useState, useEffect } from "react";
import axios from "axios";

import yelp from "../api/yelp";


export default function useRestaurants() {
  const [restaurants, setRestaurants] = useState([]);

  const searchApi = async () => {
    try {
      const response = await yelp.get("/search", {
        params: { term: "restaurants", location: "Calgary", limit: 25 },
      });
      setRestaurants(response.data.businesses);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    searchApi();
  }, []);

  return restaurants;
}
    

       
