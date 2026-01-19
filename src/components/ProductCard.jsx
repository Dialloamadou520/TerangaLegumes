import { ShoppingCart, Check } from 'lucide-react'
import { useState } from 'react'
import { useCart } from '../context/CartContext'

export default function ProductCard({ product }) {
  const [added, setAdded] = useState(false)
  const { addToCart } = useCart()

  const handleAddToCart = () => {
    addToCart(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <div className="relative h-48 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
        />
        {product.season && (
          <span className="absolute top-2 right-2 bg-teranga-yellow text-gray-900 text-xs font-semibold px-2 py-1 rounded-full">
            De saison
          </span>
        )}
      </div>
      
      <div className="p-4">
        <div className="mb-2">
          <h3 className="text-lg font-semibold text-gray-900">{product.name}</h3>
          <p className="text-sm text-gray-500">{product.category}</p>
        </div>
        
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-primary-600">
              {product.price.toLocaleString()}
            </span>
            <span className="text-sm text-gray-500 ml-1">FCFA/{product.unit}</span>
          </div>
          
          <button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className={`flex items-center space-x-1 px-4 py-2 rounded-lg font-medium transition-all ${
              added
                ? 'bg-green-500 text-white'
                : product.inStock
                ? 'bg-primary-600 text-white hover:bg-primary-700'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            {added ? (
              <>
                <Check className="h-4 w-4" />
                <span>Ajouté</span>
              </>
            ) : (
              <>
                <ShoppingCart className="h-4 w-4" />
                <span>{product.inStock ? 'Ajouter' : 'Rupture'}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
