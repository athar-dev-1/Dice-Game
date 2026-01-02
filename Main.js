function dice_game() {
    let output = document.getElementById("output");

    let num = Math.floor(Math.random() * 6) + 1;

    if (num === 1) {
        output.innerHTML = '<i class="bi bi-dice-1" style="font-size:120px;"></i>';
    } 
    else if (num === 2) {
        output.innerHTML = '<i class="bi bi-dice-2" style="font-size:120px;"></i>';
    } 
    else if (num === 3) {
        output.innerHTML = '<i class="bi bi-dice-3" style="font-size:120px;"></i>';
    } 
    else if (num === 4) {
        output.innerHTML = '<i class="bi bi-dice-4" style="font-size:120px;"></i>';
    } 
    else if (num === 5) {
        output.innerHTML = '<i class="bi bi-dice-5" style="font-size:120px;"></i>';
    } 
    else {
        output.innerHTML = '<i class="bi bi-dice-6" style="font-size:120px;"></i>';
    }
    document.getElementById("sound").play();
}
