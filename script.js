
// CLOCK

function updateClock(){

let now=new Date();

document.getElementById("clock").innerText=now.toLocaleTimeString();

document.getElementById("date").innerText=now.toDateString();

}

setInterval(updateClock,1000);
updateClock();


// WORLD CLOCK

function updateWorldClock(){

let now=new Date();

document.getElementById("india").innerText=
new Intl.DateTimeFormat('en-IN',{timeStyle:'medium',timeZone:'Asia/Kolkata'}).format(now);

document.getElementById("london").innerText=
new Intl.DateTimeFormat('en-GB',{timeStyle:'medium',timeZone:'Europe/London'}).format(now);

document.getElementById("newyork").innerText=
new Intl.DateTimeFormat('en-US',{timeStyle:'medium',timeZone:'America/New_York'}).format(now);

}

setInterval(updateWorldClock,1000);
updateWorldClock();


// DARK MODE

document.getElementById("themeBtn").addEventListener("click",()=>{

document.body.classList.toggle("dark");

});


// SWAP

document.getElementById("swapBtn").addEventListener("click",()=>{

let type=document.getElementById("type");

type.value=type.value==="24to12"?"12to24":"24to12";

});


// HISTORY

let history=[];


// CONVERSION

document.getElementById("convertForm").addEventListener("submit",(e)=>{

e.preventDefault();

let type=document.getElementById("type").value;

let hour=parseInt(document.getElementById("hour").value);

let minute=parseInt(document.getElementById("minute").value);

let ampm=document.getElementById("ampm").value;

let result="";

if(type==="24to12"){

let period=hour>=12?"PM":"AM";

hour=hour%12;

if(hour===0)hour=12;

result=hour+":"+minute+" "+period;

}

else{

if(ampm==="PM" && hour!==12)hour+=12;

if(ampm==="AM" && hour===12)hour=0;

result=hour+":"+minute;

}

document.getElementById("result").innerText=result;

history.push(result);

updateHistory();

});


// UPDATE HISTORY

function updateHistory(){

let list=document.getElementById("historyList");

list.innerHTML="";

history.forEach(item=>{

let li=document.createElement("li");

li.innerText=item;

list.appendChild(li);

});

}


// CLEAR HISTORY

document.getElementById("clearHistory").addEventListener("click",()=>{

history=[];

updateHistory();

});


// TIME DIFFERENCE

document.getElementById("diffForm").addEventListener("submit",(e)=>{

e.preventDefault();

let start=document.getElementById("startTime").value;

let end=document.getElementById("endTime").value;

let s=new Date("1970-01-01T"+start);

let e2=new Date("1970-01-01T"+end);

let diff=(e2-s)/1000;

if(diff<0){

alert("End time must be greater");
return;

}

let hours=Math.floor(diff/3600);

let minutes=Math.floor((diff%3600)/60);

document.getElementById("diffResult").innerText=
hours+" hours "+minutes+" minutes";

});