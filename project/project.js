const textareaEL = document.querySelector("textarea");
const numberOFcharacterEL = document.querySelector(".stat__number--characters");
const twitternumberEL = document.querySelector(".stat__number--twitter");
const facebooknumberEL = document.querySelector(".stat__number--facebook");
const wordsnumberEL = document.querySelector(".stat__number--words");



textareaEL.addEventListener("input", function () {
    if(textareaEL.value.includes('<script>'))
    {
        alert('wrong input');
        textareaEL.value= textareaEL.value.replace('<script>','');
    }
  let numberOFcharacters = textareaEL.value.length;   
  let numberOFwords = textareaEL.value.split(" ").length;
  if(textareaEL.value.length===0){
    numberOFwords=0
    
  }
//   twitter varieblas 
  const twittercharacterLeft = 280 - numberOFcharacters;
//   if or else twitter
    if(twittercharacterLeft < 0)
  {
twitternumberEL.classList.add('twitters');


  }
  else{
    twitternumberEL.classList.remove('twitters');

  }

//   facebook variebels
  const facebookcharacterLeft =2200 - numberOFcharacters;
      if(facebookcharacterLeft < 0)
  {
facebooknumberEL.classList.add('twitters');

  }
  else{
    facebooknumberEL.classList.remove('twitters')
  }

// answer character
  numberOFcharacterEL.textContent = numberOFcharacters;
//   answer twiiter
  twitternumberEL.textContent=twittercharacterLeft;
//   answer face book
facebooknumberEL.textContent=facebookcharacterLeft;
// answer words
wordsnumberEL.textContent=numberOFwords

});
