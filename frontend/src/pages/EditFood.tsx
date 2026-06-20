import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Input } from "@/components/ui/input";

export default function EditFood() {
    const { id } = useParams();

    const navigate = useNavigate();

    const [food, setFood] = useState({
        name: "",
        category: "",
        price: "",
        quantity: "",
    });

    useEffect(() => {
        loadFood();
    }, []);

    const loadFood = async () => {
        try {
            const response = await axios.get(
                `http://localhost:5000/api/fooditem/${id}`
            );

            setFood(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    const updateFood = async () => {

        if (!food.name.trim()) {
            alert("Food Name is required");
            return;
        }

        if (!/^[A-Za-z\s]+$/.test(food.name)) {
            alert("Food Name should contain only letters");
            return;
        }

        if (!food.category) {
            alert("Please select a category");
            return;
        }

        if (!food.price) {
            alert("Price is required");
            return;
        }

        if (isNaN(Number(food.price))) {
            alert("Price must be a valid number");
            return;
        }

        if (Number(food.price) <= 0) {
            alert("Price must be greater than 0");
            return;
        }

        if (!food.quantity) {
            alert("Quantity is required");
            return;
        }

        if (isNaN(Number(food.quantity))) {
            alert("Quantity must be a valid number");
            return;
        }

        if (Number(food.quantity) <= 0) {
            alert("Quantity must be greater than 0");
            return;
        }

        try {
            await axios.put(
                `http://localhost:5000/api/fooditem/${id}`,
                food
            );

            alert("Food Updated Successfully");

            navigate("/foods");
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="max-w-3xl mx-auto p-4 md:p-6">

            <h1 className="text-2xl font-bold mb-6">
                Edit Food
            </h1>

            <Input
                type="text"
                placeholder="Food Name"
                className="h-11 mb-4"
                value={food.name}
                onChange={(e) =>
                    setFood({
                        ...food,
                        name: e.target.value,
                    })
                }
            />

            <Select
                value={food.category}
                onValueChange={(value) =>
                    setFood({
                        ...food,
                        category: value,
                    })
                }
            >
                <SelectTrigger className="w-full h-11 mb-4">
                    <SelectValue placeholder="Select Category" />
                </SelectTrigger>

                <SelectContent>
                    <SelectItem value="Fast Food">Fast Food</SelectItem>
                    <SelectItem value="Dessert">Dessert</SelectItem>
                    <SelectItem value="Cold Drink">Cold Drink</SelectItem>
                    <SelectItem value="Veg">Veg</SelectItem>
                    <SelectItem value="Non-Veg">Non-Veg</SelectItem>
                    <SelectItem value="Snacks">Snacks</SelectItem>
                </SelectContent>
            </Select>

            <Input
                type="number"
                min="1"
                placeholder="Price"
                className="h-11 mb-4"
                value={food.price}
                onChange={(e) =>
                    setFood({
                        ...food,
                        price: e.target.value,
                    })
                }
            />

            <Input
                type="number"
                min="1"
                placeholder="Quantity"
                className="h-11 mb-6"
                value={food.quantity}
                onChange={(e) =>
                    setFood({
                        ...food,
                        quantity: e.target.value,
                    })
                }
            />

            <Button className="h-9 bg-slate-600 text-white hover:bg-slate-700" onClick={updateFood}>
                Update Food
            </Button>

        </div>
    );
}