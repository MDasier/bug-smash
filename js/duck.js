const DuckAI = {

    cooldown: 0,

    memory: {
        lastMessages: [],
        stressLevel: 0
    },

    mood: "calm",

    start(){

        setInterval(() => {

            if(!GameState.running) return;
            if(!GameState.ready) return;

            this.updateMood();
            this.cooldown--;

            if(this.cooldown > 0) return;

            const insight = this.evaluate();

            if(insight){

                const message =
                    this.formatMessage(insight.message);

                UI.pushTerminal("🦆 " + message);

                if(insight.effect){
                    insight.effect();
                }

                this.remember(message);

                this.cooldown = this.getCooldown();
            }

        }, 2500);
    },

    // 🧠 determina estado emocional
    updateMood(){

        const g = GameState;

        let stress = 0;

        if(g.bugs.length > 6) stress += 2;
        if(g.ram < 40) stress += 2;
        if(g.production < 50) stress += 1;
        if(g.sprintTime < 60) stress += 2;
        if(g.fridayDeploy) stress += 3;

        this.memory.stressLevel = stress;

        if(stress >= 7){
            this.mood = "burnout";
        }
        else if(stress >= 5){
            this.mood = "toxic_senior_dev";
        }
        else if(stress >= 3){
            this.mood = "anxious";
        }
        else if(stress >= 1){
            this.mood = "focused";
        }
        else{
            this.mood = "calm";
        }
    },

    // 🧠 lógica principal
    evaluate(){

        const g = GameState;

        if(g.bugs.length > 8){
            return {
                message: "demasiados bugs en el sistema",
                effect: () => g.production -= 2
            };
        }

        if(g.coffee <= 1){
            return {
                message: "cafeína crítica detectada",
                effect: () => g.ram += 1
            };
        }

        if(g.sprintTime < 60){
            return {
                message: "el sprint está en zona de peligro",
                effect: null
            };
        }

        if(g.fridayDeploy){
            return {
                message: "esto no debería estar pasando un viernes",
                effect: null
            };
        }

        return null;
    },

    // 🧠 adapta mensaje al mood
    formatMessage(message){

        switch(this.mood){

            case "burnout":
                return `no puedo más. ${message}. esto es insostenible.`;

            case "toxic_senior_dev":
                return `${message}. ya te lo dije en la retro.`;

            case "anxious":
                return `hmm... ${message}. esto no pinta bien.`;

            case "focused":
                return `${message}. probablemente relacionado con arquitectura.`;

            case "calm":
            default:
                return `${message}.`;
        }
    },

    // 🧠 memoria ligera
    remember(msg){

        this.memory.lastMessages.push(msg);

        if(this.memory.lastMessages.length > 5){
            this.memory.lastMessages.shift();
        }
    },

    // ⏱ cooldown dinámico
    getCooldown(){

        switch(this.mood){

            case "burnout": return 2;
            case "toxic_senior_dev": return 3;
            case "anxious": return 4;
            case "focused": return 6;
            default: return 7;
        }
    }
};