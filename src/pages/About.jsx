import { Leaf, Users, Heart, TrendingUp } from 'lucide-react'

export default function About() {
  const values = [
    {
      icon: Leaf,
      title: 'Local Agriculture',
      description: 'We exclusively support local farmers and market gardeners in Senegal, promoting our national agriculture.',
    },
    {
      icon: Heart,
      title: 'Quality & Freshness',
      description: 'Each vegetable is carefully selected to guarantee freshness and superior quality for our customers.',
    },
    {
      icon: Users,
      title: 'Teranga',
      description: 'Inspired by Senegalese hospitality, we put people at the heart of our service.',
    },
    {
      icon: TrendingUp,
      title: 'Sustainable Development',
      description: 'We promote responsible consumption and support local economic development.',
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-primary-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About Teranga Légumes</h1>
          <p className="text-xl text-primary-100 max-w-3xl">
            A platform created to facilitate access to local, healthy and quality agricultural products
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
            <div className="space-y-4 text-gray-700 text-lg">
              <p>
                Based in <strong>Saint-Louis</strong>, Teranga Légumes is a platform for selling and delivering fresh vegetables, 
                created to facilitate access to local, healthy and quality agricultural products.
              </p>
              <p>
                Inspired by <strong>Senegalese teranga</strong> (traditional hospitality), 
                our project directly connects local farmers in the region with consumers, 
                while promoting agriculture in Northern Senegal.
              </p>
              <p>
                Thanks to Teranga Légumes, our customers in Saint-Louis and its region can buy fresh vegetables in just a few clicks, 
                choose seasonal products, benefit from fast home delivery, 
                and support local farmers and market gardeners.
              </p>
            </div>
          </div>
          
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=800&h=600&fit=crop"
              alt="Fresh vegetables"
              className="rounded-lg shadow-xl"
            />
          </div>
        </div>

        <div className="bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-2xl p-8 md:p-12 mb-16">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Goal</h2>
            <p className="text-xl text-primary-100">
              Make fresh vegetables accessible to everyone, at fair prices, 
              while promoting local consumption
            </p>
          </div>
        </div>

        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-xl transition-shadow">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 text-primary-600 rounded-full mb-4">
                  <value.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8 md:p-12">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Vision</h2>
            <p className="text-xl text-gray-700 mb-6">
              Become a national reference in the distribution of local agricultural products, 
              combining technology, proximity and trust
            </p>
            <div className="inline-block bg-primary-50 border-l-4 border-primary-600 p-6 text-left">
              <p className="text-2xl font-semibold text-primary-900 italic">
                "Market freshness, with teranga spirit"
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
