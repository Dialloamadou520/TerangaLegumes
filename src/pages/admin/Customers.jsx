import { useState, useEffect } from 'react'
import { Mail, Phone, MapPin, ShoppingBag } from 'lucide-react'

export default function CustomersAdmin() {
  const [customers, setCustomers] = useState([])

  useEffect(() => {
    fetchCustomers()
  }, [])

  const fetchCustomers = () => {
    setCustomers([
      { 
        id: 1, 
        name: 'Amadou Diallo', 
        email: 'amadou@email.com', 
        phone: '+221 77 123 45 67',
        city: 'Dakar',
        orders: 12,
        totalSpent: 185000,
        lastOrder: '2024-12-30'
      },
      { 
        id: 2, 
        name: 'Fatou Sall', 
        email: 'fatou@email.com', 
        phone: '+221 76 234 56 78',
        city: 'Dakar',
        orders: 8,
        totalSpent: 125000,
        lastOrder: '2024-12-30'
      },
      { 
        id: 3, 
        name: 'Moussa Kane', 
        email: 'moussa@email.com', 
        phone: '+221 78 345 67 89',
        city: 'Thiès',
        orders: 15,
        totalSpent: 245000,
        lastOrder: '2024-12-29'
      },
      { 
        id: 4, 
        name: 'Aissatou Ndiaye', 
        email: 'aissatou@email.com', 
        phone: '+221 77 456 78 90',
        city: 'Dakar',
        orders: 6,
        totalSpent: 95000,
        lastOrder: '2024-12-29'
      },
      { 
        id: 5, 
        name: 'Ibrahima Fall', 
        email: 'ibrahima@email.com', 
        phone: '+221 76 567 89 01',
        city: 'Rufisque',
        orders: 10,
        totalSpent: 165000,
        lastOrder: '2024-12-28'
      },
    ])
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-primary-600 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold">Customer Management</h1>
          <p className="text-primary-100 mt-2">
            {customers.length} registered customers
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {customers.map((customer) => (
            <div key={customer.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center justify-center w-12 h-12 bg-primary-100 text-primary-600 rounded-full font-bold text-lg">
                  {customer.name.charAt(0)}
                </div>
                <span className="text-sm text-gray-500">
                  Customer #{customer.id}
                </span>
              </div>

              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                {customer.name}
              </h3>

              <div className="space-y-2 mb-4">
                <div className="flex items-center text-sm text-gray-600">
                  <Mail className="h-4 w-4 mr-2 text-gray-400" />
                  {customer.email}
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Phone className="h-4 w-4 mr-2 text-gray-400" />
                  {customer.phone}
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <MapPin className="h-4 w-4 mr-2 text-gray-400" />
                  {customer.city}
                </div>
              </div>

              <div className="border-t pt-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="flex items-center text-sm text-gray-500 mb-1">
                      <ShoppingBag className="h-4 w-4 mr-1" />
                      Orders
                    </div>
                    <p className="text-xl font-bold text-gray-900">
                      {customer.orders}
                    </p>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 mb-1">
                      Total spent
                    </div>
                    <p className="text-xl font-bold text-primary-600">
                      {(customer.totalSpent / 1000).toFixed(0)}k
                    </p>
                  </div>
                </div>
                <div className="mt-3 text-xs text-gray-500">
                  Last order: {new Date(customer.lastOrder).toLocaleDateString('en-US')}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
