
function setAtmosphere(color, name, music, video, bordercolor){
   document.body.style.background = color
   document.getElementById('1').innerHTML = name 
   document.getElementById("myAudio").src = music
   document.getElementById("myAudio").play() 
   document.getElementById("myAudio").volume = 0.1
   document.getElementById('bgVideo').src = video
   document.querySelectorAll('button').forEach(btn => {
   btn.style.borderColor = bordercolor
})
   document.getElementById('1').style.color = color
   document.getElementById('song-name').innerHTML = music
   document.getElementById('title').style.color = color
   document.getElementById('player').style.background = color
}  
/*querySelectorAll — находит все элементы по тегу или классу сразу.*/

