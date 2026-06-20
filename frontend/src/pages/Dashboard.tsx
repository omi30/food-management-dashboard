import { useEffect, useState } from "react";
import axios from "axios";

import foodBanner from "../assets/food-banner.jpg";

import { Card, CardContent, CardHeader, CardTitle, } from "../components/ui/card";

export default function Dashboard() {
  const [foods, setFoods] = useState<any[]>([]);

  useEffect(() => {
    loadFoods();
  }, []);

  const loadFoods = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/fooditem"
      );

      setFoods(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const totalFoods = foods.length;

  const totalCategories = new Set(
    foods.map((food) => food.category)
  ).size;

  const totalQuantity = foods.reduce(
    (sum, food) => sum + Number(food.quantity),
    0
  );

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-6">
      {/* Photo */}
      <div
        className="h-[180px] md:h-[220px] rounded-2xl mb-8 bg-cover bg-center flex flex-col items-center justify-center px-4"
        style={{
          backgroundImage: `url(${foodBanner})`,
        }}
      >
        <h1
          className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white text-center"
          style={{
            textShadow: "0 0 10px rgba(0,0,0,0.8), 3px 3px 8px rgba(0,0,0,0.9)",
          }}
        >
          Food Management Dashboard
        </h1>

        <p
          className="text-sm sm:text-base md:text-lg text-white mt-2 text-center"
          style={{
            textShadow: "0 0 8px rgba(0,0,0,0.8), 2px 2px 6px rgba(0,0,0,0.9)",
          }}
        >
          Manage food inventory, categories and stocks level
        </p>
      </div>


      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <Card className="bg-slate-400 text-white hover:scale-105 transition">
          <CardHeader>
            <CardTitle>Total Foods</CardTitle>
          </CardHeader>

          <CardContent>
            <p className="text-3xl md:text-4xl font-bold">
              {totalFoods}
            </p>
          </CardContent>
        </Card>

        <Card className="bg-slate-500 text-white hover:scale-105 transition">
          <CardHeader>
            <CardTitle>Categories</CardTitle>
          </CardHeader>

          <CardContent>
            <p className="text-3xl md:text-4xl font-bold">
              {totalCategories}
            </p>
          </CardContent>
        </Card>

        <Card className="bg-slate-600 text-white hover:scale-105 transition">
          <CardHeader>
            <CardTitle>Total Quantity</CardTitle>
          </CardHeader>

          <CardContent>
            <p className="text-3xl md:text-4xl font-bold">
              {totalQuantity}
            </p>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}