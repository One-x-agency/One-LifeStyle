import React, { useEffect } from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { useDispatch, useSelector } from "react-redux";
import { fetchCategories } from "../../config/redux/reducers/newSlice";
import { FaTshirt, FaShoePrints, FaFemale, FaMale, FaHatCowboy } from "react-icons/fa";
function Home() {
  const dispatch = useDispatch();
  const { categories = [] } = useSelector((state) => state.new);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);
    const settings = {
      dots: true,
      infinite: true,
      speed: 500,
      slidesToShow: 3,
      slidesToScroll: 1,
      autoplay: true,
      autoplaySpeed: 1500,
      responsive: [
        {
          breakpoint: 1024,
          settings: {
            slidesToShow: 2,
            slidesToScroll: 1,
          },
        },
        {
          breakpoint: 768,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
          },
        },
      ],
    };
    const settings1 = {
      dots: true,
      infinite: true,
      speed: 500,
      slidesToShow: 1,
      slidesToScroll: 1
    };
  const clothingItems = [
    {
      id: 1,
      title: "Elegant Summer Dress",
      price: "$89.99",
      image:
        "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=500&fit=crop&crop=center",
      category: "Dresses",
    },
    {
      id: 2,
      title: "Classic White Shirt",
      price: "$49.99",
      image:
        "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=500&fit=crop&crop=center",
      category: "Shirts",
    },
    {
      id: 3,
      title: "Trendy Denim Jacket",
      price: "$79.99",
      image:
        "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQ9vgyAL91rSOaPGia-CjlcMO9q6Xl55f7De_VJL8FfdgAvwTKaLgbsz5RpZ0FjrBJvk0fQ8N3YsQgiLQPFS7b7xHFExHPzIT-QlvOIyHmz0a-IsmHIBrfQUOM",
      category: "Jackets",
    },
    {
      id: 4,
      title: "Comfortable Jeans",
      price: "$59.99",
      image:
        "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=500&fit=crop&crop=center",
      category: "Jeans",
    },
    {
      id: 5,
      title: "Stylish Blazer",
      price: "$129.99",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop&crop=center",
      category: "Blazers",
    },
    {
      id: 6,
      title: "Casual T-Shirt",
      price: "$29.99",
      image:
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop&crop=center",
      category: "T-Shirts",
    },
  ];

  const slides = [
    {
      brand: "U.S. Polo Assn.",
      image: "https://images.unsplash.com/photo-1514996937319-344454492b37?q=80&w=1400",
      discount: "Up to 50% off",
      caption: "Classic polo shirts",
    },
    {
      brand: "Levi's",
      image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1400",
      discount: "Flat 40% off",
      caption: "Denim & more",
    },
    {
      brand: "Tommy Hilfiger",
      image: "https://images.unsplash.com/photo-1520975698510-1a4f8b0c6f3e?q=80&w=1400",
      discount: "Extra 20% off",
      caption: "Preppy styles",
    },
    {
      brand: "Wrangler",
      image: "https://images.unsplash.com/photo-1495121605193-b116b5b09b07?q=80&w=1400",
      discount: "Limited time 30% off",
      caption: "Rugged wear",
    },
  ];

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    pauseOnHover: true,
    arrows: true,
  };

  // Default icons (fallback if API doesn't provide icon)
  const defaultIcons = [FaTshirt, FaShoePrints, FaFemale, FaMale, FaHatCowboy];

  return (

    <div className="font-poppins">

<div className="max-w-7xl mx-auto relative pt-[40px]">
        <Slider {...settings}>
          {clothingItems.map((item) => (
            <div key={item.id} className="px-3">
              <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden group">
                <div className="relative overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                     className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium text-gray-700">
                    {item.category}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors duration-200">
                    {item.title}
                  </h3>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-gray-900">
                      {item.price}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
      <div className="slider-container">
      <Slider {...settings}>
        <div>
          <h3>1</h3>
        </div>
        <div>
          <h3>2</h3>
        </div>
        <div>
          <h3>3</h3>
        </div>
        <div>
          <h3>4</h3>
        </div>
        <div>
          <h3>5</h3>
        </div>
        <div>
          <h3>6</h3>
        </div>
      </Slider>
    </div>
      <div className="max-w-6xl mx-auto px-4 py-8">
        <Slider {...sliderSettings}>
          {slides.map((s, idx) => (
            <div
              key={idx}
              className="relative rounded-2xl overflow-hidden shadow-lg"
            >
              <img
                src={s.image}
                alt={s.brand}
                className="w-full h-64 sm:h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/30" />
              <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-10">
                <h3 className="text-white text-3xl font-bold mb-2">{s.brand}</h3>
                <p className="text-white mb-3">{s.caption}</p>
                <button className="bg-white text-black font-semibold px-4 py-2 rounded-md shadow hover:scale-150 transition-transform">
                  {s.discount}
                </button>
              </div>
            </div>
          ))}
        </Slider>
      </div>
      <div className="max-w-6xl mx-auto px-4 py-8">
        <Slider {...sliderSettings}>
          {slides.map((s, idx) => (
            <div
              key={idx}
              className="relative rounded-2xl overflow-hidden shadow-lg"
            >
              <img
                src={s.image}
                alt={s.brand}
                className="w-full h-64 sm:h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/30" />
              <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-10">
                <h3 className="text-white text-3xl font-bold mb-2">{s.brand}</h3>
                <p className="text-white mb-3">{s.caption}</p>
                <button className="bg-white text-black font-semibold px-4 py-2 rounded-md shadow hover:scale-150 transition-transform">
                  {s.discount}
                </button>
              </div>
            </div>
          ))}
        </Slider>
      </div>
      <div className="max-w-6xl mx-auto px-4 py-10">
        <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
          Shop by Category
        </h2>

        {(!categories || categories.length === 0) ? (
          <p className="text-center text-gray-500">Loading categories...</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
            {categories.map((cat, index) => {
              const Icon = defaultIcons[index % defaultIcons.length];
              return (
                <div
                  key={cat.id || index}
                  className="bg-white shadow-md rounded-xl flex flex-col items-center p-5 hover:shadow-xl transition-all duration-300 cursor-pointer group"
                >
                  <div className="text-blue-500 text-5xl mb-3 group-hover:scale-110 transition-transform">
                    <Icon />
                  </div>
                  <p className="text-gray-800 font-medium text-lg text-center">
                    {cat.name || "Category"}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;
