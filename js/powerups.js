const Powerups = {

    create(type){

        const editor =
            document.getElementById("editor");

        const width =
            editor.clientWidth;

        const height =
            editor.clientHeight;

        const id =
            GameState.nextPowerupId++;

        const element =
            document.createElement("div");

        element.className =
            "powerup";

        if(type === "duck"){

            element.textContent = "🦆";
        }

        if(type === "stackoverflow"){

            element.textContent = "📚";
        }

        const powerup = {

            id,
            type,
            x:
                Math.random() *
                (width - 80) + 40,

            y:
                Math.random() *
                (height - 180) + 90,

            element
        };

        element.style.left =
            powerup.x + "px";

        element.style.top =
            powerup.y + "px";

        element.addEventListener(
            "click",
            () => this.activate(powerup)
        );

        UI.entitiesLayer.appendChild(
            element
        );

        GameState.powerups.push(
            powerup
        );

        setTimeout(() => {

            this.remove(
                powerup.id
            );

        },10000);
    },

    activate(powerup){

        if(!GameState.running){
            return;
        }

        if(
            powerup.type === "duck"
        ){

            GameState.freeze = true;

            UI.pushTerminal(
                randomItem(
                    TerminalMessages.duck
                )
            );

            UI.pushSlack(
                "🦆 Explaining issue to duck..."
            );

            setTimeout(() => {

                GameState.freeze = false;

                GameState.production =
                    Math.min(
                        100,
                        GameState.production + 10
                    );

                UI.pushTerminal(
                    randomItem(
                        TerminalMessages.duckSuccess
                    )
                );

                UI.updateHUD();

            }, GameState.config.duckDuration);
        }

        if(
            powerup.type === "stackoverflow"
        ){

            Bugs.clearAll();

            GameState.score += 50;

            UI.pushTerminal(
                randomItem(
                    TerminalMessages.stackOverflow
                )
            );

            setTimeout(() => {

                UI.pushTerminal(
                    randomItem(
                        TerminalMessages
                            .stackOverflowAftermath
                    )
                );

            },1000);

            UI.pushSlack(
                "Knowledge is power."
            );

            UI.updateHUD();
        }

        this.remove(
            powerup.id
        );
    },

    remove(id){

        const index =
            GameState.powerups.findIndex(
                p => p.id === id
            );

        if(index === -1){
            return;
        }

        const powerup =
            GameState.powerups[index];

        powerup.element.remove();

        GameState.powerups.splice(
            index,
            1
        );
    },

    spawnRandom(){

        if(
            !GameState.running
        ){
            return;
        }

        const roll =
            Math.random();

        if(
            roll <
            GameState.config.duckChance
        ){

            this.create("duck");

            return;
        }

        this.create(
            "stackoverflow"
        );
    }
};