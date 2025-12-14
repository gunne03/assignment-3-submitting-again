document.getElementById("btn").onclick = function(){
    var val = document.getElementById("name").value;

    if (val === ""){
        alert("Please enter your name");
    }
    else{
        document.getElementById("head").innerHTML =  document.getElementById("head").innerHTML + ", " + val
    }
}

document.getElementById("red").onclick = function(){
    document.getElementById("red").style.backgroundColor = "red";
    document.getElementById("red").style.color = "white";
}
document.getElementById("Blue").onclick = function(){
    document.getElementById("Blue").style.backgroundColor = "blue";
    document.getElementById("Blue").style.color = "white";
}
document.getElementById("green").onclick = function(){
    document.getElementById("green").style.backgroundColor = "green";
    document.getElementById("green").style.color = "white";
}
document.getElementById("yellow").onclick = function(){
    document.getElementById("yellow").style.backgroundColor = "yellow";
    // document.getElementById("yellow").style.color = "white";
}