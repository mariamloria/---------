let computernumber = parseInt(Math.random()*10);

let guessthenumber = () => {
    let mynumber = document.getElementById("number").value;
    console.log(mynumber);

    if(computernumber == mynumber){
        document.getElementById("answer").innerHTML = "Well done! the answer is : " + computernumber;
    }else{
        document.getElementById("answer").innerHTML = "Incorrect number: " + mynumber;
    }
}
document.getElementById("check").addEventListener(
    "click", guessthenumber
)
    
