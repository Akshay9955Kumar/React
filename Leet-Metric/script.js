document.addEventListener("DOMContentLoaded", function(){

    const searchButton = document.getElementById("search-btn");
    const usernameInput =document.getElementById("user-input");
    const statsContainer = document.querySelector(".state-contziner");
    const easyprogresscircle = document.querySelector(".easy-progress");
    const mediumprogresscircle = document.querySelector(".medium-progress");
    const hardprogresscircle = document.querySelector(".hard-progress");
    const easylabel = document.getElementById("easy-label");
    const mediumlabel = document.getElementById("medium-label");
    const hardlabel = document.getElementById("hard-label");
    const cardstatuscontainer = document.querySelector(".stats-cards");
  
    function validateuser (username){
        if (username.trim()===""){
            alert("username should not be empty");
            return false;
        }
         const pattern = /^[a-zA-Z][a-zA-Z0-9_]{2,15}$/;
         const isMatching = pattern.test(username);
         if(!Matching){
            alert("Invalid Username");
         }
         return isMatching;
    }
     
    async function fetchUsername(Username) {
        const url = `https://leetcode-stats-api.herokuapp.com/${username}}`
         try{
            searchButton.textContent = "serching.."
            searchButton.disabled = true;

            const response = await fetch(url);
            if(!response.ok){
                throw  new Error ("Unable to fetch the user details")
            }
            const data = await response.json();
            consolel.log("logging data ", data);

         }
         catch(error){}
         finally{}
    }

    searchButton.addEventListener('click',function(){
        const username = usernameInput.value;
        console.log("loggin username:" , username);
        if(validateuser (username)){
            fetchUsername(username);

        }
    })

})
