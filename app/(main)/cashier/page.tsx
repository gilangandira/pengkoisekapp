"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { IconTrash, IconShoppingCart, IconPlus, IconMinus, IconSearch } from "@tabler/icons-react"
import { Badge } from "@/components/ui/badge"
import { toast } from "sonner"
// I saw sonner.tsx in ui, so likely `sonner` is used or `use-toast`. I will check generic `alert` fallback if not sure.
// Let's use standard alert for error/success for now to be safe or just console.

interface MenuItem {
    id: number
    name: string
    price: number
    description: string
    image_path?: string
}

interface CartItem extends MenuItem {
    qty: number
}

export default function CashierPage() {
    const [products, setProducts] = useState<MenuItem[]>([])
    const [cart, setCart] = useState<CartItem[]>([])
    const [loading, setLoading] = useState(true)
    const [search, setSearch] = useState("")
    const [processing, setProcessing] = useState(false)

    // Fetch Token
    const getToken = () => document.cookie.split('; ').find(row => row.startsWith('token='))?.split('=')[1]

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const token = getToken()
                const res = await fetch("http://localhost:8000/api/menu-items", {
                    headers: {
                        "Authorization": `Bearer ${token}`,
                        "Accept": "application/json"
                    }
                })
                if (res.ok) {
                    const data = await res.json()
                    setProducts(Array.isArray(data) ? data : (data.data || []))
                }
            } catch (error) {
                console.error("Failed to fetch menu items", error)
            } finally {
                setLoading(false)
            }
        }
        fetchProducts()
    }, [])

    const addToCart = (product: MenuItem) => {
        setCart(prev => {
            const existing = prev.find(item => item.id === product.id)
            if (existing) {
                return prev.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item)
            }
            return [...prev, { ...product, qty: 1 }]
        })
    }

    const removeFromCart = (productId: number) => {
        setCart(prev => prev.filter(item => item.id !== productId))
    }

    const updateQty = (productId: number, delta: number) => {
        setCart(prev => {
            return prev.map(item => {
                if (item.id === productId) {
                    const newQty = item.qty + delta
                    return newQty > 0 ? { ...item, qty: newQty } : item
                }
                return item
            })
        })
    }

    const subtotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0)
    const tax = subtotal * 0.11 // 11% tax example
    const total = subtotal + tax

    const handleCheckout = async () => {
        if (cart.length === 0) return
        setProcessing(true)

        try {
            const token = getToken()
            // Process each item as a sale
            // Ideally we'd have a bulk endpoint, but SaleController seems single item oriented in `store`.
            // We will loop.

            let successCount = 0
            const errors = []

            for (const item of cart) {
                const payload = {
                    menuItemId: item.id,
                    quantity: item.qty,
                    totalPrice: item.price * item.qty, // Total for this line item
                    soldAt: new Date().toISOString().split('T')[0] // today YYYY-MM-DD
                }

                const res = await fetch("http://localhost:8000/api/sales", {
                    method: "POST",
                    headers: {
                        "Authorization": `Bearer ${token}`,
                        "Content-Type": "application/json",
                        "Accept": "application/json"
                    },
                    body: JSON.stringify(payload)
                })

                if (res.ok) successCount++
                else errors.push(item.name)
            }

            if (errors.length === 0) {
                toast.success("Transaction successful!")
                setCart([])
            } else {
                toast.error(`Some items failed to process: ${errors.join(', ')}`)
            }

        } catch (error) {
            console.error("Checkout error", error)
            toast.error("An error occurred during checkout.")
        } finally {
            setProcessing(false)
        }
    }

    const filteredProducts = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
    const formatter = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 })

    return (

        <div className="flex flex-1 flex-col h-[calc(100vh-4rem)] bg-muted/20">
            <div className="flex flex-1 h-full overflow-hidden">
                {/* Left Side: Product Grid */}
                <div className="flex-1 flex flex-col p-4 gap-4 h-full overflow-hidden">
                    <div className="flex gap-4 items-center">
                        <div className="relative flex-1">
                            <IconSearch className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                                type="search"
                                placeholder="Search products..."
                                className="pl-8 bg-background"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                    </div>

                    <ScrollArea className="flex-1">
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 pb-4">
                            {loading ? (
                                <div className="col-span-full text-center py-10">Loading products...</div>
                            ) : filteredProducts.length === 0 ? (
                                <div className="col-span-full text-center py-10 text-muted-foreground">No products found</div>
                            ) : (
                                filteredProducts.map(product => (
                                    <Card key={product.id} className="cursor-pointer hover:border-primary transition-colors flex flex-col justify-between" onClick={() => addToCart(product)}>
                                        <CardHeader className="p-4 pb-2">
                                            <div className="aspect-square bg-muted rounded-md mb-2 flex items-center justify-center text-muted-foreground overflow-hidden relative">
                                                {product.image_path ? (
                                                    // eslint-disable-next-line @next/next/no-img-element
                                                    <img
                                                        src={`http://localhost:8000/storage/${product.image_path}`}
                                                        alt={product.name}
                                                        className="w-full h-full object-cover"
                                                        onError={(e) => {
                                                            e.currentTarget.style.display = 'none';
                                                        }}
                                                    />
                                                ) : (
                                                    <span className="text-2xl font-bold">{product.name.charAt(0)}</span>
                                                )}
                                            </div>
                                            <CardTitle className="text-sm font-medium leading-tight line-clamp-2">{product.name}</CardTitle>
                                        </CardHeader>
                                        <CardContent className="p-4 pt-0">
                                            <p className="font-bold text-primary">{formatter.format(product.price)}</p>
                                        </CardContent>
                                    </Card>
                                ))
                            )}
                        </div>
                    </ScrollArea>
                </div>

                {/* Right Side: Cart */}
                <div className="w-[400px] border-l bg-background flex flex-col h-full shadow-xl z-20">
                    <div className="p-4 border-b flex items-center justify-between">
                        <h2 className="font-semibold text-lg flex items-center gap-2">
                            <IconShoppingCart className="h-5 w-5" />
                            Current Order
                        </h2>
                        <Badge variant="secondary">{cart.reduce((a, b) => a + b.qty, 0)} items</Badge>
                    </div>

                    <ScrollArea className="flex-1 p-4">
                        <div className="space-y-4">
                            {cart.length === 0 ? (
                                <div className="text-center py-10 text-muted-foreground">
                                    Cart is empty
                                </div>
                            ) : (
                                cart.map(item => (
                                    <div key={item.id} className="flex gap-4 items-start">
                                        <div className="h-16 w-16 bg-muted rounded-md flex items-center justify-center text-muted-foreground font-bold text-xs shrink-0 overflow-hidden">
                                            {item.image_path ? (
                                                // eslint-disable-next-line @next/next/no-img-element
                                                <img src={`http://localhost:8000/storage/${item.image_path}`} alt={item.name} className="w-full h-full object-cover" />
                                            ) : (
                                                item.name.charAt(0)
                                            )}
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex justify-between items-start mb-1">
                                                <h3 className="font-medium text-sm line-clamp-2">{item.name}</h3>
                                                <button onClick={() => removeFromCart(item.id)} className="text-muted-foreground hover:text-red-500">
                                                    <IconTrash className="h-4 w-4" />
                                                </button>
                                            </div>
                                            <p className="text-xs text-muted-foreground mb-2">{formatter.format(item.price)}</p>
                                            <div className="flex items-center gap-3">
                                                <button onClick={() => updateQty(item.id, -1)} className="h-6 w-6 rounded-full border flex items-center justify-center hover:bg-muted">
                                                    <IconMinus className="h-3 w-3" />
                                                </button>
                                                <span className="text-sm font-medium w-4 text-center">{item.qty}</span>
                                                <button onClick={() => updateQty(item.id, 1)} className="h-6 w-6 rounded-full border flex items-center justify-center hover:bg-muted">
                                                    <IconPlus className="h-3 w-3" />
                                                </button>
                                                <div className="ml-auto font-medium text-sm">
                                                    {formatter.format(item.price * item.qty)}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </ScrollArea>

                    <div className="p-4 border-t bg-muted/10 space-y-4">
                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Subtotal</span>
                                <span>{formatter.format(subtotal)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Tax (11%)</span>
                                <span>{formatter.format(tax)}</span>
                            </div>
                            <Separator />
                            <div className="flex justify-between font-bold text-lg">
                                <span>Total</span>
                                <span>{formatter.format(total)}</span>
                            </div>
                        </div>
                        <Button className="w-full" size="lg" onClick={handleCheckout} disabled={cart.length === 0 || processing}>
                            {processing ? "Processing..." : "Charge " + formatter.format(total)}
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}
