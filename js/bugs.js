const Bugs = {

    create(){

        const editor =
            document.getElementById(
                "editor"
            );

        const id =
            GameState.nextBugId++;

        const width =
            editor.clientWidth;

        const height =
            editor.clientHeight;

        const speedMin =
            GameState.config.bugSpeedMin;

        const speedMax =
            GameState.config.bugSpeedMax;

        const speed =
            speedMin +
            Math.random() *
            (speedMax - speedMin);

        const angle =
            Math.random() *
            Math.PI * 2;

        const bug = {

            id,

            x:
                Math.random() *
                (width - 40) + 20,

            y:
                Math.random() *
                (height - 120) + 60,

            vx:
                Math.cos(angle) *
                speed,

            vy:
                Math.sin(angle) *
                speed,

            element:
                document.createElement("div")
        };

        bug.element.className =
            "bug";

        const sprites = [
            "🐛",
            "🐞",
            "🪲"
        ];

        bug.element.textContent =
            sprites[
                Math.floor(
                    Math.random() *
                    sprites.length
                )
            ];

        bug.element.addEventListener(
            "click",
            () => this.squash(id)
        );

        UI.entitiesLayer.appendChild(
            bug.element
        );

        GameState.bugs.push(
            bug
        );

        this.renderBug(bug);
    },

    renderBug(bug){

        bug.element.style.left =
            bug.x + "px";

        bug.element.style.top =
            bug.y + "px";
    },

    update(){

        if(
            !GameState.running ||
            GameState.freeze
        ){
            return;
        }

        const editor =
            document.getElementById(
                "editor"
            );

        const width =
            editor.clientWidth;

        const height =
            editor.clientHeight;

        for(
            let i =
                GameState.bugs.length - 1;
            i >= 0;
            i--
        ){

            const bug =
                GameState.bugs[i];

            bug.x += bug.vx;
            bug.y += bug.vy;

            this.renderBug(
                bug
            );

            const escaped =

                bug.x < -40 ||
                bug.x > width + 40 ||
                bug.y < -40 ||
                bug.y > height + 40;

            if(escaped){

                this.escape(
                    bug
                );
            }
        }
    },

    squash(id){

        if(
            !GameState.running
        ){
            return;
        }

        const index =
            GameState.bugs.findIndex(
                bug =>
                    bug.id === id
            );

        if(index === -1){
            return;
        }

        const bug =
            GameState.bugs[index];

        bug.element.style.transform =
            "translate(-50%,-50%) scale(1.8)";

        bug.element.style.opacity =
            "0";

        setTimeout(() => {

            bug.element.remove();

        },150);

        GameState.bugs.splice(
            index,
            1
        );

        GameState.score += 10;

        UI.pushTerminal(
            randomItem(
                TerminalMessages.bugFixed
            )
        );

        UI.updateHUD();
    },

    escape(bug){

        bug.element.remove();
    
        const index =
            GameState.bugs.indexOf(bug);
    
        if(index !== -1){
            GameState.bugs.splice(index, 1);
        }
    
        // 💥 impacto SOLO narrativo + ligero
        GameState.production -= 2;
        GameState.ram -= 1;
        GameState.coffee -= 5;
    
        UI.pushTerminal(
            randomItem(TerminalMessages.escaped)
        );
    
        if(Math.random() < 0.45){
            UI.pushSlack(getRandomSlackMessage());
        }
    
        this.checkFailure();
        UI.updateHUD();
    },

    checkFailure(){

        if(
            GameState.coffee <= 0
        ){

            UI.gameOver(
                "Developer Burnout ☕"
            );

            return;
        }

        if(
            GameState.production <= 0
        ){

            UI.gameOver(
                "Production Down 🔥"
            );

            return;
        }

        if(
            GameState.ram <= 0
        ){

            UI.gameOver(
                "Out Of Memory 🧠"
            );

            return;
        }

        if(
            GameState.sprintTime <= 0
        ){

            UI.gameOver(
                "Sprint Closed ⏳"
            );
        }
    },

    clearAll(){

        while(
            GameState.bugs.length
        ){

            const bug =
                GameState.bugs.pop();

            bug.element.remove();
        }
    }
};