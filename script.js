// ==========================================
// TIC TAC TOE
// Player vs AI (Minimax)
// Player vs Player
// Dark / Light Mode
// ==========================================

// ---------- DOM Elements ----------
const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartButton = document.getElementById("restart");
const gameMode = document.getElementById("gameMode");
const themeBtn = document.getElementById("themeBtn");

// ---------- Players ----------
const HUMAN = "X";
const AI = "O";

// ---------- Game Variables ----------
let board = ["", "", "", "", "", "", "", "", ""];
let gameActive = true;

let mode = "ai";
let currentPlayer = HUMAN;

// ---------- Winning Combinations ----------
const winningConditions = [

    [0,1,2],
    [3,4,5],
    [6,7,8],

    [0,3,6],
    [1,4,7],
    [2,5,8],

    [0,4,8],
    [2,4,6]

];

// ---------- Event Listeners ----------

cells.forEach((cell,index)=>{

    cell.addEventListener("click",()=>{

        humanMove(index);

    });

});

restartButton.addEventListener("click",restartGame);

gameMode.addEventListener("change",()=>{

    mode=gameMode.value;

    restartGame();

});

// ---------- Theme Toggle ----------

themeBtn.addEventListener("click",()=>{

    document.body.classList.toggle("light");

    if(document.body.classList.contains("light")){

        themeBtn.textContent="🌙 Dark Mode";

    }else{

        themeBtn.textContent="☀️ Light Mode";

    }

});

// ==========================================
// Human Move
// ==========================================

function humanMove(index){

    if(!gameActive) return;

    if(board[index]!="") return;

    // --------------------
    // PLAYER vs PLAYER
    // --------------------

    if(mode==="pvp"){

        board[index]=currentPlayer;

        cells[index].textContent=currentPlayer;

        if(checkWinner(currentPlayer)){

            statusText.textContent=`🎉 Player ${currentPlayer} Wins!`;

            gameActive=false;

            return;

        }

        if(isDraw()){

            statusText.textContent="🤝 It's a Draw!";

            gameActive=false;

            return;

        }

        currentPlayer=currentPlayer==="X"?"O":"X";

        statusText.textContent=`Player ${currentPlayer}'s Turn`;

        return;

    }

    // --------------------
    // PLAYER vs AI
    // --------------------

    board[index]=HUMAN;

    cells[index].textContent=HUMAN;

    if(checkWinner(HUMAN)){

        statusText.textContent="🎉 You Win!";

        gameActive=false;

        return;

    }

    if(isDraw()){

        statusText.textContent="🤝 It's a Draw!";

        gameActive=false;

        return;

    }

    statusText.textContent="🤖 AI is Thinking...";

    setTimeout(aiMove,500);

}
// ==========================================
// AI MOVE
// ==========================================

function aiMove(){

    if(!gameActive) return;

    let bestScore = -Infinity;
    let move = -1;

    for(let i=0;i<9;i++){

        if(board[i]==""){

            board[i]=AI;

            let score=minimax(board,0,false);

            board[i]="";

            if(score>bestScore){

                bestScore=score;
                move=i;

            }

        }

    }

    if(move!==-1){

        board[move]=AI;

        cells[move].textContent=AI;

    }

    if(checkWinner(AI)){

        statusText.textContent="🤖 AI Wins!";

        gameActive=false;

        return;

    }

    if(isDraw()){

        statusText.textContent="🤝 It's a Draw!";

        gameActive=false;

        return;

    }

    statusText.textContent="😊 Your Turn";

}

// ==========================================
// MINIMAX ALGORITHM
// ==========================================

function minimax(boardState,depth,isMaximizing){

    if(checkWinnerForBoard(boardState,AI))
        return 10-depth;

    if(checkWinnerForBoard(boardState,HUMAN))
        return depth-10;

    if(boardState.every(cell=>cell!=""))
        return 0;

    if(isMaximizing){

        let bestScore=-Infinity;

        for(let i=0;i<9;i++){

            if(boardState[i]==""){

                boardState[i]=AI;

                let score=minimax(boardState,depth+1,false);

                boardState[i]="";

                bestScore=Math.max(score,bestScore);

            }

        }

        return bestScore;

    }else{

        let bestScore=Infinity;

        for(let i=0;i<9;i++){

            if(boardState[i]==""){

                boardState[i]=HUMAN;

                let score=minimax(boardState,depth+1,true);

                boardState[i]="";

                bestScore=Math.min(score,bestScore);

            }

        }

        return bestScore;

    }

}
// ==========================================
// CHECK WINNER
// ==========================================

function checkWinner(player){

    for(let condition of winningConditions){

        let [a,b,c]=condition;

        if(

            board[a]===player &&
            board[b]===player &&
            board[c]===player

        ){

            highlightWinner(condition);

            return true;

        }

    }

    return false;

}

// ==========================================
// WINNER CHECK FOR MINIMAX
// ==========================================

function checkWinnerForBoard(boardState,player){

    for(let condition of winningConditions){

        let [a,b,c]=condition;

        if(

            boardState[a]===player &&
            boardState[b]===player &&
            boardState[c]===player

        ){

            return true;

        }

    }

    return false;

}

// ==========================================
// DRAW
// ==========================================

function isDraw(){

    return board.every(cell=>cell!="");

}

// ==========================================
// RESTART GAME
// ==========================================

function restartGame(){

    board=["","","","","","","","",""];

    gameActive=true;

    currentPlayer=HUMAN;

    cells.forEach(cell=>{

        cell.textContent="";

        cell.style.background="";

        cell.style.color="";

        cell.style.transform="";

    });

    if(mode==="ai"){

        statusText.textContent="😊 Your Turn";

    }else{

        statusText.textContent="Player X's Turn";

    }

}
// ==========================================
// WINNER HIGHLIGHT
// ==========================================

function highlightWinner(condition){

    condition.forEach(index=>{

        cells[index].style.background="#2ecc71";

        cells[index].style.color="#ffffff";

        cells[index].style.transform="scale(1.08)";

    });

}

// ==========================================
// OPTIONAL HOVER EFFECTS
// ==========================================

cells.forEach(cell=>{

    cell.addEventListener("mouseenter",()=>{

        if(cell.textContent==="" && gameActive){

            cell.style.opacity="0.85";

        }

    });

    cell.addEventListener("mouseleave",()=>{

        cell.style.opacity="1";

    });

});

// ==========================================
// INITIAL STATUS
// ==========================================

if(mode==="ai"){

    statusText.textContent="😊 Your Turn";

}else{

    statusText.textContent="Player X's Turn";

}