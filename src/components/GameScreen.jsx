import React, { useState } from 'react'

const GameScreen = () => {

    let player1 = '0';
    let player2 = 'X';

    const makeBoard = () => [['_', '_', '_'], ['_', '_', '_'], ['_', '_', '_']];
    const [gamearr, setgamearr] = useState(makeBoard);

    const  [turn,setTurn] = useState(true);

    const [isFinished, setFinished] = useState(false);

    const [player, setPlayer] = useState(null);
    
    const [winningLine, setWinningLine] = useState(null);

    const winCheck = (a,b,c) => {
        setPlayer(turn === true ? player1 : player2);

        [a, b, c].forEach(([row, col]) => {
            const el = document.querySelector(`.gamescreencss[row="${row}"][col="${col}"]`);
            console.log('el is ', el);
            // if (el) el.classList.add('win');
            console.log('el', el);
        })
        setWinningLine([a, b, c]);
        console.log('player won ', player);
        setFinished(true) ;
        return;
    }

    const analysePosition = () => {
        // total++;
        console.log('isFinished is ', isFinished);
        if (gamearr[0][0] === gamearr[0][1] && gamearr[0][1] === gamearr[0][2] && gamearr[0][0] !== '_') {
            return winCheck([0, 0], [0, 1], [0, 2]);
        }
        if (gamearr[1][0] === gamearr[1][1] && gamearr[1][1] === gamearr[1][2] && gamearr[1][0] !== '_') {
            return winCheck([1, 0], [1, 1], [1, 2]);
        }
        if (gamearr[2][0] === gamearr[2][1] && gamearr[2][1] === gamearr[2][2] && gamearr[2][0] !== '_') {
            return winCheck([2, 0], [2, 1], [2, 2]);
        }
        if (gamearr[0][0] === gamearr[1][0] && gamearr[1][0] === gamearr[2][0] && gamearr[0][0] !== '_') {
            return winCheck([0, 0], [1, 0], [2, 0]);
        }
        if (gamearr[0][1] === gamearr[1][1] && gamearr[1][1] === gamearr[2][1] && gamearr[0][1] !== '_') {
            return winCheck([0, 1], [1, 1], [2, 1]);
        }
        if (gamearr[0][2] === gamearr[1][2] && gamearr[1][2] === gamearr[2][2] && gamearr[0][2] !== '_') {
            return winCheck([0, 2], [1, 2], [2, 2]);
        }
        if (gamearr[0][0] === gamearr[1][1] && gamearr[1][1] === gamearr[2][2] && gamearr[0][0] !== '_') {
            return winCheck([0, 0], [1, 1], [2, 2]);
        }
        if (gamearr[0][2] === gamearr[1][1] && gamearr[1][1] === gamearr[2][0] && gamearr[0][2] !== '_') {
            return winCheck([0, 2], [1, 1], [2, 0]);
        }

        // if (total === 9) {
            
        // } 
    }

    const handleClick = (e) => {
        const row = e.target.getAttribute('row');
        const col = e.target.getAttribute('col');
        if (isFinished || gamearr[row][col] !== '_') {
            console.log('invalid square');
            return;
        }
        console.log('turn is ', turn);
        console.log('e is ', e);
        const element = document.getElementById(e.target.id);


        console.log('element is ', element.innerHTML);
        element.innerHTML = turn === true ? player1 : player2;

        const newBoard = gamearr.map((row) => [...row]);
        newBoard[row][col] = element.innerHTML;
        setgamearr(newBoard);
        gamearr[row][col] = element.innerHTML;
        setTurn(!turn);
        analysePosition();
        
    }

    const boxClass = (r, c) => {
        const isWinning = winningLine?.some(([wr, wc]) => wr === r && wc === c);
        return `gamescreencss ${isWinning ? 'win' : ''} ${isFinished ? 'disabled-div' : ''}`;
    };

    const resetBoard = () => {
        setgamearr([['_', '_', '_'], ['_', '_', '_'], ['_', '_', '_']]);
        setTurn(true);
        setFinished(false);
        setPlayer(null);
        setWinningLine(null);

        document.querySelectorAll('.gamescreencss').forEach(el => {
            el.innerHTML = '';
            el.classList.remove('win');
        });
    }
    return (
        <div>
            <div className='pgame-screen'>
                <div className={boxClass(0, 0)} id="one" row={0} col={0} onClick={handleClick}></div>
                <div className={boxClass(0, 1)} id="two" row={0} col={1} onClick={handleClick}></div>
                <div className={boxClass(0, 2)} id="three" row={0} col={2} onClick={handleClick}></div>

                <div className={boxClass(1, 0)} id="four" row={1} col={0} onClick={handleClick}></div>
                <div className={boxClass(1, 1)} id="five" row={1} col={1} onClick={handleClick}></div>
                <div className={boxClass(1, 2)} id="six" row={1} col={2} onClick={handleClick}></div>

                <div className={boxClass(2, 0)} id="seven" row={2} col={0} onClick={handleClick}></div>
                <div className={boxClass(2, 1)} id="eight" row={2} col={1} onClick={handleClick}></div>
                <div className={boxClass(2, 2)} id="nine" row={2} col={2} onClick={handleClick}></div>
            </div>

            {isFinished && <h2>🎉 Congrats {player} Won! 🎉</h2>}

            <button onClick={resetBoard}>Reset board</button>

        </div>
    );
}

export default GameScreen;
