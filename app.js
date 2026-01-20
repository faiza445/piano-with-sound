const allKeys = document.querySelectorAll('.key');

allKeys.forEach((key , i)=>{
    key.onclick=()=>{
        let music_url = "piano sound/key " + (i+1) + ".mp3";
        const audio = new Audio(music_url);
        audio.onerror = () => {
            // If file with space doesn't exist, try without space
            music_url = "piano sound/key" + (i+1) + ".mp3";
            const audio2 = new Audio(music_url);
            audio2.play();
        };
        audio.play();
    }
})