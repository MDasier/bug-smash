const UI = {

    scoreEl:
        document.getElementById("score"),

    coffeeEl:
        document.getElementById("coffeeMeter"),

    productionEl:
        document.getElementById("productionStatus"),

    ramEl:
        document.getElementById("ramValue"),

    sprintEl:
        document.getElementById("sprintTimer"),

    slackEl:
        document.getElementById("slackFeed"),

    terminalEl:
        document.getElementById("terminalLog"),

    entitiesLayer:
        document.getElementById("entitiesLayer"),

    gameOverEl:
        document.getElementById("gameOver"),

    gameOverReasonEl:
        document.getElementById("gameOverReason"),

    finalScoreEl:
        document.getElementById("finalScore"),

    eventBanner:
        document.getElementById("eventBanner"),

    // 🆕 MODAL SYSTEM
    modalEl: null,

    init(){

        // crea modal dinámico
        this.modalEl =
            document.createElement("div");

        this.modalEl.className =
            "modal hidden";

        document.body.appendChild(
            this.modalEl
        );
    },

    updateHUD(){

        this.scoreEl.textContent =
            GameState.score;

        this.coffeeEl.innerHTML =
            this.getCoffeeBar(GameState.coffee);

        const status =
            getProductionStatus(
                GameState.production
            );

        this.productionEl.textContent =
            status.label;

        this.productionEl.className =
            "value " + status.css;

        this.ramEl.textContent =
            Math.max(
                0,
                Math.floor(GameState.ram)
            ) + "%";

        this.sprintEl.textContent =
            formatTime(
                Math.max(
                    0,
                    GameState.sprintTime
                )
            );
    },

    getCoffeeBar(value){

        const bars = 20;
        const filled = Math.round((value / 100) * bars);
        const empty = bars - filled;
    
        const color =
            value > 60 ? "#3fb950" :
            value > 30 ? "#d29922" :
            "#f85149";
    
        return `
            <div style="
                width:100%;
                height:10px;
                background:#161b22;
                border-radius:6px;
                overflow:hidden;
            ">
                <div style="
                    width:${(value)}%;
                    height:100%;
                    background:${color};
                    transition:width 0.3s ease;
                "></div>
            </div>
            <div style="
                font-size:11px;
                margin-top:4px;
                opacity:0.8;
            ">
                ${Math.round(value)}% energy
            </div>
        `;
    },

    pushTerminal(message){

        GameState.terminalLogs.push(
            message
        );

        GameState.terminalLogs =
            GameState.terminalLogs.slice(-8);

        this.renderTerminal();
    },

    renderTerminal(){

        this.terminalEl.innerHTML = "";

        GameState.terminalLogs.forEach(
            line => {

                const div =
                    document.createElement("div");

                div.textContent = line;

                this.terminalEl.appendChild(
                    div
                );
            }
        );

        this.terminalEl.scrollTop =
            this.terminalEl.scrollHeight;
    },

    pushSlack(message){

        GameState.slackMessages.push(
            message
        );

        GameState.slackMessages =
            GameState.slackMessages.slice(-6);

        this.renderSlack();
    },

    renderSlack(){

        this.slackEl.innerHTML = "";

        GameState.slackMessages.forEach(
            line => {

                const div =
                    document.createElement("div");

                div.textContent = line;

                this.slackEl.appendChild(
                    div
                );
            }
        );

        this.slackEl.scrollTop =
            this.slackEl.scrollHeight;
    },

    showIntroModal(){

        GameState.freeze = true;
        GameState.running = false;

        this.showModal(
            `📞 Incoming Call - Team Lead
                
"Hey dev 👋

Production is unstable and bugs are escaping.

Your mission:
- Fix bugs 🐛
- Keep coffee ☕ high
- Maintain production 🧠

Good luck. You're on your own now."
            `,
            [
                {
                    label: "Accept mission",
                    onClick: () => {

                        GameState.freeze = false;
                        GameState.running = true;

                        this.hideModal();
                        startGameSystems();
                    }
                }
            ]
        );
    },

    showBanner(text){

        this.eventBanner.textContent =
            text;

        this.eventBanner.classList.remove(
            "hidden"
        );
    },

    hideBanner(){

        this.eventBanner.classList.add(
            "hidden"
        );
    },

    gameOver(reason){

        GameState.running = false;

        this.gameOverReasonEl.textContent =
            reason;

        this.finalScoreEl.textContent =
            GameState.score;

        this.gameOverEl.classList.remove(
            "hidden"
        );
    },

    // 🆕 GENERIC EVENT MODAL
    showModal(text, options = []){

        this.init();
    
        const el = this.modalEl;
    
        el.style.cssText = `
            position: fixed;
            padding: 16px;
            inset: 0;
            display: flex;
            justify-content: center;
            align-items: center;
            background: rgba(0,0,0,0.85);
            z-index: 999999;
        `;
    
        el.innerHTML = "";
    
        const box = document.createElement("div");
        box.style.background = "#161b22";
        box.style.padding = "20px";
        box.style.borderRadius = "12px";
        box.style.minWidth = "260px";
        box.style.color = "#fff";
        box.style.textAlign = "center";
    
        const msg = document.createElement("div");
        msg.textContent = text;
        msg.style.marginBottom = "12px";
        msg.style.whiteSpace = "pre-wrap"; 
        msg.style.textAlign = "left"; 
    
        box.appendChild(msg);
    
        options.forEach(opt => {
    
            const btn = document.createElement("button");
            btn.textContent = opt.label;
    
            btn.style.width = "100%";
            btn.style.marginTop = "8px";
            btn.style.padding = "10px";
            btn.style.borderRadius = "8px";
            btn.style.border = "none";
            btn.style.cursor = "pointer";
    
            btn.onclick = () => {
                opt.onClick?.();
                this.hideModal();
            };
    
            box.appendChild(btn);
        });
    
        el.appendChild(box);
    },

    hideModal(){
        if(!this.modalEl) return;
        this.modalEl.style.display = "none";
    }
};