

fx_version 'cerulean'
game 'rdr3'
rdr3_warning 'I acknowledge that this is a prerelease build of RedM, and I am aware my resources *will* become incompatible once RedM ships.'
author 'ReL'
description 'FVRP LOADING'
version '1.0.0'


loadscreen 'html/index.html'

-- Show mouse cursor (needed for tabs, playlist clicks, progress bar seek)
loadscreen_cursor 'yes'


-- loadscreen_manual_shutdown 'yes'


files {
    'html/index.html',
    'html/style.css',
    'html/config.js',                   

    'html/assets/background.png',
    'html/assets/**',
    'html/assets/music/**/*.mp3',
} 



-- client_script 'client.lua'           -- for progress events or manual shutdown


