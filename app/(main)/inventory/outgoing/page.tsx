"use client"

import { useEffect, useState } from "react"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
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
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"

interface OutgoingItem {
    id: number
    inventoryId: number
    quantity: number
    type: 'usage' | 'waste' | 'sale'
    usedFor: string
    createdAt: string
    inventory?: {
        name: string
        unit: string
    }
}

interface Inventory {
    id: number
    name: string
    unit: string
}

export default function OutgoingPage() {
    const [data, setData] = useState<OutgoingItem[]>([])
    const [inventories, setInventories] = useState<Inventory[]>([])
    const [loading, setLoading] = useState(true)
    const [open, setOpen] = useState(false) // For dialog

    const [formData, setFormData] = useState({
        inventoryId: "",
        quantity: "",
        type: "usage",
        usedFor: "",
    })

    const getToken = () => {
        if (typeof document !== 'undefined') {
            return document.cookie.split('; ').find(row => row.startsWith('token='))?.split('=')[1]
        }
        return null
    }

    const fetchData = async () => {
        const token = getToken()
        const headers = {
            "Authorization": `Bearer ${token}`,
            "Accept": "application/json"
        }
        try {
            const [outRes, invRes] = await Promise.all([
                fetch("http://localhost:8000/api/outgoing-items?per_page=100", { headers }), // Fetch logs
                fetch("http://localhost:8000/api/inventories?per_page=100", { headers })
            ])

            const outData = await outRes.json()
            const invData = await invRes.json()

            // Sort by date desc (if API doesn't)
            const sortedData = (outData.data || outData).sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
            setData(sortedData)
            setInventories(invData.data || invData)

        } catch (error) {
            console.error(error)
            toast.error("Failed to load data")
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchData()
    }, [])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        const token = getToken()
        try {
            const response = await fetch("http://localhost:8000/api/outgoing-items", {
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
                throw new Error(errorData.message || "Failed to record stock out")
            }

            toast.success("Stock out recorded")
            setOpen(false)
            fetchData() // Refresh list
        } catch (error: any) {
            toast.error(error.message)
        }
    }

    if (loading) return <div className="p-8">Loading...</div>

    return (
        <div className="container mx-auto py-10">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Stock Out Logs (Usage/Sales)</h1>
                <Dialog open={open} onOpenChange={setOpen}>
                    <DialogTrigger asChild>
                        <Button>Record Manual Usage/Waste</Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Record Stock Out</DialogTitle>
                        </DialogHeader>
                        <form onSubmit={handleSubmit} className="space-y-4">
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
                                <Label>Type</Label>
                                <Select
                                    value={formData.type}
                                    onValueChange={(value) => setFormData({ ...formData, type: value })}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select type" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="usage">Internal Usage</SelectItem>
                                        <SelectItem value="waste">Waste/Spoiled</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label>Quantity</Label>
                                <Input
                                    type="number"
                                    min="0"
                                    step="any"
                                    required
                                    value={formData.quantity}
                                    onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Reason / Note</Label>
                                <Input
                                    required
                                    value={formData.usedFor}
                                    placeholder="e.g. Broken packaging"
                                    onChange={(e) => setFormData({ ...formData, usedFor: e.target.value })}
                                />
                            </div>
                            <Button type="submit" className="w-full">Submit</Button>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>

            <div className="rounded-md border">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Date</TableHead>
                            <TableHead>Type</TableHead>
                            <TableHead>Item</TableHead>
                            <TableHead>Quantity</TableHead>
                            <TableHead>Note / Ref</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {data.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={5} className="text-center">No logs found</TableCell>
                            </TableRow>
                        ) : (
                            data.map((item) => (
                                <TableRow key={item.id}>
                                    <TableCell>{format(new Date(item.createdAt), "dd/MM/yyyy HH:mm")}</TableCell>
                                    <TableCell className="capitalize font-medium">
                                        {item.type}
                                    </TableCell>
                                    <TableCell>{item.inventory?.name}</TableCell>
                                    <TableCell>
                                        {item.quantity} {item.inventory?.unit}
                                    </TableCell>
                                    <TableCell>{item.usedFor}</TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}
