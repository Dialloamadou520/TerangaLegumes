import { useState, useEffect } from 'react'
import { 
  TrendingUp, 
  ShoppingCart, 
  Users, 
  Package, 
  DollarSign,
  ArrowUp,
  ArrowDown
} from 'lucide-react'

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalRevenue: 0,
    totalOrders: 0,
    totalCustomers: 0,
    totalProducts: 0,
    revenueGrowth: 0,
    ordersGrowth: 0,
    customersGrowth: 0,
    averageOrderValue: 0,
    conversionRate: 0,
    cartAbandonmentRate: 0
  })

  const [topProducts, setTopProducts] = useState([])
  const [recentOrders, setRecentOrders] = useState([])
  const [deliveryZones, setDeliveryZones] = useState([])

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    setStats({
      totalRevenue: 2450000,
      totalOrders: 156,
      totalCustomers: 89,
      totalProducts: 12,
      revenueGrowth: 12.5,
      ordersGrowth: 8.3,
      customersGrowth: 15.2,
      averageOrderValue: 15705,
      conversionRate: 3.2,
      cartAbandonmentRate: 68.5
    })

    setTopProducts([
      { id: 1, name: 'Tomatoes', sales: 45, revenue: 67500 },
      { id: 2, name: 'Carrots', sales: 38, revenue: 45600 },
      { id: 3, name: 'Onions', sales: 52, revenue: 41600 },
      { id: 4, name: 'Potatoes', sales: 41, revenue: 41000 },
      { id: 5, name: 'Green salad', sales: 35, revenue: 17500 }
    ])

    setRecentOrders([
      { id: 1, customer: 'Amadou Diallo', total: 25000, status: 'delivered', date: '2024-12-30' },
      { id: 2, customer: 'Fatou Sall', total: 18500, status: 'processing', date: '2024-12-30' },
      { id: 3, customer: 'Moussa Kane', total: 32000, status: 'pending', date: '2024-12-29' },
      { id: 4, customer: 'Aissatou Ndiaye', total: 15000, status: 'delivered', date: '2024-12-29' },
      { id: 5, customer: 'Ibrahima Fall', total: 21500, status: 'confirmed', date: '2024-12-28' }
    ])

    setDeliveryZones([
      { zone: 'Dakar Plateau', orders: 45, percentage: 28.8 },
      { zone: 'Almadies', orders: 32, percentage: 20.5 },
      { zone: 'Ouakam', orders: 28, percentage: 17.9 },
      { zone: 'Mermoz', orders: 25, percentage: 16.0 },
      { zone: 'Autres', orders: 26, percentage: 16.8 }
    ])
  }

  const StatCard = ({ title, value, icon: Icon, growth, format = 'number' }) => {
    const isPositive = growth >= 0
    const formattedValue = format === 'currency' 
      ? `${value.toLocaleString()} FCFA`
      : format === 'percentage'
      ? `${value}%`
      : value.toLocaleString()

    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="p-3 bg-primary-100 rounded-lg">
            <Icon className="h-6 w-6 text-primary-600" />
          </div>
          {growth !== undefined && (
            <div className={`flex items-center space-x-1 text-sm font-semibold ${
              isPositive ? 'text-green-600' : 'text-red-600'
            }`}>
              {isPositive ? <ArrowUp className="h-4 w-4" /> : <ArrowDown className="h-4 w-4" />}
              <span>{Math.abs(growth)}%</span>
            </div>
          )}
        </div>
        <h3 className="text-gray-600 text-sm font-medium mb-1">{title}</h3>
        <p className="text-2xl font-bold text-gray-900">{formattedValue}</p>
      </div>
    )
  }

  const getStatusBadge = (status) => {
    const styles = {
      pending: 'bg-yellow-100 text-yellow-800',
      confirmed: 'bg-blue-100 text-blue-800',
      processing: 'bg-purple-100 text-purple-800',
      delivered: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800'
    }
    
    const labels = {
      pending: 'Pending',
      confirmed: 'Confirmed',
      processing: 'Processing',
      delivered: 'Delivered',
      cancelled: 'Cancelled'
    }

    return (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${styles[status]}`}>
        {labels[status]}
      </span>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-primary-600 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold">Administrator Dashboard</h1>
          <p className="text-primary-100 mt-2">Overview of your activity</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Revenue"
            value={stats.totalRevenue}
            icon={DollarSign}
            growth={stats.revenueGrowth}
            format="currency"
          />
          <StatCard
            title="Orders"
            value={stats.totalOrders}
            icon={ShoppingCart}
            growth={stats.ordersGrowth}
          />
          <StatCard
            title="Customers"
            value={stats.totalCustomers}
            icon={Users}
            growth={stats.customersGrowth}
          />
          <StatCard
            title="Products"
            value={stats.totalProducts}
            icon={Package}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Average Cart</h3>
              <TrendingUp className="h-5 w-5 text-primary-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900">
              {stats.averageOrderValue.toLocaleString()} FCFA
            </p>
            <p className="text-sm text-gray-500 mt-2">Per order</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Conversion Rate</h3>
              <TrendingUp className="h-5 w-5 text-green-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900">{stats.conversionRate}%</p>
            <p className="text-sm text-gray-500 mt-2">Visitors → Customers</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Cart Abandonment</h3>
              <TrendingUp className="h-5 w-5 text-red-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900">{stats.cartAbandonmentRate}%</p>
            <p className="text-sm text-gray-500 mt-2">To optimize</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Best Selling Products
            </h3>
            <div className="space-y-4">
              {topProducts.map((product, index) => (
                <div key={product.id} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center justify-center w-8 h-8 bg-primary-100 text-primary-600 rounded-full font-semibold">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{product.name}</p>
                      <p className="text-sm text-gray-500">{product.sales} sales</p>
                    </div>
                  </div>
                  <p className="font-semibold text-gray-900">
                    {product.revenue.toLocaleString()} FCFA
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Popular Delivery Zones
            </h3>
            <div className="space-y-4">
              {deliveryZones.map((zone) => (
                <div key={zone.zone}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-900">{zone.zone}</span>
                    <span className="text-sm text-gray-600">
                      {zone.orders} orders ({zone.percentage}%)
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-primary-600 h-2 rounded-full"
                      style={{ width: `${zone.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Recent Orders
          </h3>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    ID
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Customer
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Amount
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      #{order.id}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {order.customer}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {order.total.toLocaleString()} FCFA
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getStatusBadge(order.status)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(order.date).toLocaleDateString('fr-FR')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
