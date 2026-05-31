const Events = {

    active: null,
    interval: null,

    start(){

        if(this.interval) return;

        this.interval = setInterval(() => {

            if(!GameState.running) return;
            if(!GameState.ready) return;
            if(GameState.freeze) return;
            if(this.active) return;

            const roll = Math.random();

            if(roll < 0.08){
                this.triggerRandom();
            }

        }, 12000);
    },

    triggerRandom(){

        const pool = [
            this.teamsCall,
            this.quickCall,
            this.standup,
            this.dockerWhale,
            this.stackOverflowDown
        ];

        const event =
            pool[Math.floor(Math.random() * pool.length)];

        event.call(this);
    },

    // 📞 TEAMS CALL
    teamsCall(){

        this.active = "teams";
        GameState.freeze = true;

        UI.showModal(
`📞 Incoming Teams Call

CTO:
"Why is production unstable again?"`,
        [
            {
                label: "Apologize",
                onClick: () => {

                    GameState.production =
                        Math.max(0, GameState.production - 5);

                    UI.pushSlack("Player apologized to CTO");

                    this.end();
                }
            },
            {
                label: "Blame microservices",
                onClick: () => {

                    GameState.score += 10;

                    UI.pushSlack("Blamed microservices architecture");

                    this.end();
                }
            }
        ]);
    },

    // ☕ QUICK CALL
    quickCall(){

        this.active = "quick";
        GameState.freeze = true;

        UI.showModal(
`📞 Quick Call Request

"Can you join for 5 minutes?"`,
        [
            {
                label: "Join",
                onClick: () => {

                    GameState.sprintTime -= 30;

                    UI.pushSlack("Lost 30s to meeting");

                    this.end();
                }
            },
            {
                label: "Ignore",
                onClick: () => {

                    GameState.score += 5;

                    UI.pushSlack("Avoided meeting");

                    this.end();
                }
            }
        ]);
    },

    // 🧑‍💻 STANDUP
    standup(){

        this.active = "standup";
        GameState.freeze = true;

        UI.showModal(
`🧑‍💻 Daily Standup

What did you do yesterday?`,
        [
            { label: "Bugs fixed", onClick: () => this.end() },
            { label: "Incidents", onClick: () => this.end() },
            { label: "Other", onClick: () => this.end() }
        ]);
    },

    // 🐳 DOCKER WHALE (non blocking event)
    dockerWhale(){

        UI.pushTerminal("🐳 Docker whale appeared");

        GameState.production =
            Math.min(100, GameState.production + 5);
    },

    // 📚 STACKOVERFLOW DOWN
    stackOverflowDown(){

        this.active = "so-down";
        GameState.freeze = true;

        UI.pushTerminal("StackOverflow is down...");

        setTimeout(() => {

            GameState.freeze = false;
            this.active = null;

            UI.pushTerminal("Back online.");

        }, 8000);
    },

    end(){

        GameState.freeze = false;
        this.active = null;

        UI.hideModal();
    }
};