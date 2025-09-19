document.getElementById("heading").textContent = "Akash";
document.getElementById("text").innerHTML = "<p>this is clouds web nepal</p>";
let data = document.getElementsByTagName("span");
for (let i=0; i<data.length; i++){
    data[i].innerHTML ="Hello";
}

//style
//document.getElementById("data").style.color = "red";
//document.getElementById("data").style.fontStyle = "italic";
Object.assign(document.getElementById("data").style,{
    color: "blue",
    fontStyle: "italc"
})

Object1.assign(document.getElementById("myLink"),{
    href : "https://www.google"
})
