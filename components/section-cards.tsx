

import {
  IconTrendingUp,
  IconCurrencyDollar,
  IconReceipt,
  IconPackage,
  IconAlertTriangle
} from "@tabler/icons-react"

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent
} from "@/components/ui/card"

export interface SectionCardsProps {
  stats: {
    total_revenue: number
    transactions_count: number
    items_sold: number
    low_stock_count: number
  } | null
}

export function SectionCards({ stats }: SectionCardsProps) {
  if (!stats) return null;

  const formatter = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  });

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-4">
      {/* Revenue Card */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Revenue (This Month)</CardTitle>
          <IconCurrencyDollar className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{formatter.format(stats.total_revenue)}</div>
          <p className="text-xs text-muted-foreground">
            Income from sales starting this month
          </p>
        </CardContent>
      </Card>

      {/* Transactions Card */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Transactions</CardTitle>
          <IconReceipt className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.transactions_count}</div>
          <p className="text-xs text-muted-foreground">
            Total sales transactions this month
          </p>
        </CardContent>
      </Card>

      {/* Items Sold Card */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Items Sold</CardTitle>
          <IconPackage className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.items_sold}</div>
          <p className="text-xs text-muted-foreground">
            Total quantity of products sold
          </p>
        </CardContent>
      </Card>

      {/* Low Stock Card */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Low Stock Alerts</CardTitle>
          <IconAlertTriangle className="h-4 w-4 text-red-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-red-500">{stats.low_stock_count}</div>
          <p className="text-xs text-muted-foreground">
            Items below minimum quantity
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
