import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Search } from "lucide-react";
import { Input } from "../components/ui/input";

type Food = {
    id: number;
    name: string;
    category: string;
    price: number;
    quantity: number;
};

export default function FoodList() {
    const [foods, setFoods] = useState<Food[]>([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        loadFoods();
    }, [search]);

    const loadFoods = async () => {
        try {
            const response = await axios.get(
                `http://localhost:5000/api/fooditem?Name=${search}`
            );

            setFoods(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    const deleteFood = async (id: number) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this food?"
        );

        if (!confirmDelete) return;

        try {
            await axios.delete(
                `http://localhost:5000/api/fooditem/${id}`
            );

            loadFoods();
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="max-w-7xl mx-auto p-4 md:p-6">
            <h1 className="text-2xl font-bold mb-6">
                Food List
            </h1>
            {/* Search bar */}
            <div className="relative mb-4">
                <Search
                    className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500"
                />

                <Input
                    placeholder="Search Food by Name"
                    className="pl-10 h-11"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
                <table className="w-full border shadow rounded-lg min-w-175">
                    <thead className="bg-slate-100">
                        <tr>
                            <th className="border p-2">ID</th>
                            <th className="border p-2">Name</th>
                            <th className="border p-2">Category</th>
                            <th className="border p-2">Price</th>
                            <th className="border p-2">Quantity</th>
                            <th className="border p-2">Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {foods.length > 0 ? (
                            foods.map((food) => (
                                <tr key={food.id}>
                                    <td className="border p-2">{food.id}</td>
                                    <td className="border p-2">{food.name}</td>
                                    <td className="border p-2">{food.category}</td>
                                    <td className="border p-2">{food.price}</td>
                                    <td className="border p-2">{food.quantity}</td>

                                    <td className="border p-2 text-center">
                                        <div className="flex flex-wrap justify-center gap-2">

                                            <Button asChild variant="outline" className="bg-green-500 text-white hover:bg-green-600">
                                                <Link to={`/edit-food/${food.id}`}>
                                                    Edit
                                                </Link>
                                            </Button>

                                            <Button
                                                variant="destructive"
                                                className="bg-red-500 text-white hover:bg-red-600"
                                                onClick={() => deleteFood(food.id)}
                                            >
                                                Delete
                                            </Button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td
                                    colSpan={6}
                                    className="text-center p-4"
                                >
                                    No Food Found !
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}