import './blue.css'
function Blue({title,description1,description2}){
 
    return(
        <div id="mainBox">
        <div id="BOX">
<h3 id="TITLE">{title}</h3>
<ul>
<li>{description1}</li>
<li>{description2}</li>
</ul>
</div>
</div>
    )
}
export default Blue