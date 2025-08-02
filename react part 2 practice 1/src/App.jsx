
import Product from "./Product"
function App() {
 
  return (
    <>
      <Product Name1="PHONE" cost={20000} features={["durable", "hi-tech", "nice"]} location={{branch:"Vasai",area:"shastri nagar"}}/>
      <Product Name1="Laptop" cost={50000} features={["durable", "hi-tech", "nice"]} location={{branch:"Borivali",area:"IC COLONY"}} />
      <Product Name1="AC" cost={35000} features={["durable", "hi-tech", "nice"]} location={{branch:"Vile Parle",area:"agarwal nagar"}} />

    </>
  )
}

export default App
