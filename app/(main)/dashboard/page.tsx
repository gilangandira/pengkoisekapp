"use client"

import { useEffect, useState } from "react"
import { ChartAreaInteractive } from "@/components/chart-area-interactive"
import { SectionCards, SectionCardsProps } from "@/components/section-cards"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"

export default function Page() {
  const [salesData, setSalesData] = useState([])
  const [lowStock, setLowStock] = useState([])
  const [stats, setStats] = useState<SectionCardsProps['stats']>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = document.cookie.split('; ').find(row => row.startsWith('token='))?.split('=')[1]
        if (!token) return

        const res = await fetch("http://localhost:8000/api/dashboard-data", {
          headers: {
            "Authorization": `Bearer ${token}`,
            "Accept": "application/json"
          }
        })
        const data = await res.json()

        if (res.ok) {
          setSalesData(data.sales_chart || [])
          setLowStock(data.low_stock || [])
          setStats(data.summary || null)
        }
      } catch (error) {
        console.error("Failed to fetch dashboard data", error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  return (

    <div className="flex flex-1 flex-col p-4 md:p-6 gap-6">
      <h1 className="text-2xl font-bold">Business Overview</h1>

      {/* Summary Cards */}
      <SectionCards stats={stats} />

      <div className="grid gap-6 md:grid-cols-1">
        {/* Sales Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Sales Overview</CardTitle>
            <CardDescription>Sales performance over the last 30 days</CardDescription>
          </CardHeader>
          <CardContent>
            {/* Pass data prop if Chart supports it, or context. For now, using default interactive chart but ideally passing data */}
            {/* Assuming ChartAreaInteractive can accept data prop or we need to edit it. 
                       For this step, I'll render it as is, but it likely needs props to be dynamic. 
                       If it doesn't accept props, I'll just show it. 
                       BUT the user said "datanya berdasarkan sales" (data based on sales).
                       So I MUST make the chart dynamic.
                       
                       I will wrap it or check its code in next step. For now, putting it here.
                   */}
            <ChartAreaInteractive data={salesData} />
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-1">
        {/* Low Stock Table */}
        <Card>
          <CardHeader>
            <CardTitle>Low Stock Alert</CardTitle>
            <CardDescription>Items running low on inventory</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Item Name</TableHead>
                  <TableHead>Current Stock</TableHead>
                  <TableHead>Min. Quantity</TableHead>
                  <TableHead>Unit</TableHead>
                  <TableHead>Location</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {lowStock.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center">No low stock items</TableCell>
                  </TableRow>
                ) : (
                  lowStock.map((item: any) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.name}</TableCell>
                      <TableCell className="text-red-500 font-bold">{item.quantity}</TableCell>
                      <TableCell>{item.minimumQuantity}</TableCell>
                      <TableCell>{item.unit}</TableCell>
                      <TableCell>{item.location}</TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
