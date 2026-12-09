function change_text(){
    document.getElementById("demo").innerHTML = 'What\'s up JavaScript';
}
function increase_font_size(){
     document.getElementById("demo").style.fontSize = '30px';
}
function resize_small(){
    document.getElementById("anime").src = '../assets/log-header-css-depth.png';
}
function resize_large(){
    document.getElementById('anime').src = '../assets/log.png'
}

function hide_text(){
    document.getElementById('hidden').style.display='none';
}
function show_text(){
    document.getElementById('hidden').style.display='block';
}

document.getElementById("math").innerHTML = 5+4;
