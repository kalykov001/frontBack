"use client"
import axios from "axios";
import React, { useEffect, useState } from "react";
import Products from "./components/products/Products";
interface IData {
  name : string
  age: number
}
const App = () => {
  const [data, setData] = useState<IData[]>([]);
  const getRequest = async () => {
    try {
      const response = await axios.get("http://localhost:5000/users");
      setData(response.data.data);
    } catch (error) {
      return error;
    }
  };
  useEffect(() => {
    getRequest();
  }, []);
  console.log(data);

  return (
    <div className="list">
      {data?.map((item , idx: number) => (
      <Products key={idx} product={item}/>
      ))}
    </div>
  );
};

export default App;
