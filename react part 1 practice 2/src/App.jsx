import './App.css'
import Product from './Product';
import ProductList from './ProductList';
function string1(a){
    return (a.toLowerCase())
   
}
function App(){
    let name="KUMUD"

    return(
        <>
        <h1>2*2 = {2*2}</h1>
        <h1>{name}</h1>
        <h1>{string1("Kumud")}</h1>
<ProductList/>
<ProductList/>
        </>
    )

}

export default App