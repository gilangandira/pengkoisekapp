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
import { toast } from "sonner"
import { format } from "date-fns"

interface Sale {
    id: number
    menuItemId: number
    quantity: number
    totalPrice: number
    soldAt: string
    menu_item?: {
        name: string
    }
}

export default function SalesPage() {
    const [sales, setSales] = useState<Sale[]>([])
    const [loading, setLoading] = useState(true)

    const getToken = () => {
        if (typeof document !== 'undefined') {
            return document.cookie.split('; ').find(row => row.startsWith('token='))?.split('=')[1]
        }
        return null
    }

    useEffect(() => {
        fetchSales()
    }, [])

    const fetchSales = async () => {
        const token = getToken()
        try {
            const response = await fetch("http://localhost:8000/api/sales", {
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Accept": "application/json"
                }
            })
            const result = await response.json()
            setSales(result.data || result)
        } catch (error) {
            console.error("Failed to fetch sales", error)
            toast.error("Failed to load sales data")
        } finally {
            setLoading(false)
        }
    }

    if (loading) return <div className="p-8">Loading...</div>

    return (
        <div className="container mx-auto py-10">
            <h1 className="text-3xl font-bold mb-6">Sales Transactions</h1>
            <div className="rounded-md border">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>ID</TableHead>
                            <TableHead>Date</TableHead>
                            <TableHead>Menu Item</TableHead>
                            <TableHead>Quantity</TableHead>
                            <TableHead>Total Price</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {sales.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={5} className="text-center">No sales found</TableCell>
                            </TableRow>
                        ) : (
                            sales.map((sale) => (
                                <TableRow key={sale.id}>
                                    <TableCell>{sale.id}</TableCell>
                                    <TableCell>{format(new Date(sale.soldAt), "dd/MM/yyyy HH:mm")}</TableCell>
                                    <TableCell>{sale.menu_item?.name || `Item #${sale.menuItemId}`}</TableCell>
                                    <TableCell>{sale.quantity}</TableCell>
                                    <TableCell>Rp {Number(sale.totalPrice).toLocaleString()}</TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}
