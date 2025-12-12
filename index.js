const heart = document.querySelector(".main-heart");
const totalPoints = document.querySelector(".total-points");
const pointsPerSecond = document.querySelector(".points-per-second");

let points = 300;
let namoroPoints = 200;
let pointsPerSecondTotal = 0;

heart.addEventListener("click", () => {
    points += 1;
    totalPoints.innerHTML = `${points}HTS` 
    pointsPerSecond.innerHTML = `1HTS PS`
});

const store = document.querySelector(".store");
store.addEventListener("click", () => {

})

const buttonNamoro = document.querySelector(".button-buy-namoro");
const pointsLabelNamoro = document.querySelector(".points-label-namoro")
buttonNamoro.addEventListener("click", () => {
    if(points >= namoroPoints){
        points -= namoroPoints;
        pointsPerSecondTotal += 50;
        totalPoints.innerHTML = `${points}HTS`

        namoroPoints += 250;

        pointsLabelNamoro.innerHTML = `Namoro - ${namoroPoints}HTS`
    }
    
})

setInterval(() => {
    points += pointsPerSecondTotal;
    totalPoints.innerHTML = `${points}HTS` 
    pointsPerSecond.innerHTML = `${pointsPerSecondTotal}HTS PS`
}, 1000)