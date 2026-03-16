import {getCoins,getChart} from "./api.js"

const results=document.getElementById("results")
const spinner=document.getElementById("spinner")
const chartContainer=document.getElementById("chartContainer")
const search=document.getElementById("search")
let coins=[]
let chart=null

async function init(){
spinner.style.display="block"
coins=await getCoins()
spinner.style.display="none"
showCoins(coins)
loadFav()
}

// Show Coins Grid
function showCoins(data){
results.innerHTML=""
data.forEach(c=>{
const div=document.createElement("div")
div.className="coin"
div.innerHTML=`
<img src="${c.image}" alt="${c.name}">
<h3>${c.name}</h3>
<p>$${c.current_price}</p>
<p>24h: ${(c.price_change_percentage_24h || 0).toFixed(2)}%</p>
<button class="fav-btn" onclick="addFav('${c.id}','${c.name}',event)">★</button>
`
div.onclick=()=>showChart(c.id)
results.appendChild(div)
})
}

// Search
search.addEventListener("input",e=>{
const val=e.target.value.toLowerCase()
const filtered=coins.filter(c=>c.name.toLowerCase().includes(val))
showCoins(filtered)
})

// Dark Mode
document.getElementById("darkToggle").onclick=function(){
document.body.classList.toggle("dark")
}

// Favorites
window.addFav=function(id,name,event){
event.stopPropagation() // prevent card click
let fav=JSON.parse(localStorage.getItem("fav"))||[]
if(!fav.some(f=>f.id===id)){
fav.push({id,name})
localStorage.setItem("fav",JSON.stringify(fav))
loadFav()
alert(name+" added to favorites ⭐")
}
}

function loadFav(){
const favList=document.getElementById("favList")
favList.innerHTML=""
const fav=JSON.parse(localStorage.getItem("fav"))||[]
fav.forEach(c=>{
const li=document.createElement("li")
li.textContent=c.name
favList.appendChild(li)
})
}

// Show Chart
window.showChart=async function(id){
chartContainer.style.display="block"
const data=await getChart(id)
const prices=data.prices.map(p=>p[1])
const labels=data.prices.map(p=>new Date(p[0]).toLocaleDateString())
const ctx=document.getElementById("priceChart").getContext("2d")
const gradient=ctx.createLinearGradient(0,0,0,400)
gradient.addColorStop(0,"rgba(79,70,229,0.4)")
gradient.addColorStop(1,"rgba(79,70,229,0)")
if(chart) chart.destroy()
chart=new Chart(ctx,{
type:"line",
data:{labels,datasets:[{label:"Price",data:prices,borderColor:"#4f46e5",backgroundColor:gradient,fill:true,tension:0.4,pointRadius:3,pointHoverRadius:6}]},
options:{responsive:true,plugins:{legend:{display:true,labels:{color:"#111"}}},scales:{x:{ticks:{color:"#111"}},y:{ticks:{color:"#111"}}}}
})
}

init()