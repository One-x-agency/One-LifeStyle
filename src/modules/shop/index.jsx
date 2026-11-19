import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from '../../config/redux/reducers/newSlice'
import { increment } from '../../config/redux/reducers/counterSlice'

function Shop() {
  const products = useSelector(state => state.new.products)
  const loading = useSelector(state => state.new.loading)
  const dispatch = useDispatch()
const [search,setSearch] = useState("")
const [priceRange, setPriceRange] = useState(0)

  console.log(products);
  
  useEffect(() => {
    dispatch(fetchProducts())
  }, [dispatch])
  
const handleSearch = (e) => {
  setSearch(e.target.value)
}

const filteredProducts1 = products?.filter((product) =>
      (product.title?.toLowerCase().includes(search.toLowerCase()) ||
        product.description?.toLowerCase().includes(search.toLowerCase())) &&
      product.price <= (priceRange || 5000)
  )
  .sort((a, b) => a.price - b.price) || []
        
  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-50 via-white to-gray-50 '>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8'>
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Products</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our curated collection of premium products designed for your lifestyle
          </p>
        </div>

        <div className="mb-12">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            <div className="relative max-w-lg w-full">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input type="text" placeholder="Search products..." value={search}onChange={handleSearch}className="w-full pl-12 pr-16 py-4 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-200 shadow-sm hover:shadow-md focus:shadow-lg bg-white text-gray-900 placeholder-gray-500 text-lg"/>
              <button type="button" className="absolute inset-y-0 right-0 px-6 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-r-2xl transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
                Search
              </button>
            </div>
            <div>
  <label>Price up to: ${priceRange}</label>
  <input type="range" min="0" max="5000" value={priceRange} onChange={(e) => setPriceRange(Number(e.target.value))}/>
</div>

            <div className="flex flex-wrap gap-3">
             <button className="px-4 py-2 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors duration-200 text-sm font-medium text-gray-700">
               All Products
              </button>
              <button className="px-4 py-2 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors duration-200 text-sm font-medium text-gray-700">
                Electronics
              </button>
              <button className="px-4 py-2 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors duration-200 text-sm font-medium text-gray-700">
                Fashion
              </button>
              <button className="px-4 py-2 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors duration-200 text-sm font-medium text-gray-700">
                Home & Garden
              </button>
            </div>
          </div>
        </div>
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {[...Array(8)].map((_, index) => (
              <div key={index} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden animate-pulse">
                <div className="aspect-[4/3] bg-gray-200"></div>
                <div className="p-6">
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-3 bg-gray-200 rounded mb-3 w-3/4"></div>
                <div className="h-6 bg-gray-200 rounded mb-4 w-1/2"></div>
                <div className="h-12 bg-gray-200 rounded"></div>
                </div>
              </div>
            ))}
          </div>
        ) :filteredProducts1.length > 0 ? (
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8'>
            {filteredProducts1.map((product, index) => (
              <div
                key={product.id || `product-${index}`}
                className='group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 transform-gpu hover:-translate-y-2 overflow-hidden'
              >
                <div className='aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100'>
                  <img src={product.images?.[0] || product.thumbnail}alt={product.title || 'Product image'}className='h-full w-full object-cover transition-transform duration-500 group-hover:scale-110'onError={(e) => {e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjNmNGY2Ii8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5YTNhZiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPk5vIEltYWdlPC90ZXh0Pjwvc3ZnPg=='
                    }}
                  />
                </div>
                <div className='p-6'>
                  <h3 className='text-lg font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors duration-200'>
                    {product.title}
                  </h3>
                  {product.description && (
                    <p className='text-sm text-gray-600 mb-3 line-clamp-2'>
                      {product.description}
                    </p>
                  )}
                  {product.price && (
                    <div className='flex items-center justify-between mb-4'>
                      <span className='text-2xl font-bold text-gray-900'>${product.price}</span>
                      {product.discountPercentage && (
                        <span className='text-sm text-green-600 font-medium bg-green-50 px-2 py-1 rounded-full'>
                          -{product.discountPercentage}%
                        </span>
                      )}
                    </div>
                  )}
                  <button
                    type='button'
                    className='w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 shadow-lg hover:shadow-xl'
                    onClick={() => dispatch(increment())}
                  >
                    <span className="flex items-center justify-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01" />
                      </svg>
                      Add to Cart
                    </span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="max-w-md mx-auto">
              <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
                <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {search ? 'No Products Found' : 'No Products Available'}
              </h3>
              <p className="text-gray-600">
                {search ? `No products match "${search}". Try a different search term.` : "We're working on adding amazing products for you!"}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Shop
              