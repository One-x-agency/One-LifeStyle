import React from 'react'

function Fashion() {
  const fashionCategories = [
    {
      id: 1,
      title: "Women's Fashion",
      description: "Elegant and trendy clothing for every occasion",
      image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600&h=400&fit=crop&crop=center",
      items: ["Dresses", "Tops", "Bottoms", "Outerwear"],
      color: "from-pink-500 to-rose-600"
    },
    {
      id: 2,
      title: "Men's Fashion",
      description: "Sophisticated and modern menswear collection",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop&crop=center",
      items: ["Shirts", "Pants", "Suits", "Casual Wear"],
      color: "from-blue-500 to-indigo-600"
    },
    {
      id: 3,
      title: "Shoes & Bags",
      description: "Complete your look with our footwear and accessories",
      image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&h=400&fit=crop&crop=center",
      items: ["Sneakers", "Heels", "Handbags", "Backpacks"],
      color: "from-purple-500 to-violet-600"
    },
    {
      id: 4,
      title: "Accessories",
      description: "Add the perfect finishing touches to your outfit",
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=400&fit=crop&crop=center",
      items: ["Jewelry", "Watches", "Sunglasses", "Belts"],
      color: "from-emerald-500 to-teal-600"
    }
  ];

  const featuredItems = [
    {
      id: 1,
      name: "Designer Handbag",
      price: "$299.99",
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=300&fit=crop&crop=center",
      category: "Bags"
    },
    {
      id: 2,
      name: "Luxury Watch",
      price: "$599.99",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop&crop=center",
      category: "Watches"
    },
    {
      id: 3,
      name: "Premium Sneakers",
      price: "$199.99",
      image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=300&h=300&fit=crop&crop=center",
      category: "Shoes"
    },
    {
      id: 4,
      name: "Elegant Dress",
      price: "$149.99",
      image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=300&h=300&fit=crop&crop=center",
      category: "Dresses"
    }
  ];
    
  return ( 
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-gray-50">
      <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-500 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-white mb-6">Fashion Collection</h1>
          <p className="text-xl text-purple-100 max-w-3xl mx-auto">
            Discover the latest trends in fashion, from elegant dresses to stylish accessories. 
            Express your unique style with our curated collection.
          </p>
        </div>
      </div>
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"> 
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Shop by Category</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore our diverse fashion categories designed for every style and occasion
            </p>
          </div>
     <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {fashionCategories.map((category) => (
              <div
                key={category.id}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              > 
                <div className="relative h-80">
                  <img
                    src={category.image}
                    alt={category.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${category.color} opacity-80`}></div>
                  <div className="absolute inset-0 flex flex-col justify-end p-8">
                    <h3 className="text-3xl font-bold text-white mb-3">{category.title}</h3>
                    <p className="text-purple-100 mb-4">{category.description}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {category.items.map((item, index) => (
                        <span
                          key={index}
                          className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm text-white"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                    <button className="bg-white text-gray-900 font-semibold py-3 px-6 rounded-xl hover:bg-gray-100 transition-colors duration-200 w-fit">
                      Shop Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="py-16 bg-gradient-to-r from-gray-100 to-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Items</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Handpicked fashion pieces that define this season's trends
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredItems.map((item) => (
              <div
                key={item.id}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4">           
                    <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium text-gray-700">
                      {item.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors duration-200">
                    {item.name}
                  </h3>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-gray-900">{item.price}</span>
                    <button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold py-2 px-4 rounded-xl transition-all duration-200 transform hover:scale-105">
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Style Guide</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Get inspired by our curated style combinations and fashion tips
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">Mix & Match</h3>
              <p className="text-lg text-gray-600 mb-6">
                Learn how to create stunning outfits by mixing different pieces from our collection. 
                From casual day looks to elegant evening wear, we'll show you how to maximize your wardrobe.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                  <span className="text-gray-700">Color coordination tips</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                  <span className="text-gray-700">Seasonal styling advice</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                  <span className="text-gray-700">Accessory pairing guides</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop&crop=center"
                alt="Style Guide"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Fashion
