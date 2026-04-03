let box=document.querySelectorAll(".cell");
let winner=document.querySelector(".winner-name");
let winnerMessage=document.querySelector(".winner-message")
let resetBtn=document.querySelector(".reset-btn");
let strike=document.querySelector(".strike");
let turn = true;
const winPattern=[
    //row winners
    [0,1,2],
    [3,4,5],
    [6,7,8],
    //column winners
    [0,3,6],
    [1,4,7],
    [2,5,8],
    //diagonal winners
    [0,4,8],
    [2,4,6]
]
const strikeClasses = [
    "row-0",
    "row-1",
    "row-2",
    "col-0",
    "col-1",
    "col-2",
    "diag-1",
    "diag-2"
  ];
const reset=()=>{
    turn =true;
    enableBtn()
    winnerMessage.classList.add("hidden")
    strike.className = "strike";
}
const disableBtn=()=>{
    for(let elem of box)
    {
        elem.disabled=true;
    }
}
const enableBtn=()=>{
    for(let elem of box)
        {
            elem.disabled=false;
            elem.innerText=""
        }
}
const checkWinner=()=>{
    for (let i = 0; i < winPattern.length; i++) {
        let pattern = winPattern[i];
    
        let pos1 = box[pattern[0]].innerText;
        let pos2 = box[pattern[1]].innerText;
        let pos3 = box[pattern[2]].innerText;
    
        if (pos1 !== "" && pos2 !== "" && pos3 !== "") {
            if (pos1 === pos2 && pos2 === pos3) {
    
                winnerMessage.classList.remove("hidden");
    
                if (!turn) {
                    winner.innerText = "O";
                } else {
                    winner.innerText = "X";
                }
    
                // ✅ APPLY STRIKE LINE
                const strike = document.querySelector(".strike");
                strike.classList.add(strikeClasses[i]);
    
                // disable buttons
                disableBtn();
            }
        }
    }
}

box.forEach((elem)=>{
    elem.addEventListener(("click"),()=>{
        if (turn)
        {
            elem.innerText="O";
            turn=false;
        }
        else{
            elem.innerText="X";
            turn=true;
        }
        elem.disabled=true;
        checkWinner();
    })  
    // console.log(elem.getAttribute("data-index"))
    
})


resetBtn.addEventListener("click",()=>{
    reset();
})