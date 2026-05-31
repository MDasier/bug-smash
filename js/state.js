const GameState = {

    running: true,
    ready: false,

    score: 0,

    coffee: 100, 
    coffeeDecay: 0.4,
    coffeeRegen: 0.2,

    production: 100,

    ram: 100,

    sprintTime: 300,    // segundos

    freeze: false,

    fridayDeploy: false,

    gameOverReason: "",

    bugs: [],

    powerups: [],

    nextBugId: 1,

    nextPowerupId: 1,

    terminalLogs: [
        "npm run build",
        "Build successful"
    ],

    slackMessages: [
        "Standup completed."
    ],

    config: {

        bugSpawnRate: 1000,

        bugSpeedMin: 0.1,

        bugSpeedMax: 1.0,

        fridayBugMultiplier: 1.3,

        fridaySpeedMultiplier: 1,

        coffeeDamage: 1,

        productionDamage: 8,

        ramDamage: 5,

        sprintDamage: 5,

        duckDuration: 5000,

        stackOverflowChance: 0.25,

        duckChance: 0.35,

        fridayDuration: 15000
    }
};