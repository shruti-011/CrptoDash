document.getElementById("convert").onclick = async function(){

let usd = document.getElementById("usd").value

let res = await fetch(
"https://api.exchangerate-api.com/v4/latest/USD"
)

let data = await res.json()

let inr = usd * data.rates.INR

document.getElementById("inr").innerText =
"INR : " + inr.toFixed(2)

}