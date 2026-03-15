export async function getCoins(){
const url="https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=50&page=1&sparkline=false"
const res=await fetch(url)
return await res.json()
}

export async function getChart(id){
const url=`https://api.coingecko.com/api/v3/coins/${id}/market_chart?vs_currency=usd&days=7`
const res=await fetch(url)
return await res.json()
}