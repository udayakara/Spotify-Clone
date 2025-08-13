console.log("Welcome to spotify");

//Initialize the Variables
let songIndex = 0;
let audioElement = new Audio('songs/11.mp3')
let masterPlay = document.getElementById('masterPlay')
let myProgressBar = document.getElementById('myProgressBar')
let gif = document.getElementById('gif')
let masterSongName = document.getElementById('masterSongName')
let songItem = Array.from(document.getElementsByClassName('songItem'))


let songs = [
   {songName : "Warriyo-Mortals" , filePath: "songs/1.mp3" , coverPath: "covers/1.jpg"},
   {songName : "Cielo-Huma-Huma" , filePath: "songs/2.mp3" , coverPath: "covers/2.jpg"},
   {songName : "Monica" , filePath: "songs/3.mp3" , coverPath: "covers/10.jpg"},
   {songName : "Different Heaven & Ehid-My Heart" , filePath: "songs/4.mp3" , coverPath: "covers/4.jpg"},
   {songName : "Janji-heros-Tonight-feat-johnning-NCS-Realease" , filePath: "songs/5.mp3" , coverPath: "covers/5.jpg"},
   {songName : "DEAF KEV - Invincible" , filePath: "songs/3.mp3" , coverPath: "covers/3.jpg"}
]

songItem.forEach((element,i)=>{
    element.getElementsByTagName("img")[0].src = songs[i].coverPath;
    element.getElementsByClassName("songName")[0].innerHTML = songs[i].songName

})

//audioElement.play()

//Handle play/pause click
masterPlay.addEventListener('click',()=>{
    if(audioElement.paused || audioElement.currentTime<=0){
        audioElement.play()
        masterPlay.classList.remove('fa-play')
        masterPlay.classList.add('fa-pause')
        gif.style.opacity = 1
    }else{
        audioElement.pause()
        masterPlay.classList.remove('fa-pause')
        masterPlay.classList.add('fa-play')
        gif.style.opacity = 0
    }
})

//Listen to Events
audioElement.addEventListener('timeupdate',()=>{
     //Update Seekbar
     progress = parseInt((audioElement.currentTime/audioElement.duration)*100)
     myProgressBar.value = progress
})

myProgressBar.addEventListener('change', ()=>{
      audioElement.currentTime = myProgressBar.value * audioElement.duration/100
      
})
const  makeAllPlays = () => {//querySelectorAll=getElementsByClassName use in video
    Array.from(document.querySelectorAll('songItemPlay')).forEach((element)=>{
         element.target.classList.remove('fa-pause')
        element.target.classList.add('fa-play')
    })
}

Array.from(document.getElementsByClassName('songItemPlay')).forEach((element)=>{
   element.addEventListener('click',(e)=>{
      console.log(e.target)
      makeAllPlays()
      songIndex = parseInt(e.target.id)
      e.target.classList.remove('fa-play')
      e.target.classList.add('fa-pause')
      audioElement.src = `songs/${songIndex+1}.mp3`
      masterSongName.innerHTML = songs[songIndex].songName
      audioElement.currentTime = 0
      audioElement.play()
      gif.style.opacity = 1
      masterPlay.classList.remove('fa-play')
      masterPlay.classList.add('fa-pause')
   })

})

document.getElementById('next').addEventListener('click',()=>{
    if(songIndex>=9){
        songIndex = 0
    }else{
    songIndex +=1
    }
     audioElement.src = `songs/${songIndex+1}.mp3`
      masterSongName.innerHTML = songs[songIndex].songName
      audioElement.currentTime = 0
      audioElement.play()
      masterPlay.classList.remove('fa-play')
      masterPlay.classList.add('fa-pause')
})

document.getElementById('previous').addEventListener('click',()=>{
    if(songIndex<=0){
        songIndex = 0
    }else{
    songIndex -=1
    }
     audioElement.src = `songs/${songIndex+1}.mp3`
     masterSongName.innerHTML = songs[songIndex].songName
      audioElement.currentTime = 0
      audioElement.play()
      masterPlay.classList.remove('fa-play')
      masterPlay.classList.add('fa-pause')
})