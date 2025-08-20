const case1 = document.querySelector('#case1');
const case2 = document.querySelector('#case2');
let Rock = document.querySelector('#rock');
let Paper = document.querySelector('#paper');
let Scissor = document.querySelector('#scissors');
let Rock1 = document.querySelector('#rock1');
let Paper1 = document.querySelector('#paper1');
let Scissor1 = document.querySelector('#scissors1');
let Rock2 = document.querySelector('#rock2');
let Paper2 = document.querySelector('#paper2');
let Scissor2 = document.querySelector('#scissors2');
let El = document.createElement('p');
let El2=document.createElement('img');
let Score1 = document.querySelector('#score1');
let Score2 = document.querySelector('#score2');
let s1 = 0, s2 = 0;
let results = document.querySelector('#results');
function enablebuttons() {
    Scissor.removeAttribute('disabled', '');
    Paper.removeAttribute('disabled', '');
    Rock.removeAttribute('disabled', '');
}
function enablebuttons1() {
    Scissor1.removeAttribute('disabled', '');
    Paper1.removeAttribute('disabled', '');
    Rock1.removeAttribute('disabled', '');
}
function enablebuttons2() {
    Scissor2.removeAttribute('disabled', '');
    Paper2.removeAttribute('disabled', '');
    Rock2.removeAttribute('disabled', '');
}
function disablebuttons() {
    Rock.setAttribute('disabled', '')
    Paper.setAttribute('disabled', '');
    Scissor.setAttribute('disabled', '');
}
function disablebuttons1() {
    Rock1.setAttribute('disabled', '')
    Paper1.setAttribute('disabled', '');
    Scissor1.setAttribute('disabled', '');
}
function disablebuttons2() {
    Rock2.setAttribute('disabled', '')
    Paper2.setAttribute('disabled', '');
    Scissor2.setAttribute('disabled', '');
}
let listeneradded = false;
document.querySelector('#vsAIbutton').addEventListener('click', function (e) {
    playwithai = true;
    document.querySelector('#Intro').style.display = 'none';
    case1.style.display = 'flex';


    let display1 = document.querySelector('#display1');
    let display2 = document.querySelector('#display2');
    let Option = document.querySelectorAll('.options-button');
    let Restart = document.querySelector('#restart');
    Score1.innerHTML = Score2.innerHTML = 0;
    let playersel, aisel;
    if (!listeneradded) {

        Option.forEach(function (btn) {
            btn.addEventListener('click', function (e) {
                playersel = e.target.id;
                aisel = Math.floor(Math.random() * 3 + 1);
                disablebuttons()
                setTimeout(function () {
                    if (playersel == 'rock') {
                        playersel = 1;
                    }
                    else if (playersel == 'paper') {
                        playersel = 2;
                    }
                    else {
                        playersel = 3
                    }
                    if (playersel == 1) {
                        display1.innerHTML = '<img id="rock-img" src="/.images/rock.png">';
                    }
                    else if (playersel == 2) {
                        display1.innerHTML = '<img id="paper-img" src="/.images/paper.png">';
                    }
                    else {
                        display1.innerHTML = '<img id="scissor-img" src="/.images/scissors.png">';
                    }
                    if (aisel == 1) {
                        display2.innerHTML = '<img id="rock-img" src="/.images/rock.png">';
                    }
                    else if (aisel == 2) {
                        display2.innerHTML = '<img id="paper-img" src="/.images/paper.png">';
                    }
                    else {
                        display2.innerHTML = '<img id="scissor-img" src="/.images/scissors.png">';
                    }
                    if (playersel > aisel) {
                        if (playersel - aisel == 2) {
                            s2++;
                            Score2.innerHTML = `${s2}`;
                        }
                        else {
                            s1++;
                            Score1.innerHTML = `${s1}`;
                        }
                    }
                    else if (aisel > playersel) {
                        if (aisel - playersel == 2) {
                            s1++;
                            Score1.innerHTML = `${s1}`;
                        }
                        else {
                            s2++;
                            Score2.innerHTML = `${s2}`;
                        }
                    }
                    setTimeout(function () {
                        display1.innerHTML = '';
                        display2.innerHTML = '';
                        if (s1 == 3) {
                            El.innerHTML = "You Won!!";
                            results.style.display = 'flex';
                            document.querySelector('#winner').prepend(El);
                        }
                        else if (s2 == 3) {
                            El.innerHTML = 'You Lost!!';
                            results.style.display = 'flex';
                            document.querySelector('#winner').prepend(El);
                        } else {
                            enablebuttons();
                        }
                    }, 500)
                }, 100)
            });
        })
        Restart.addEventListener('click', function () {
            s1 = s2 = 0;
            Score1.innerHTML = `${s1}`;
            Score2.innerHTML = `${s2}`;
            results.style.display = 'none';
            enablebuttons();
            El.innerHTML = '';
        })
        listeneradded = true;
    }
})



let listener1added = false;
let listener2added = false;
let p1score = document.querySelector('#p1score');
let p2score = document.querySelector('#p2score');
p1score.innerHTML = p2score.innerHTML = 0;
document.querySelector('#twoplayerbutton').addEventListener('click', function () {
    case2.style.display = 'flex';
    document.querySelector('#Intro').style.display = 'none';
    let display1 = document.querySelector('#p1display');
    let display2 = document.querySelector('#p2display');
    let Option1 = document.querySelectorAll('.p1options-button');
    let Option2 = document.querySelectorAll('.p2options-button');
    let Restart = document.querySelector('#restart');
    let player1sel, player2sel;
    if (!listener1added) {
        Option1.forEach(function (btn) {
            btn.addEventListener('click', function (e) {
                player1sel = e.target.id;
                disablebuttons1();
                if (player1sel == 'rock1') {
                    player1sel = 1;
                }
                else if (player1sel == 'paper1') {
                    player1sel = 2;
                }
                else if (player1sel == 'scissors1') {
                    player1sel = 3
                }

                if (player1sel && player2sel) {
                    setTimeout(function () {
                        if (player1sel == 1) {
                            display1.innerHTML = '<img id="rock-img" src="/.images/rock.png">';
                        }
                        else if (player1sel == 2) {
                            display1.innerHTML = '<img id="paper-img" src="/.images/paper.png">';
                        }
                        else {
                            display1.innerHTML = '<img id="scissor-img" src="/.images/scissors.png">';
                        }
                        if (player2sel == 1) {
                            display2.innerHTML = '<img id="rock-img" src="/.images/rock.png">';
                        }
                        else if (player2sel == 2) {
                            display2.innerHTML = '<img id="paper-img" src="/.images/paper.png">';
                        }
                        else {
                            display2.innerHTML = '<img id="scissor-img" src="/.images/scissors.png">';
                        }

                        if (player1sel > player2sel) {
                            if (player1sel - player2sel == 2) {
                                s2++;
                                p2score.innerHTML = `${s2}`;
                            }
                            else {
                                s1++;
                                p1score.innerHTML = `${s1}`;
                            }
                        }
                        else if (player2sel > player1sel) {
                            if (player2sel - player1sel == 2) {
                                s1++;
                                p1score.innerHTML = `${s1}`;
                            }
                            else {
                                s2++;
                                p2score.innerHTML = `${s2}`;
                            }
                        }
                        player1sel = player2sel = null;
                        setTimeout(function () {
                            display1.innerHTML = '';
                            display2.innerHTML = '';
                            if (s1 == 3) {
                                El.innerHTML = "Player 1 Won!!";
                                results.style.display = 'flex';
                                document.querySelector('#winner').prepend(El);
                            }
                            else if (s2 == 3) {
                                El.innerHTML = 'Player 2 Won!!';
                                results.style.display = 'flex';
                                document.querySelector('#winner').prepend(El);
                            } else {
                                enablebuttons1();
                                enablebuttons2();
                            }
                        }, 500)
                    }, 500)
                }
            })
        })
        listener1added = true;
    }
    if (!listener2added) {
        Option2.forEach(function (btn) {
            btn.addEventListener('click', function (e) {
                player2sel = e.target.id;
                disablebuttons2();
                if (player2sel == 'rock2') {
                    player2sel = 1;
                }
                else if (player2sel == 'paper2') {
                    player2sel = 2;
                }
                else if (player2sel == 'scissors2') {
                    player2sel = 3
                }
                if (player1sel && player2sel) {
                    setTimeout(function () {
                        if (player1sel == 1) {
                            display1.innerHTML = '<img id="rock-img" src="/.images/rock.png">';
                        }
                        else if (player1sel == 2) {
                            display1.innerHTML = '<img id="paper-img" src="/.images/paper.png">';
                        }
                        else {
                            display1.innerHTML = '<img id="scissor-img" src="/.images/scissors.png">';
                        }
                        if (player2sel == 1) {
                            display2.innerHTML = '<img id="rock-img" src="/.images/rock.png">';
                        }
                        else if (player2sel == 2) {
                            display2.innerHTML = '<img id="paper-img" src="/.images/paper.png">';
                        }
                        else {
                            display2.innerHTML = '<img id="scissor-img" src="/.images/scissors.png">';
                        }

                        if (player1sel > player2sel) {
                            if (player1sel - player2sel == 2) {
                                s2++;
                                p2score.innerHTML = `${s2}`;
                            }
                            else {
                                s1++;
                                p1score.innerHTML = `${s1}`;
                            }
                        }
                        else if (player2sel > player1sel) {
                            if (player2sel - player1sel == 2) {
                                s1++;
                                p1score.innerHTML = `${s1}`;
                            }
                            else {
                                s2++;
                                p2score.innerHTML = `${s2}`;
                            }
                        }
                        player1sel = player2sel = null;
                        setTimeout(function () {
                            display1.innerHTML = '';
                            display2.innerHTML = '';
                            if (s1 == 3) {
                                El.innerHTML = "Player 1 Won!!";
                                results.style.display = 'flex';
                                document.querySelector('#winner').prepend(El);
                            }
                            else if (s2 == 3) {
                                El.innerHTML = 'Player 2 Won!!';
                                results.style.display = 'flex';
                                document.querySelector('#winner').prepend(El);
                            } else {
                                enablebuttons1();
                                enablebuttons2();
                            }
                        }, 500)
                    }, 500)
                }
            })
        })
        listener2added = true;
    }
    Restart.addEventListener('click', function () {
        s1 = s2 = 0;
        p1score.innerHTML = `${s1}`;
        p2score.innerHTML = `${s2}`;
        results.style.display = 'none';
        enablebuttons1();
        enablebuttons2();
        El.innerHTML = '';
    })
})
document.querySelector('#back1').addEventListener('click', function () {
    s1 = s2 = 0;
    Score1.innerHTML = `${s1}`;
    Score2.innerHTML = `${s2}`;
    results.style.display = 'none';
    enablebuttons();
    El.innerHTML = '';
    case1.style.display = 'none';
    document.querySelector('#Intro').style.display = 'block';
})
document.querySelector('#back2').addEventListener('click', function () {
    s1 = s2 = 0;
    p1score.innerHTML = `${s1}`;
    p2score.innerHTML = `${s2}`;
    results.style.display = 'none';
    enablebuttons1();
    enablebuttons2();
    El.innerHTML = '';
    case2.style.display = 'none';
    document.querySelector('#Intro').style.display = 'block';
})