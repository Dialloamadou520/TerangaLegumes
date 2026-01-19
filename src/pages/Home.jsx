import { Link } from 'react-router-dom'
import { Truck, Shield, Leaf, Clock, ArrowRight, Star, Sparkles } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'

export default function Home() {
  const featuredProducts = products.filter(p => p.season).slice(0, 4)

  const features = [
    {
      icon: Leaf,
      title: 'Produits Locaux',
      description: 'Légumes frais cultivés par nos producteurs locaux',
    },
    {
      icon: Truck,
      title: 'Livraison Rapide',
      description: 'Livraison à domicile en moins de 24h',
    },
    {
      icon: Shield,
      title: 'Qualité Garantie',
      description: 'Produits sélectionnés avec soin pour leur fraîcheur',
    },
    {
      icon: Clock,
      title: 'Disponible 7j/7',
      description: 'Commandez à tout moment, nous sommes toujours là',
    },
  ]

  return (
    <div>
      <section className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE0YzMuMzEgMCA2LTIuNjkgNi02cy0yLjY5LTYtNi02LTYgMi42OS02IDYgMi42OSA2IDYgNnptLTEyIDZjMi4yMSAwIDQtMS43OSA0LTRzLTEuNzktNC00LTQtNCAxLjc5LTQgNCAxLjc5IDQgNCA0em0yNCAyNGMzLjMxIDAgNi0yLjY5IDYtNnMtMi42OS02LTYtNi02IDIuNjktNiA2IDIuNjkgNiA2IDZ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-30"></div>
        
        <div className="absolute top-20 right-10 w-72 h-72 bg-teranga-yellow opacity-10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-teranga-red opacity-10 rounded-full blur-3xl"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/20">
                <Sparkles className="h-4 w-4 text-teranga-yellow" />
                <span className="text-xs font-medium">100% Produits Locaux du Sénégal</span>
              </div>

              <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                La fraîcheur du marché,
                <span className="block text-teranga-yellow mt-1">la teranga en plus</span>
              </h1>

              <p className="text-lg md:text-xl text-primary-50 leading-relaxed">
                Découvrez nos légumes frais, cultivés avec passion par nos producteurs locaux et livrés directement à votre porte
              </p>

              <div className="flex items-center space-x-4 text-sm">
                <div className="flex items-center space-x-2">
                  <div className="flex -space-x-2">
                    <div className="w-7 h-7 rounded-full bg-teranga-yellow border-2 border-white flex items-center justify-center text-xs font-bold text-primary-900">A</div>
                    <div className="w-7 h-7 rounded-full bg-teranga-red border-2 border-white flex items-center justify-center text-xs font-bold text-white">F</div>
                    <div className="w-7 h-7 rounded-full bg-primary-400 border-2 border-white flex items-center justify-center text-xs font-bold text-white">M</div>
                  </div>
                  <span className="text-primary-100 text-xs">+500 clients</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 text-teranga-yellow fill-teranga-yellow" />
                  <Star className="h-4 w-4 text-teranga-yellow fill-teranga-yellow" />
                  <Star className="h-4 w-4 text-teranga-yellow fill-teranga-yellow" />
                  <Star className="h-4 w-4 text-teranga-yellow fill-teranga-yellow" />
                  <Star className="h-4 w-4 text-teranga-yellow fill-teranga-yellow" />
                  <span className="ml-1 text-primary-100 text-xs">4.9/5</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Link
                  to="/products"
                  className="group inline-flex items-center justify-center px-6 py-3 bg-white text-primary-600 font-semibold rounded-xl hover:bg-primary-50 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
                >
                  Voir nos produits
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center justify-center px-6 py-3 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-xl hover:bg-white/20 transition-all duration-300 border-2 border-white/30"
                >
                  En savoir plus
                </Link>
              </div>
            </div>

            <div className="hidden lg:block relative">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-teranga-yellow/30 to-teranga-red/30 rounded-2xl blur-xl"></div>
                <div className="relative bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-2xl">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white rounded-xl p-4 shadow-lg transform hover:scale-105 transition-transform">
                      <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center mb-3">
                        <Leaf className="h-5 w-5 text-primary-600" />
                      </div>
                      <h3 className="font-bold text-gray-900 text-sm mb-1">Bio & Frais</h3>
                      <p className="text-xs text-gray-600">Cultivés localement</p>
                    </div>
                    <div className="bg-white rounded-xl p-4 shadow-lg transform hover:scale-105 transition-transform">
                      <div className="w-10 h-10 bg-teranga-yellow/20 rounded-lg flex items-center justify-center mb-3">
                        <Truck className="h-5 w-5 text-teranga-yellow" />
                      </div>
                      <h3 className="font-bold text-gray-900 text-sm mb-1">Livraison 24h</h3>
                      <p className="text-xs text-gray-600">Saint-Louis & région</p>
                    </div>
                    <div className="bg-white rounded-xl p-4 shadow-lg transform hover:scale-105 transition-transform">
                      <div className="w-10 h-10 bg-teranga-red/20 rounded-lg flex items-center justify-center mb-3">
                        <Shield className="h-5 w-5 text-teranga-red" />
                      </div>
                      <h3 className="font-bold text-gray-900 text-sm mb-1">Qualité +</h3>
                      <p className="text-xs text-gray-600">Garantie fraîcheur</p>
                    </div>
                    <div className="bg-white rounded-xl p-4 shadow-lg transform hover:scale-105 transition-transform">
                      <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center mb-3">
                        <Clock className="h-5 w-5 text-primary-600" />
                      </div>
                      <h3 className="font-bold text-gray-900 text-sm mb-1">24/7</h3>
                      <p className="text-xs text-gray-600">Toujours ouvert</p>
                    </div>
                  </div>

                  <div className="mt-4 bg-gradient-to-r from-primary-600 to-primary-700 rounded-xl p-4 text-center">
                    <div className="text-2xl font-bold mb-1">-20%</div>
                    <div className="text-xs text-primary-100">Sur votre première commande</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
          </svg>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 text-primary-600 rounded-full mb-4">
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Produits de Saison
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Découvrez notre sélection de légumes frais de saison, cultivés avec passion par nos producteurs locaux
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center">
            <Link
              to="/products"
              className="inline-flex items-center px-6 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors"
            >
              Voir tous les produits
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-primary-100">Clients satisfaits</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">50+</div>
              <div className="text-primary-100">Producteurs partenaires</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">100%</div>
              <div className="text-primary-100">Produits locaux</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-primary-50 to-primary-100 rounded-2xl p-8 md:p-12">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Prêt à commander ?
              </h2>
              <p className="text-lg text-gray-700 mb-8">
                Rejoignez des centaines de clients qui font confiance à Teranga Légumes pour leurs légumes frais
              </p>
              <Link
                to="/products"
                className="inline-flex items-center px-8 py-4 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors"
              >
                Commander maintenant
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
