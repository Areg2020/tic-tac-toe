const cells = document.querySelectorAll(".cell")
const grid = document.querySelector(".grid")
const btn = document.getElementById("btn")
let turn = "x"
let matrix = Array(9).fill(null)
const combos = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,4,8,], [2,4,6],[0,3,6]
    ,[1,4,7,],[2,5,8]
]
let play_state = true
const play = () => {
 cells.forEach((cell,i) =>{
        cell.addEventListener("click" , ()=>{
            if(!play_state || matrix[i]) return
            const el = document.createElement("div")
            el.className = turn 
            cell.appendChild(el)
            matrix[i] = turn

            if(check_win(turn)){
                const p = document.getElementById("p")
                p.textContent = `${turn.toUpperCase()} wins!`
                grid.before(p) 
                play_state = false
                return
            }
            else if(!matrix.includes(null)){
                p.textContent = "Its a Draw!"
            }
            turn = turn === "x" ? "o" : "x"
        })
    })
}
const check_win = (player) => {
    return combos.some (combo => 
        combo.every(index => matrix[index] === player)
    )
}
btn.addEventListener("click" , () => {
    play_state = true
    matrix = Array(9).fill(null)
    cells.forEach(cell => {
            cell.innerHTML = ""
    })
    p.textContent = ""
    turn = "x"
})

play()