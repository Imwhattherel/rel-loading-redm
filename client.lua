-- client.lua example (simple delay shutdown)
Citizen.CreateThread(function()
    Citizen.Wait(15000)  -- 15 seconds after ready, or wait for your own condition
    ShutdownLoadingScreenNui()
end)