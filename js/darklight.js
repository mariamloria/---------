let mode = () =>{
    let iconmode = document.getElementById("mode").innerHTML;
    if(iconmode.includes("on")){
        document.body.style.setProperty("--textcolor", "black");
        document.body.style.setProperty("--bgcolor1darkblue", "white");
        document.body.style.setProperty("--bgcolor2lightblue", "rgb(155, 87, 87)");
        document.body.style.setProperty("--generalbgcolor", "rgba(95, 95, 95, 0.32)");
        document.getElementById("mode").innerHTML = '<i class="fa-solid fa-toggle-off"></i>'
    }else{
        document.body.style.setProperty("--textcolor", "white");
        document.body.style.setProperty("--bgcolor1darkblue", "rgb(4, 4, 66)");
        document.body.style.setProperty("--bgcolor2lightblue", "rgb(71, 71, 201)");
        document.body.style.setProperty("--generalbgcolor", "rgba(179, 179, 212, 0.315)");
        document.getElementById("mode").innerHTML = '<i class="fa-solid fa-toggle-on"></i>'
    }
}

document.getElementById("mode").addEventListener(
    "click", mode
)