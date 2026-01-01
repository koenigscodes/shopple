import FeaturedProducts from "./featured-products.components";

const Hero = () => {
  const Products = [
    {id:1, name: "iPhone X", Price: 250000, imageUrl:'/img/iPhone-X.png'},
    {id:2, name: "iPhone Xr", Price: 270000, imageUrl:'/img/iPhone_XR.png'},
    {id:3, name: "iPhone Xs", Price: 285000, imageUrl:'/img/iPhone-XS.png', featured:true},
    {id:4, name: "iPhone Xs Max", Price: 290000, imageUrl:'/img/iPhone-XS-Max.png'},
    {id:5, name: "iPhone 11", Price: 300000, imageUrl:'/img/iPhone-11.png'},
    {id:6, name: "iPhone 11 Pro", Price: 320000, imageUrl:'/img/iPhone-11-Pro.png', featured:true},
    {id:7, name: "iPhone 11 Pro Max", Price: 350000, imageUrl:'/img/iPhone-XS-Max.png'},
    {id:8, name: "iPhone 12", Price: 340000, imageUrl:'/img/iPhone-12.png'},
    {id:9, name: "iPhone 12 Pro", Price: 360500, imageUrl:'/img/iPhone-12-Pro.png'},
    {id:10, name: "iPhone 12 Pro Max", Price: 380000, imageUrl:'/img/iPhone-12-Pro-Max.png'},
    {id:11, name: "iPhone 13", Price: 410000, imageUrl:'/img/iPhone-13.png'},
    {id:12, name: "iPhone 13 Pro", Price: 450000, imageUrl:'/img/iPhone-13-Pro.png'},
    {id:13, name: "iPhone 13 Pro Max", Price: 500000, imageUrl:'/img/iPhone-13-Pro-Max.png', featured:true},
    {id:14, name: "iPhone 14", Price: 535000, imageUrl:'/img/iPhone-14.png'},
    {id:15, name: "iPhone 14 Pro", Price: 560000, imageUrl:'/img/iPhone-14-Pro.png'},
    {id:16, name: "iPhone 14 Pro Max", Price: 595500, imageUrl:'/img/iPhone-14-Pro-Max.png'},
    {id:17, name: "iPhone 15", Price: 610000, imageUrl:'/img/iPhone-15.png'},
    {id:18, name: "iPhone 15 Pro", Price: 650000, imageUrl:'/img/iPhone-15-Pro.png'},
    {id:19, name: "iPhone 15 Pro Max", Price: 700000, imageUrl:'/img/iPhone-15-Pro-Max.png'},
    {id:20, name: "iPhone 16", Price: 735000, imageUrl:'/img/iPhone-16.png'},
    {id:21, name: "iPhone 16 Pro", Price: 750000, imageUrl:'/img/iPhone-16-Pro.png'},
    {id:22, name: "iPhone 16 Pro Max", Price: 785500, imageUrl:'/img/iPhone-16-Pro-Max.png'},
    {id:23, name: "iPhone 16 Plus", Price: 765000, imageUrl:'/img/iPhone-16-Plus.png', featured:true},
    {id:24, name: "iPhone 17", Price: 800000, imageUrl:'/img/iPhone-17.png'},
    {id:25, name: "iPhone 17 Pro", Price: 850000, imageUrl:'/img/iPhone-17-Pro.png', featured:true},
    {id:26, name: "iPhone 17 Pro Max", Price: 905000, imageUrl:'/img/iPhone-17-Pro-Max.png'},
    {id:27, name: "iPhone 17 Air", Price: 835000, imageUrl:'/img/iPhone-17-Air.png', featured:true},  
  ];

  return (
    <>
      <div className="relative flex bg-[url('/img/Bg-1.jpg')] bg-no-repeat bg-cover bg-center justify-center items-center w-full h-80 rounded-b-4xl">
      <div className="absolute left-0 right-0 top-0 bg-black opacity-50 w-full h-80 z-10 rounded-b-4xl" />
        <div className="flex-col justify-center items-center z-30 text-white font-bold text-wrap">
          <h1 className="text-5xl underline md:text-7xl mb-1">
            Shopple 
          </h1>
          <p className="text-xs md:text-sm mb-5">Own Your <span className="text-amber-500">Apple</span></p>
          <p className="md:text-4xl">Find The Product That Suits You</p>
        </div>
      </div>
      <FeaturedProducts Products={Products} />
    </>
    
  )
};

export default Hero;