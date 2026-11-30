import ProductCard from "./productCard"

export default function TrendingProducts(){
    return(
        <div>
            <h1 className="text-2xl font-bold">Trending Products</h1>
             <ProductCard name="Mac Book Air" price="$999" image="https://picsum.photos/id/1/200/300"/>   
                  <ProductCard name="iPhone 12" price="$999" image="https://picsum.photos/id/2/200/300"/>   
                  <ProductCard name="iPad Pro" price="$999" image="https://picsum.photos/id/3/200/300"/>
                  <ProductCard name="Mac Studio" price="$999" image="https://picsum.photos/id/4/200/300"/> 
        </div>
    )

}