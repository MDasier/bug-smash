const SlackMessages = {

    normal: [

        "Can someone review my PR?",
        "Build is green 👍",
        "Standup in 10 minutes.",
        "Anyone touching auth today?",
        "Customer seems happy.",
        "Looks good to me.",
        "Deploy after lunch?"
    ],

    warning: [

        "Customer reports issue.",
        "Anyone checking prod?",
        "Error rate is increasing.",
        "Support opened a ticket.",
        "Can someone check logs?",
        "Monitoring looks weird."
    ],

    incident: [

        "Production is acting strange.",
        "Who's on call?",
        "Urgent.",
        "We're seeing timeouts.",
        "Can we rollback?",
        "Need a hotfix."
    ],

    critical: [

        "VERY URGENT.",
        "Production is on fire.",
        "CEO joined channel.",
        "Why is checkout down?",
        "Incident room created.",
        "All hands on deck."
    ]
};

const TerminalMessages = {

    bugFixed: [

        "✅ Bug fixed",
        "✅ Tests passing",
        "✅ Patch applied",
        "✅ Commit pushed",
        "✅ Build recovered"
    ],

    escaped: [

        "❌ Bug escaped",
        "❌ Build warning",
        "❌ Test failed",
        "❌ Production error",
        "❌ Unexpected exception"
    ],

    duck: [

        "🦆 Rubber Duck Debugging...",
        "🦆 Explaining the problem...",
        "🦆 Talking to duck..."
    ],

    duckSuccess: [

        "✨ Solution found",
        "✨ Root cause identified",
        "✨ Refactor successful"
    ],

    stackOverflow: [

        "📚 Copied from StackOverflow",
        "📚 Found accepted answer",
        "📚 Magic snippet pasted"
    ],

    stackOverflowAftermath: [

        "⚠ You don't know why it works.",
        "⚠ Legacy wisdom acquired.",
        "⚠ Do not touch again."
    ],

    fridayDeploy: [

        "🚨 Deploying on Friday...",
        "🚨 Courage level: excessive",
        "🚨 What could go wrong?"
    ]
};

function randomItem(list){

    return list[
        Math.floor(
            Math.random() * list.length
        )
    ];
}

function getProductionStatus(value){

    if(value > 85){

        return {
            label: "🟢 Healthy",
            css: "healthy"
        };
    }

    if(value > 65){

        return {
            label: "🟡 Warning",
            css: "warning"
        };
    }

    if(value > 45){

        return {
            label: "🟠 Incident",
            css: "incident"
        };
    }

    return {
        label: "🔴 Critical",
        css: "critical"
    };
}

function getCoffeeVisual(value){

    let result = "";

    for(let i = 0; i < value; i++){

        result += "☕";
    }

    for(let i = value; i < 5; i++){

        result += " ";
    }

    return result;
}

function getRandomSlackMessage(){

    const production = GameState.production;

    if(production > 75){

        return randomItem(
            SlackMessages.normal
        );
    }

    if(production > 50){

        return randomItem(
            SlackMessages.warning
        );
    }

    if(production > 25){

        return randomItem(
            SlackMessages.incident
        );
    }

    return randomItem(
        SlackMessages.critical
    );
}

function formatTime(seconds){

    const minutes =
        Math.floor(seconds / 60);

    const remaining =
        seconds % 60;

    return (
        String(minutes).padStart(2,"0")
        + ":"
        + String(remaining).padStart(2,"0")
    );
}