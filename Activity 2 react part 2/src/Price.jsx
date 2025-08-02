import './Price.css'
function Price({oldPrice,newPrice}){
let styles={textDecoration:"line-through"}
let styles2={marginLeft:"20px"}
return(
    <div id="mainBox">
<div className="main">
<h5 id="old" style={styles} >{oldPrice}</h5>
<h5 style={styles2}>{newPrice}</h5>
</div>
</div>
)


}
export default Price