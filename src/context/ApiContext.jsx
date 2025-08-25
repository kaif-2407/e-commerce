import { Children, createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";

export const ApiContext = createContext();

export const ApiProvider = ({ children }) => {
  const [user, setUser] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cartItems, setCartItems] = useState([]);
  const [favourites, setFavourites] = useState([]);

  const FetchUsers = async () => {
    try {
      setLoading(true);
      const res = await fetch("https://dummyjson.com/products?limit=100");
      const data = await res.json();
      setUser(data);
      setLoading(false);
    } catch (error) {
      console.error("Error Fetchng Uers:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    FetchUsers();
  }, []);

  return (
    <ApiContext.Provider
      value={{
        user,
        loading,
      }}
    >
      {children}
    </ApiContext.Provider>
  );
};
