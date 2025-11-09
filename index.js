const boxes=16;       // amount of color boxes MUST BE EVEN
let colors1 = [];   // set of colors
let colors2 = [];   // copy of colors1
let colors = [];    // colors1+colors2 together
let colorBoxes;
let button_clicked;
let points;



function getRandomColor() {     // returns random color
  const letters = '0123456789ABCDEF';
  let color = '#';
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}



function rand_num(){    // returns random number from 1 to "boxes"
    let random_number = Math.floor(Math.random() * boxes)+1;
    return random_number;
}



function create_boxes(){
    if(button_clicked===true) {
        colorBoxes.forEach(color_box => color_box.remove());
    }
    // if button clicked not first time, removes all color boxes, so game restarts
    points=0;   // points in game
    document.getElementById("points").innerHTML = points;
    
    
    
    for(let i=0; i<boxes/2; i++) colors1.push(getRandomColor());    // pushing random color to the end of colors1 array
    colors2 = colors1.slice();  // making a copy of colors 1
    
    for(let i=0; i<boxes/2; i++){
    colors.push(colors1.splice(rand_num, 1));   
    colors.push(colors2.splice(rand_num, 1));   
    }
        // pushing colors from "colors1" and "colors2" in random order to "colors" array
    let parentdiv = document.getElementById("parent_div");  
    for(let i =0;i<boxes; i++){
        let newDiv = document.createElement("div");    // creating div 
        parentdiv.appendChild(newDiv);
        newDiv.setAttribute("class", "color_boxes");        // adding class "color_boxes" to created div
        newDiv.setAttribute("id", "c_box_" + i);        // adding id "c_box_+*div number*"
    
        let temp = Math.floor(Math.random() * (colors.length));         // getting random number from 1 to colors length
        newDiv.style.backgroundColor = colors[temp];        // setting color to created div
        colors.splice(temp, 1);     // removing set color from array
        button_clicked = true;    // variable to check if the button was pressed before
        colorBoxes = document.querySelectorAll(".color_boxes");     // variable that contains all color boxes
        
            newDiv.addEventListener("click", check);
                // function to add event "click" to all color boxes, so when it clicked, it will run check() function
    }
}
   





let lastClickedDiv;
function check(event)       // calls when any color box was clicked
{      
    let currentClickedDiv = event.target;   // current clicked div
    
    currentClickedDiv.animate([{transform: "scale(1)"}, {transform: "scale(1.08)"}], 500);  
    currentClickedDiv.style.transform =  "scale(1.08)";
        //animation for current clicked div getting a bit bigger
    
    if(lastClickedDiv && lastClickedDiv!=currentClickedDiv)
        // if any div was chosen, and it doesnt match current
    { 
        
        if(lastClickedDiv.style.backgroundColor === currentClickedDiv.style.backgroundColor)     
            // if the colors are the same
        {
            lastClickedDiv.animate([{ opacity: 1 }, { opacity: 0.1, offset: 0.7 }, { opacity: 0 }], 1000);
            currentClickedDiv.animate([{ opacity: 1 }, { opacity: 0.1, offset: 0.7 }, { opacity: 0 }],1000);
            lastClickedDiv.style.opacity = 0;
            currentClickedDiv.style.opacity = 0;
                // animation of disappearing of color boxes
            
            lastClickedDiv.removeEventListener("click", check); 
            currentClickedDiv.removeEventListener("click", check);
                // delete event "click" for both divs
            
            points++; // +1 point because boxes colors are the same
            document.getElementById("points").innerHTML = points;   // points string in html 
            
            lastClickedDiv.addEventListener("mouseover", function(){ 
                this.style.cursor = "default";
            });
            currentClickedDiv.addEventListener("mouseover", function(){ 
                this.style.cursor = "default";
            });
            //when holding cursor on disappeared boxes it will be default
        }
        
        else 
        {
            currentClickedDiv.animate([{transform: "scale(1.08)"}, {transform: "scale(1)"}], 500);
            currentClickedDiv.style.transform =  "scale(1)";
            lastClickedDiv.animate([{transform: "scale(1.08)"}, {transform: "scale(1)"}], 500);
            lastClickedDiv.style.transform =  "scale(1)";
                //animation for current clicked color boxes becomes default size
            
            alert("You lost! :(");    
            
            lastClickedDiv = undefined;     // making variable undefined, so we can choose another color box
            
            colorBoxes.forEach(color_box => color_box.remove());   // deletes all color boxes because user lost
                
        }
        lastClickedDiv = undefined; // making variable undefined, so we can choose another color box
        }
    else if(lastClickedDiv === currentClickedDiv)      // called when user clicks same color box 2 times in a row
    {
        
            currentClickedDiv.animate([{transform: "scale(1.08)"}, {transform: "scale(1)"}], 500);
            currentClickedDiv.style.transform =  "scale(1)";
                // animation for clicked color box becomes default size
        
        lastClickedDiv = undefined; // making variable undefined, so we can choose another color box
    }
        else {
        lastClickedDiv = currentClickedDiv; // if the div is selected for the first time, remember it
        }
    if(points===boxes/2)        // if user clicks color box and his points at maximum, he wins
    {
        alert("You won! :)");
        colorBoxes.forEach(color_box => color_box.remove());        
            // removes all color boxes so user can restart the game and generate new
    }
} 
