let homeScore=0
let guestScore=0
let homeScoreEl=document.getElementById("home-score")
let guestScoreEl=document.getElementById("guest-score")
function incrementByOneHm(){
    homeScore+=1
    homeScoreEl.textContent = homeScore
}

function incrementByTwoHm(){
    homeScore+=2
    homeScoreEl.textContent = homeScore
}

function incrementByThreeHm(){
    homeScore+=3
    homeScoreEl.textContent = homeScore
}

function incrementByOneGs(){
    guestScore+=1
    guestScoreEl.textContent = guestScore
}

function incrementByTwoGs(){
    guestScore+=2
    guestScoreEl.textContent = guestScore
}

function incrementByThreeGs(){
    guestScore+=3
    guestScoreEl.textContent = guestScore
}

function resetScore(){
    guestScore=0
    homeScore=0
    homeScoreEl.textContent=homeScore
    guestScoreEl.textContent=guestScore
}