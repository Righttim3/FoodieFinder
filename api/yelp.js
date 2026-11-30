import axios from "axios";

export default axios.create ( { baseURL: "https://api.yelp.com/v3/businesses/search",
    header: { 
        Authorization: "Bearer jWeHEMU0_SJC8PWwz5HWXmF3OA_jYktVJ5xurqqpwdRucEym81d8fRl5nGDi_NTEk_U8dCBNdi1wex2tE3L-ey4H2HBcTaWrxbDzeiX3j8bUa75nCUdJjAtR-DH7anYx"
    }
    });


