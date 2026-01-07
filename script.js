function buttonP(){
    var m=quiz.q1.value;
    if(m=="WAD"){
        document.getElementById("ans").innerHTML="Correct!";
    }
    else{
        document.getElementById("ans").innerHTML="Incorrect. The correct answer is WAD";
    }
}