let user=0;
let comp=0;
let msg=document.querySelector("#msg");
let userscore=document.querySelector("#user");
let compscore=document.querySelector("#comp");
const getcompchoice=()=>{
    let options=["rock","paper","scissor"];
    choice=Math.floor(Math.random()*3);
    return options[choice];
}
const showwinner=(userwin)=>{
    if(userwin){
        user++;
        msg.innerText="you win";
        msg.style.backgroundColor="green";
        userscore.innerText=user;
    }
    else{
        comp++;
        msg.innerText="you lose";
        compscore.innerText=comp;
        msg.style.backgroundColor="red";
    }
}
const playgame=(userchoice)=>{
    console.log(userchoice);
    computerchoice=getcompchoice();
    console.log(computerchoice);
    if(userchoice==computerchoice){
        console.log("draw");
        msg.innerText="draw";
        msg.style.backgroundColor="#081b31";
    }else{
        let userwin=true
    if(userchoice=="rock"&&computerchoice=="scissor"){
        userwin=true;
    }
    else if(userchoice=="scissor"&&computerchoice=="paper"){
       userwin=true;
    }
    else if(userchoice=="paper"&&computerchoice=="rock"){
        userwin=true;
    }
     else if(computerchoice=="rock"&&userchoice=="scissor"){
        userwin=false;
    }
     else if(computerchoice=="scissor"&&userchoice=="paper"){
        userwin=false;
    }
    else if(computerchoice=="paper"&&userchoice=="rock"){
        userwin=false;
    }
    showwinner(userwin);
}

}
const choices=document.querySelectorAll(".choice");
choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userchoice=choice.getAttribute("id");
        playgame(userchoice);
    });
})