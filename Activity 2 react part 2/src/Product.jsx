import './Product.css'
import Blue from "./Blue"
import Price from "./Price"
function Product(){
    return(
   <div className="mainBox">
    <div className="box1">
<Blue title="Logitech MX MASTER 3S" description1="8000 DPI" description2="5 programmable buttons"/>
<Price oldPrice="12,495" newPrice={8999}/>
</div>
<div className="box2">
<Blue title="Logitech MX MASTER 3S" description1="8000 DPI" description2="5 programmable buttons"/>
<Price oldPrice="12,495" newPrice={8999}/>
</div>
<div className="box3">

<Blue title="Logitech MX MASTER 3S" description1="8000 DPI" description2="5 programmable buttons"/>
<Price oldPrice="12,495" newPrice={8999}/>
</div>
</div>
    )
}
export default Product