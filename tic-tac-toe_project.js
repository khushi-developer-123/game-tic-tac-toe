let boxes = document.querySelectorAll(".box") ;
let resetbtn = document.querySelectorAll("#btn2");
let msg_cont = document.querySelector(".msg-cont")
let msg = document.querySelector("#msg");


let turnX =true ;           
let count =0;           //to track draw

const winPattern =[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [3,4,5],
    [6,7,8],   
];

boxes.forEach((box) => {
    box.addEventListener("click",()=>{
        
        if(turnX){
        box.innerText ="X";
        turnX = false;   
        }else{
        box.innerText="O";
        turnX = true ;
        }
        box.disabled =true;
        count ++;

        let isWinner = checkwinner ();

        if (count == 9 && !isWinner){
            gameDraw();
        }
    });
});

const gameDraw=()=>{
    msg.innerText = "This was a Draw !, Restart again ";
    msg_cont.classList.remove("hide");
    disableBoxes();
}


const disableBoxes= () =>{
    for (let box of boxes ){
        box.disabled = true;
    }
}
const enableBoxes= () =>{
    for (let box of boxes ){
        box.disabled = false;
        box.innerText ="";
    }
}

const showWinner =(winner)=>{
    msg.innerText=`congrats! winner is ${winner}` ;
    msg_cont.classList.remove("hide");
    disableBoxes();
};



const checkwinner =()=>{
   for(let pattern of  winPattern ){
    let pos1 = boxes[pattern[0]].innerText ;
    let pos2 = boxes[pattern[1]].innerText ;
    let pos3 = boxes[pattern[2]].innerText ;
   
    if (pos1!="" && pos2 !="" && pos3 !=""){
        if(pos1===pos2 &&pos2 ===pos3){
        showWinner (pos1);
        return true ;
        }
    }
   }
};

let resetgame = () => {
    turnX = true;
    enableBoxes ();
    msg_cont.classList.add("hide");
    boxes.innerText ="";
};

btn2.addEventListener("click", resetgame);

