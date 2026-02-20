
const cards = document.querySelectorAll(".card");  //step-2
document.getElementById("countAllPlant").innerText = cards.length; //step-2

const AllToggle = document.getElementById("all-toggle"); //step-3
const ThriveToggle = document.getElementById("thrive-toggle"); //step-3
const StrugToggle = document.getElementById("strug-toggle"); //step-3

let thriveCards = []; //step-3
let strugCard = [];  //step-3

let ThriveBtn = document.querySelectorAll(".thriving-btn"); //step-1

for(let button of ThriveBtn){
    button.addEventListener('click', function(e){
        let card = e.target.closest(".card");
        let ThriveStatus = card.querySelector(".statusPlant");
        ThriveStatus.innerText = "Thriving";  //for changing nothing applicable to thriving
        ThriveStatus.classList.add("text-green-400", "border" ,"border-green-400","inline-block", "rounded-lg", "p-3");
        ThriveStatus.classList.remove("text-red-400", "border-red-400");

        
        //update arrays
        strugCard = strugCard.filter(c => c != card); //removes Struggle cards
        if(!thriveCards.includes(card)){
            thriveCards.push(card);
        }

        countUpdate(); //step-2
        filterUpdate();
    })
}
let StruggleBtn = document.querySelectorAll(".struggle-btn");

for(let button2 of StruggleBtn){
    button2.addEventListener('click', function(e){
        let card = e.target.closest(".card");
        let StruggleStatus = card.querySelector(".statusPlant");
        StruggleStatus.innerText = "Struggling"; //for changing nothing applicable to thriving
        StruggleStatus.classList.add("text-red-400", "border" ,"border-red-400","inline-block", "rounded-lg", "p-3")
        StruggleStatus.classList.remove("text-green-400", "border-green-400")

         //update arrays
        thriveCards = thriveCards.filter(c => c != card); //removes Struggle cards
        if(!strugCard.includes(card)){
            strugCard.push(card);
        }
         
        countUpdate(); //step-2
        filterUpdate();

    })
}

function countUpdate(){    //step-2
    const cards = document.querySelectorAll(".card");
    let ThriveCount = 0;
    let StruggleCount = 0;

    for(let card of cards){
       const statusOfPlant = card.querySelector(".statusPlant").innerText;
       if(statusOfPlant == "Thriving"){
        ThriveCount++;
       }
       else if(statusOfPlant == "Struggling"){
         StruggleCount++;
       }
       
    }
    document.getElementById("countThrive").innerText = ThriveCount;
    document.getElementById("countStruggle").innerText = StruggleCount;
    


}

function filterUpdate(){
   for(let card of cards){
    card.classList.remove("hidden");
   }
   if(currentFilter === "Thriving"){
    for(let card of cards){
        if(!thriveCards.includes(card)){
            card.classList.add("hidden");
        }
    }
   }
   else if(currentFilter === "Struggling"){
    for(let card of cards){
        if(!strugCard.includes(card)){
            card.classList.add("hidden");
        }
    }
   }
}

let currentFilter = "All";

AllToggle.addEventListener('click', function(){
    currentFilter = "All";
    filterUpdate();
})
ThriveToggle.addEventListener('click', function(){
    currentFilter = "Thriving";
    filterUpdate();
})
StrugToggle.addEventListener('click', function(){
    currentFilter = "Struggling";
    filterUpdate();
})