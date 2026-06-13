document.addEventListener('DOMContentLoaded', () => {
    const drumPads = document.querySelectorAll('.drum-pad');
    const display = document.getElementById('display');
    
    const soundNames = {
        'Q': 'Heater-1',
        'W': 'Heater-2',
        'E': 'Heater-3',
        'A': 'Heater-4',
        'S': 'Clap',
        'D': 'Open-HH',
        'Z': 'Kick-n-Hat',
        'X': 'Kick',
        'C': 'Closed-HH'
    };
    
    
    const playSound = (key) => {
        // Cari audio element berdasarkan key
        const audio = document.getElementById(key);
        
        if (audio) {
            audio.currentTime = 0;
            
            // Mainkan audio
            audio.play();
            
            display.innerText = soundNames[key];
            
            display.classList.add('active');
            setTimeout(() => {
                display.classList.remove('active');
            }, 150);
            
            const drumPad = document.querySelector(`.drum-pad:has(audio[id="${key}"])`);
            if (drumPad) {
                drumPad.classList.add('active');
                setTimeout(() => {
                    drumPad.classList.remove('active');
                }, 150);
            }
        }
    };
    
    
    drumPads.forEach(pad => {
        pad.addEventListener('click', () => {
            const audioId = pad.querySelector('audio').id;
            
            playSound(audioId);
        });
    });
    
    
    document.addEventListener('keydown', (event) => {
        const key = event.key.toUpperCase();
        
        const validKeys = ['Q', 'W', 'E', 'A', 'S', 'D', 'Z', 'X', 'C'];
        
        if (validKeys.includes(key)) {
            playSound(key);
        }
    });
    
    
    console.log('Drum Machine Ready!');
    console.log('Valid Keys:', Object.keys(soundNames).join(', '));
    
    drumPads.forEach((pad, index) => {
        const audioId = pad.querySelector('audio').id;
        const audioSrc = pad.querySelector('audio').src;
        console.log(`Pad ${index + 1}: ${audioId} - ${audioSrc}`);
    });
});