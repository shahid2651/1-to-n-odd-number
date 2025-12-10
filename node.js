
let btn = document.querySelector(".btn")
let inp = document.querySelector(".input")
let result = document.querySelector(".ans")
btn.addEventListener("click", function(){
  let n = inp.value;

  if (n == ""){
     document.querySelector(".error").innerText = `Please enter a value` ;
     return;
    }
     document.querySelector(".error").innerText = "" ;

  for(let i = 1; i <= n; i++){
    if( i % 2 != 0 ){
     result.innerText += `${i}\n`;
     document.querySelector(".please").style.display = `block`;
     result.style.display = `block`
    }

  }
})