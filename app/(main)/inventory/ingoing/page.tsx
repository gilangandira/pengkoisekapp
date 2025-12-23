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
import { toast } from "sonner"
import { format } from "date-fns"

interface Inventory {
    id: number
    name: string
    unit: string
}

interface Supplier {
    id: number
    name: string
}

export default function IngoingPage() {
    const router = useRouter()
    const [inventories, setInventories] = useState<Inventory[]>([])
    const [suppliers, setSuppliers] = useState<Supplier[]>([])
    const [formData, setFormData] = useState({
        inventoryId: "",
        supplierId: "",
        quantity: "",
        pricePerUnit: "",
        totalCost: "",
        receivedDate: format(new Date(), "yyyy-MM-dd"), // Default today
    })

    const getToken = () => {
        if (typeof document !== 'undefined') {
            return document.cookie.split('; ').find(row => row.startsWith('token='))?.split('=')[1]
        }
        return null
    }

    useEffect(() => {
        const fetchData = async () => {
            const token = getToken()
            const headers = {
                "Authorization": `Bearer ${token}`,
                "Accept": "application/json"
            }
            try {
                const [invRes, supRes] = await Promise.all([
                    fetch("http://localhost:8000/api/inventories?per_page=100", { headers }),
                    fetch("http://localhost:8000/api/suppliers?per_page=100", { headers })
                ])

                const invData = await invRes.json()
                const supData = await supRes.json()

                setInventories(invData.data || invData)
                setSuppliers(supData.data || supData)

            } catch (error) {
                console.error("Failed to fetch data", error)
                toast.error("Failed to load data")
            }
        }
        fetchData()
    }, [])

    const calculateTotal = (qty: string, price: string) => {
        const q = parseFloat(qty)
        const p = parseFloat(price)
        if (!isNaN(q) && !isNaN(p)) {
            setFormData(prev => ({ ...prev, totalCost: (q * p).toString() }))
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        const token = getToken()

        try {
            const response = await fetch("http://localhost:8000/api/ingoing-items", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`,
                    "Accept": "application/json"
                },
                body: JSON.stringify(formData),
            })

            if (!response.ok) {
                const errorData = await response.json()
                throw new Error(errorData.message || "Failed to add stock")
            }

            toast.success("Stock added successfully")
            router.push("/inventory/data") // Redirect to inventory list
        } catch (error: any) {
            toast.error(error.message)
        }
    }

    return (
        <div className="container mx-auto max-w-2xl py-10">
            <h1 className="text-3xl font-bold mb-6">Restock Inventory (Ingoing)</h1>
            <form onSubmit={handleSubmit} className="space-y-6">

                <div className="space-y-2">
                    <Label>Inventory Item</Label>
                    <Select
                        value={formData.inventoryId}
                        onValueChange={(value) => setFormData({ ...formData, inventoryId: value })}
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

                <div className="space-y-2">
                    <Label>Supplier</Label>
                    <Select
                        value={formData.supplierId}
                        onValueChange={(value) => setFormData({ ...formData, supplierId: value })}
                    >
                        <SelectTrigger>
                            <SelectValue placeholder="Select supplier" />
                        </SelectTrigger>
                        <SelectContent>
                            {suppliers.map((sup) => (
                                <SelectItem key={sup.id} value={sup.id.toString()}>
                                    {sup.name}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label>Quantity</Label>
                        <Input
                            type="number"
                            min="0" // Allow float?
                            step="any"
                            required
                            value={formData.quantity}
                            onChange={(e) => {
                                setFormData({ ...formData, quantity: e.target.value })
                                calculateTotal(e.target.value, formData.pricePerUnit)
                            }}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label>Price Per Unit</Label>
                        <Input
                            type="number"
                            min="0"
                            required
                            value={formData.pricePerUnit}
                            onChange={(e) => {
                                setFormData({ ...formData, pricePerUnit: e.target.value })
                                calculateTotal(formData.quantity, e.target.value)
                            }}
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <Label>Total Cost</Label>
                    <Input
                        type="number"
                        readOnly
                        value={formData.totalCost}
                        className="bg-muted"
                    />
                </div>

                <div className="space-y-2">
                    <Label>Received Date</Label>
                    <Input
                        type="date"
                        required
                        value={formData.receivedDate}
                        onChange={(e) => setFormData({ ...formData, receivedDate: e.target.value })}
                    />
                </div>

                <Button type="submit" className="w-full">Add Stock</Button>
            </form>
        </div>
    )
}
