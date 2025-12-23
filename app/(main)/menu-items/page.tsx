"use client"

import { useEffect, useState } from "react"
import { Plus } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { toast } from "sonner"

interface MenuItem {
    id: number
    name: string
    price: number
    description: string
    image_path?: string
    inventory_id: number | null
    inventory?: {
        name: string
        quantity: number
    }
}



export default function MenuItemsPage() {
    const [data, setData] = useState<MenuItem[]>([])
    const [loading, setLoading] = useState(true)
    const [quantity, setQuantity] = useState<{ [key: number]: number }>({})

    const getToken = () => {
        if (typeof document !== 'undefined') {
            return document.cookie.split('; ').find(row => row.startsWith('token='))?.split('=')[1]
        }
        return null
    }

    useEffect(() => {
        fetchMenuItems()
    }, [])

    const fetchMenuItems = async () => {
        const token = getToken()
        try {
            const response = await fetch("http://localhost:8000/api/menu-items", {
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Accept": "application/json"
                }
            })
            const result = await response.json()
            // Handle pagination if needed, taking data
            setData(result.data || result)
        } catch (error) {
            console.error("Failed to fetch menu items", error)
        } finally {
            setLoading(false)
        }
    }

    const handleBuy = async (item: MenuItem) => {
        const qty = quantity[item.id] || 1
        const token = getToken()
        try {
            const response = await fetch("http://localhost:8000/api/sales", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`,
                    "Accept": "application/json"
                },
                body: JSON.stringify({
                    menuItemId: item.id,
                    quantity: qty,
                    totalPrice: Number(item.price) * qty,
                    soldAt: new Date().toISOString(),
                }),
            })

            if (!response.ok) {
                const errorData = await response.json()
                throw new Error(errorData.message || "Failed to purchase")
            }

            toast.success(`Purchased ${qty} x ${item.name}`)

            // Refresh to show updated stock if it was fetched? 
            // Inventory quantity comes from relationships, so we should refresh
            fetchMenuItems()
        } catch (error: any) {
            toast.error(error.message)
        }
    }

    if (loading) return <div>Loading...</div>

    return (
        <div className="container mx-auto py-10">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Menu Items</h1>
                <Link href="/menu-items/create">
                    <Button>
                        <Plus className="mr-2 h-4 w-4" /> Create Menu Item
                    </Button>
                </Link>
            </div>
            <div className="rounded-md border">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Name</TableHead>
                            <TableHead>Price</TableHead>
                            <TableHead>Linked Inventory</TableHead>
                            <TableHead>Current Stock</TableHead>
                            <TableHead>Buy Action</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {data.map((item) => (
                            <TableRow key={item.id}>
                                <TableCell>
                                    <div className="flex items-center gap-3">
                                        <div className="h-10 w-10 bg-muted rounded flex items-center justify-center overflow-hidden">
                                            {item.image_path ? (
                                                // eslint-disable-next-line @next/next/no-img-element
                                                <img src={`http://localhost:8000/storage/${item.image_path}`} alt={item.name} className="h-full w-full object-cover" />
                                            ) : (
                                                <span className="text-xs font-bold">{item.name.charAt(0)}</span>
                                            )}
                                        </div>
                                        <span>{item.name}</span>
                                    </div>
                                </TableCell>
                                <TableCell>Rp {Number(item.price).toLocaleString()}</TableCell>
                                <TableCell>{item.inventory?.name || "None"}</TableCell>
                                <TableCell>{item.inventory?.quantity ?? "N/A"}</TableCell>
                                <TableCell className="flex gap-2 items-center">
                                    <Input
                                        type="number"
                                        min="1"
                                        className="w-20"
                                        value={quantity[item.id] || 1}
                                        onChange={(e) =>
                                            setQuantity({
                                                ...quantity,
                                                [item.id]: parseInt(e.target.value),
                                            })
                                        }
                                    />
                                    <Button size="sm" onClick={() => handleBuy(item)}>
                                        Buy
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}
