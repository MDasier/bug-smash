let bugSpawner = null;
let sprintTimer = null;
let powerupSpawner = null;
let fridayTimer = null;
let driftSystem = null;

function startGame(){

    UI.init();

    UI.updateHUD();
    UI.renderSlack();
    UI.renderTerminal();

    GameState.running = true;
    GameState.ready = true;

    Events.start();
    DuckAI.start();

    startCoffeeSystem();
    startBugSpawner();
    startSprintTimer();
    startPowerupSpawner();
    startFridayDeployScheduler();
    startSystemDrift();

    gameLoop();
}

function startBugSpawner(){

    bugSpawner = setInterval(() => {

        if(!GameState.running) return;
        if(GameState.freeze) return;

        Bugs.create();

        if(GameState.fridayDeploy){
            Bugs.create();
        }

    }, GameState.config.bugSpawnRate);
}

function startSprintTimer(){

    sprintTimer = setInterval(() => {

        if(!GameState.running) return;

        GameState.sprintTime--;

        if(GameState.sprintTime <= 0){
            UI.gameOver("Sprint Closed ⏳");
            return;
        }

        UI.updateHUD();

    }, 1000);
}

function startPowerupSpawner(){

    powerupSpawner = setInterval(() => {

        if(!GameState.running) return;
        if(GameState.freeze) return;

        Powerups.spawnRandom();

    }, 20000);
}

function startFridayDeployScheduler(){

    fridayTimer = setInterval(() => {

        if(!GameState.running) return;
        if(GameState.freeze) return;

        const chance = Math.random();

        if(chance > 0.15) return;

        triggerFridayDeploy();

    }, 30000);
}

function triggerFridayDeploy(){

    if(GameState.fridayDeploy) return;

    GameState.fridayDeploy = true;

    UI.showBanner("🚨 Friday Deploy 🚨");

    UI.pushTerminal(
        randomItem(TerminalMessages.fridayDeploy)
    );

    UI.pushSlack("Deploying on Friday...");

    const oldSpeedMin = GameState.config.bugSpeedMin;
    const oldSpeedMax = GameState.config.bugSpeedMax;

    GameState.config.bugSpeedMin *=
        GameState.config.fridaySpeedMultiplier;

    GameState.config.bugSpeedMax *=
        GameState.config.fridaySpeedMultiplier;

    setTimeout(() => {

        GameState.fridayDeploy = false;

        GameState.config.bugSpeedMin = oldSpeedMin;
        GameState.config.bugSpeedMax = oldSpeedMax;

        UI.hideBanner();
        UI.pushSlack("Deploy survived.");

    }, GameState.config.fridayDuration);
}

function startCoffeeSystem(){

    setInterval(() => {

        if(!GameState.running) return;
        if(GameState.freeze) return;

        const bugPressure = GameState.bugs.length;

        // 🔴 estrés por bugs
        GameState.coffee -= bugPressure * 0.35;

        // 🖱️ click feedback indirecto (opcional)
        // NO hagas: café -= on click bug (eso es lo que te rompe el balance)

        // 🟢 recuperación por buen estado del sistema
        if(GameState.production >= 80){
            GameState.coffee += 0.6; // 🔥 fuerte recuperación en Healthy
        }
        else if(GameState.production >= 60){
            GameState.coffee += 0.3;
        }
        else if(GameState.production >= 40){
            GameState.coffee += 0.1;
        }

        // 🔻 consumo base
        GameState.coffee -= 0.1;

        GameState.coffee =
            Math.max(0, Math.min(100, GameState.coffee));

    }, 1000);
}

function startSystemDrift(){

    driftSystem = setInterval(() => {

        if(!GameState.running) return;
        if(GameState.freeze) return;

        const bugPressure = GameState.bugs.length;

        // 🐛 presión del sistema (bugs afectan TODO)
        GameState.production -= bugPressure * 0.05;
        GameState.ram -= bugPressure * 0.03;

        // ☕ café ayuda a recuperar estabilidad
        const coffeeFactor = GameState.coffee / 100;

        GameState.production += coffeeFactor * 0.15;
        GameState.ram += coffeeFactor * 0.2;

        // 🌿 recuperación natural si todo está limpio
        if(bugPressure === 0){
            GameState.production += 0.25;
            GameState.ram += 0.3;
        }

        // ⚖️ límites globales
        GameState.production =
            Math.max(0, Math.min(100, GameState.production));

        GameState.ram =
            Math.max(0, Math.min(100, GameState.ram));

        // 🧠 feedback visual
        UI.updateHUD();

    }, 1000);
}

function restartGame(){

    clearInterval(bugSpawner);
    clearInterval(sprintTimer);
    clearInterval(powerupSpawner);
    clearInterval(fridayTimer);
    clearInterval(driftSystem); // 🆕

    UI.entitiesLayer.innerHTML = "";

    GameState.running = true;
    GameState.ready = true;

    GameState.score = 0;
    GameState.coffee = 5;
    GameState.production = 100;
    GameState.ram = 100;
    GameState.sprintTime = 300;

    GameState.freeze = false;
    GameState.fridayDeploy = false;

    GameState.bugs = [];
    GameState.powerups = [];

    GameState.nextBugId = 1;
    GameState.nextPowerupId = 1;

    GameState.terminalLogs = [
        "npm run build",
        "Build successful"
    ];

    GameState.slackMessages = [
        "Standup completed."
    ];

    UI.gameOverEl.classList.add("hidden");
    UI.hideBanner();
    UI.hideModal();

    UI.renderSlack();
    UI.renderTerminal();
    UI.updateHUD();

    startGame();
}

function gameLoop(){

    if(!GameState.running) return;

    Bugs.update();

    requestAnimationFrame(gameLoop);
}
function startGameSystems(){

    UI.updateHUD();
    UI.renderSlack();
    UI.renderTerminal();

    GameState.ready = true;

    Events.start();
    DuckAI.start();

    startBugSpawner();
    startSprintTimer();
    startPowerupSpawner();
    startFridayDeployScheduler();
    startSystemDrift();
    startCoffeeSystem();

    gameLoop();
}

// 🚀 START
window.addEventListener("load", () => {
    UI.init();
    UI.showIntroModal();
});

window.addEventListener("load", () => {

    document
        .getElementById("restartBtn")
        .addEventListener("click", restartGame);
});