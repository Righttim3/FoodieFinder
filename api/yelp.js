import axios from "axios";

export default axios.create({
  baseURL: "https://api.yelp.com/v3/businesses",
  headers: {
        Authorization: "Bearer PoW3QMv-VCZrgkYlN8OA2hFLm_bKkmVFgY2Rc7WH-JcJ9RW-5zGZ4a8fZY9R1KyA9oSYO2kePfcOJ7Klz2dLWneWNTAWbJCBuFK2g6GJsgy8ofSrO_5JUp4cC00ba3Yx"
    }
    });


