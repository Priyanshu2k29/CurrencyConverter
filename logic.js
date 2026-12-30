// DECLARING VARIABLES
//DONE
let sel1=document.querySelector("#selectfrom")
let sel2=document.querySelector("#selectto")
let flagFrom=document.querySelector("#flagfrom")
let flagTo=document.querySelector("#flagto")
let inputAmt=document.querySelector("#amountin")
let outputAmt=document.querySelector("#amountout")
let exRate=document.querySelector("#rate")
let calcAmt=document.querySelector("#calculate")
let reset=document.querySelector("#reset")
let countries=countryList
let data=0
let flagurl="https://flagsapi.com/AE/flat/64.png"
let exurl="https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@2026-12-30/v1/currencies/eur.json"

// ADDING OPTIONS IN DROPDOWN
// DONE
for(country in countries){
     let option1=document.createElement("option")
     option1.value=countries[country]
     option1.innerText=country
     sel1.append(option1)
     let option2=document.createElement("option")
     option2.value=countries[country]
     option2.innerText=country     
     sel2.append(option2)
}

// SETTING DEFAULT FLAGS
// DONE
window.onload=()=>{
    flagFrom.src=`https://flagsapi.com/AE/flat/64.png`
    flagTo.src=`https://flagsapi.com/AE/flat/64.png`
}

// CHANGING FLAG BASED ON SELECTED OPTION
//DONE
sel1.onchange=()=>{
    flagFrom.src=`https://flagsapi.com/${sel1.value}/flat/64.png`
}
sel2.onchange=()=>{
    flagTo.src=`https://flagsapi.com/${sel2.value}/flat/64.png`
}

// GETTING EXCHANGE RATE FROM API
// DONE
let getrate=async(fromCurr,toCurr)=>{
    let response=await fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@2026-12-30/v1/currencies/${fromCurr}.json`)
    data=await response.json()
    data=data[fromCurr][toCurr]
}

//FUNCTION OF CALCULATE AMOUNT BUTTON
calcAmt.onclick=()=>{
    if(inputAmt.value==="" || inputAmt.value<0) alert("Please enter a valid amount!")
    else{
        let fromCurr=sel1[sel1.selectedIndex].innerText
        let toCurr=sel2[sel2.selectedIndex].innerText
        getrate(fromCurr.toLowerCase(),toCurr.toLowerCase())
        .then(()=>{
            outputAmt.innerText=data*inputAmt.value;
            exRate.innerText=`1 ${fromCurr} = ${data} ${toCurr}`
        }
    )
    }    
}


// FUNCTIONS OF RESET BUTTON
// DONE
reset.onclick=()=>{
    flagFrom.src=`https://flagsapi.com/AE/flat/64.png`
    flagTo.src=`https://flagsapi.com/AE/flat/64.png`
    inputAmt.value=""
    outputAmt.innerText="Result Amount"
    sel1.selectedIndex=0
    sel2.selectedIndex=0
}