const card=document.getElementById("card");

const paper=document.getElementById("paper");

card.onclick=()=>{

card.classList.add("open");

paper.play();

}