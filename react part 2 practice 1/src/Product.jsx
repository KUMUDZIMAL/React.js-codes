import'./Product.css'

function Product({Name1,cost,features,location}){
    let isDiscount=cost>30000?<p>DISCOUNT 10%</p>:null    
    let background={backgroundColor:cost>30000?"yellow":""}

    // let styles={backgroundColor:"yellow"}
    const featuresList = features.map((feature) => (
        <li>{feature}</li>
      ));
    
return(
    <div className="mainBox">
    <div className='Product' style= {background}>
     
<h1>{Name1}</h1>
{console.log(Name1,cost)}
<h3>{cost}</h3>
{isDiscount}
<ul>{featuresList}</ul>
<h4>{location.branch}</h4>
<h4>{location.area}</h4>
</div>
</div>
)

}
export default Product