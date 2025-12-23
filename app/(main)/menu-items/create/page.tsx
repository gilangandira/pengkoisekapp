"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "sonner"
import { Plus, Trash } from "lucide-react"

interface Inventory {
    id: number
    name: string
    unit: string
}

interface RecipeItem {
    inventory_id: string
    quantity_needed: string
}



export default function CreateMenuItemPage() {
    const router = useRouter()

    const [inventories, setInventories] = useState<Inventory[]>([])
    const [formData, setFormData] = useState({
        name: "",
        price: "",
        description: "",
    })
    const [image, setImage] = useState<File | null>(null)
    const [recipes, setRecipes] = useState<RecipeItem[]>([])

    const getToken = () => {
        if (typeof document !== 'undefined') {
            return document.cookie.split('; ').find(row => row.startsWith('token='))?.split('=')[1]
        }
        return null
    }

    useEffect(() => {
        const fetchInventories = async () => {
            const token = getToken()
            try {
                const response = await fetch("http://localhost:8000/api/inventories?per_page=100", {
                    headers: {
                        "Authorization": `Bearer ${token}`,
                        "Accept": "application/json"
                    }
                })
                const result = await response.json()
                setInventories(result.data || result)
            } catch (error) {
                console.error("Failed to fetch inventories", error)
                toast.error("Failed to load inventory list")
            }
        }
        fetchInventories()
    }, [])

    const addRecipeRow = () => {
        setRecipes([...recipes, { inventory_id: "", quantity_needed: "1" }])
    }

    const removeRecipeRow = (index: number) => {
        const newRecipes = [...recipes]
        newRecipes.splice(index, 1)
        setRecipes(newRecipes)
    }

    const updateRecipeRow = (index: number, field: keyof RecipeItem, value: string) => {
        const newRecipes = [...recipes]
        newRecipes[index][field] = value
        setRecipes(newRecipes)
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        try {
            const token = getToken()
            const formDataPayload = new FormData()
            formDataPayload.append("name", formData.name)
            formDataPayload.append("price", formData.price)
            formDataPayload.append("description", formData.description)
            if (image) {
                formDataPayload.append("image", image)
            }

            // Append recipes
            recipes.forEach((recipe, index) => {
                if (recipe.inventory_id && recipe.quantity_needed) {
                    formDataPayload.append(`recipes[${index}][inventory_id]`, recipe.inventory_id)
                    formDataPayload.append(`recipes[${index}][quantity_needed]`, recipe.quantity_needed)
                }
            })

            const response = await fetch("http://localhost:8000/api/menu-items", {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Accept": "application/json"
                },
                body: formDataPayload,
            })

            if (!response.ok) {
                const errorData = await response.json()
                throw new Error(errorData.message || "Failed to create menu item")
            }

            toast.success("Menu item created successfully")
            router.push("/menu-items")
        } catch (error: any) {
            console.error(error)
            toast.error(error.message || "Something went wrong")
        }
    }

    return (
        <div className="container mx-auto max-w-2xl py-10">
            <h1 className="text-3xl font-bold mb-6">Create Menu Item</h1>
            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input
                        id="name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="price">Price</Label>
                    <Input
                        id="price"
                        type="number"
                        required
                        value={formData.price}
                        onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="image">Image (Optional)</Label>
                    <Input
                        id="image"
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                            if (e.target.files && e.target.files[0]) {
                                setImage(e.target.files[0])
                            }
                        }}
                    />
                </div>

                <div className="space-y-4 border p-4 rounded-md">
                    <div className="flex justify-between items-center">
                        <Label>Ingredients (Linked Inventory)</Label>
                        <Button type="button" size="sm" variant="outline" onClick={addRecipeRow}>
                            <Plus className="h-4 w-4 mr-2" /> Add Ingredient
                        </Button>
                    </div>

                    {recipes.length === 0 && (
                        <p className="text-sm text-muted-foreground italic">No ingredients linked. This item will not deduct stock automatically.</p>
                    )}

                    {recipes.map((recipe, index) => (
                        <div key={index} className="flex gap-4 items-end">
                            <div className="flex-1 space-y-2">
                                <Label className="text-xs">Inventory Item</Label>
                                <Select
                                    value={recipe.inventory_id}
                                    onValueChange={(value) => updateRecipeRow(index, "inventory_id", value)}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select item" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {inventories.map((inv) => (
                                            <SelectItem key={inv.id} value={inv.id.toString()}>
                                                {inv.name} ({inv.unit})
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="w-24 space-y-2">
                                <Label className="text-xs">Qty Needed</Label>
                                <Input
                                    type="number"
                                    min="1"
                                    value={recipe.quantity_needed}
                                    onChange={(e) => updateRecipeRow(index, "quantity_needed", e.target.value)}
                                />
                            </div>
                            <Button
                                type="button"
                                variant="destructive"
                                size="icon"
                                onClick={() => removeRecipeRow(index)}
                            >
                                <Trash className="h-4 w-4" />
                            </Button>
                        </div>
                    ))}
                </div>

                <div className="space-y-2">
                    <Label htmlFor="description">Description (Optional)</Label>
                    <Textarea
                        id="description"
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    />
                </div>

                <div className="flex justify-end gap-4">
                    <Button type="button" variant="outline" onClick={() => router.back()}>
                        Cancel
                    </Button>
                    <Button type="submit">Create Item</Button>
                </div>
            </form>
        </div>
    )
}
