
const button = document.getElementById("themeToggle");
const icon = document.getElementById("themeIcon");

button.addEventListener('click',function(){
    document.body.classList.toggle("light");
    /*this add class on body called light
    <body class="light"></body>*/

    if(document.body.classList.contains("light")){
        icon.src = "Images/moon.png";
    }

    else{
        icon.src = "Images/sun.png";
    }
});


function MyFunction(){
    document.getElementById("humb_link").classList.toggle("show");
}

window.onclick = function(event){
    if(!event.target.closest(".humb_container")){
        const cont = document.getElementById("humb_link");

        if(cont.classList.contains("show")){
            cont.classList.remove("show");
        }
    }
}