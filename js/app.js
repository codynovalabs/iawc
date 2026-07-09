/* =====================================
   GAMESENSE AI
   APPLICATION CORE
===================================== */

const teamsCatalog = [
    { name:"Flamengo", type:"Clube", attack:88, defense:84, form:90, goalsAvg:2.1, shots:16, accuracy:48, goalsAgainst:0.9, tackles:18, interceptions:12, possession:58, passes:530, passAccuracy:87 },
    { name:"Palmeiras", type:"Clube", attack:86, defense:87, form:85, goalsAvg:1.8, shots:14, accuracy:45, goalsAgainst:0.8, tackles:20, interceptions:14, possession:55, passes:505, passAccuracy:85 },
    { name:"Gremio", type:"Clube", attack:78, defense:80, form:76, goalsAvg:1.5, shots:12, accuracy:39, goalsAgainst:1.2, tackles:19, interceptions:11, possession:51, passes:455, passAccuracy:82 },
    { name:"Internacional", type:"Clube", attack:81, defense:82, form:79, goalsAvg:1.6, shots:13, accuracy:41, goalsAgainst:1.1, tackles:21, interceptions:13, possession:53, passes:470, passAccuracy:83 },
    { name:"PSG", type:"Clube", attack:94, defense:86, form:92, goalsAvg:2.8, shots:18, accuracy:52, goalsAgainst:0.9, tackles:16, interceptions:10, possession:62, passes:610, passAccuracy:90 },
    { name:"Real Madrid", type:"Clube", attack:93, defense:88, form:91, goalsAvg:2.4, shots:17, accuracy:51, goalsAgainst:0.8, tackles:17, interceptions:12, possession:59, passes:590, passAccuracy:89 },
    { name:"Manchester City", type:"Clube", attack:95, defense:89, form:93, goalsAvg:2.6, shots:18, accuracy:54, goalsAgainst:0.7, tackles:15, interceptions:11, possession:66, passes:680, passAccuracy:92 },
    { name:"Bayern", type:"Clube", attack:91, defense:84, form:87, goalsAvg:2.5, shots:17, accuracy:49, goalsAgainst:1.0, tackles:18, interceptions:12, possession:60, passes:570, passAccuracy:88 },
    { name:"Brasil", type:"Selecao", attack:90, defense:85, form:86, goalsAvg:2.2, shots:16, accuracy:50, goalsAgainst:0.9, tackles:19, interceptions:13, possession:57, passes:540, passAccuracy:87 },
    { name:"Argentina", type:"Selecao", attack:89, defense:86, form:88, goalsAvg:2.0, shots:15, accuracy:49, goalsAgainst:0.8, tackles:18, interceptions:14, possession:56, passes:535, passAccuracy:88 },
    { name:"Franca", type:"Selecao", attack:92, defense:84, form:87, goalsAvg:2.3, shots:16, accuracy:51, goalsAgainst:1.0, tackles:17, interceptions:12, possession:55, passes:520, passAccuracy:86 },
    { name:"Inglaterra", type:"Selecao", attack:87, defense:85, form:84, goalsAvg:1.9, shots:14, accuracy:46, goalsAgainst:0.9, tackles:20, interceptions:13, possession:54, passes:500, passAccuracy:85 }
];

const playersCatalog = [
    { name:"Pedro", team:"Flamengo", overall:86, goals:18, assists:5, rating:7.8 },
    { name:"Raphael Veiga", team:"Palmeiras", overall:85, goals:12, assists:10, rating:7.7 },
    { name:"Luis Suarez", team:"Gremio", overall:87, goals:20, assists:8, rating:8.0 },
    { name:"Alan Patrick", team:"Internacional", overall:84, goals:10, assists:11, rating:7.6 },
    { name:"Kylian Mbappe", team:"PSG", overall:94, goals:32, assists:9, rating:8.7 },
    { name:"Vinicius Junior", team:"Real Madrid", overall:91, goals:21, assists:12, rating:8.4 },
    { name:"Erling Haaland", team:"Manchester City", overall:93, goals:35, assists:6, rating:8.5 },
    { name:"Harry Kane", team:"Bayern", overall:92, goals:34, assists:9, rating:8.6 },
    { name:"Neymar Jr", team:"Brasil", overall:90, goals:14, assists:13, rating:8.3 },
    { name:"Lionel Messi", team:"Argentina", overall:93, goals:24, assists:16, rating:8.8 },
    { name:"Antoine Griezmann", team:"Franca", overall:88, goals:15, assists:12, rating:8.1 },
    { name:"Jude Bellingham", team:"Inglaterra", overall:90, goals:19, assists:10, rating:8.4 }
];

const history = [];

document.addEventListener("DOMContentLoaded", () => {
    initializeApp();
});

function initializeApp(){
    populateTeamSelects();
    populatePlayerSelect();
    renderDashboard(getDefaultDashboardData());
    setupEvents();
    updatePlayerModal(playersCatalog[0]);
}

function setupEvents(){
    byId("generatePrediction")?.addEventListener("click", handlePrediction);
    byId("startAnalysis")?.addEventListener("click", () => {
        byId("analysis")?.scrollIntoView({ behavior:"smooth", block:"start" });
    });
    byId("player")?.addEventListener("change", (event) => {
        const player = playersCatalog.find(item => item.name === event.target.value);
        if(player){
            updatePlayerModal(player);
        }
    });
    byId("closeModal")?.addEventListener("click", () => {
        byId("playerModal")?.classList.add("hidden");
    });
}

function populateTeamSelects(){
    const homeTeam = byId("homeTeam");
    const awayTeam = byId("awayTeam");

    if(!homeTeam || !awayTeam){
        return;
    }

    teamsCatalog.forEach((team, index) => {
        homeTeam.appendChild(createOption(team.name, team.name));
        awayTeam.appendChild(createOption(team.name, team.name));

        if(index === 0){
            homeTeam.value = team.name;
        }

        if(index === 1){
            awayTeam.value = team.name;
        }
    });
}

function populatePlayerSelect(){
    const playerSelect = byId("player");

    if(!playerSelect){
        return;
    }

    playersCatalog.forEach((player, index) => {
        playerSelect.appendChild(createOption(player.name, player.name));

        if(index === 0){
            playerSelect.value = player.name;
        }
    });
}

function handlePrediction(){
    const homeName = byId("homeTeam")?.value;
    const awayName = byId("awayTeam")?.value;

    if(!homeName || !awayName || homeName === awayName){
        showToast("Escolha duas equipes diferentes.");
        return;
    }

    showLoading(true);

    window.setTimeout(() => {
        const match = buildMatch(homeName, awayName);
        const prediction = generatePrediction(match);

        updateMainPrediction(match, prediction);
        updateCharts(match, prediction);
        addHistory(match, prediction);
        renderHistory();
        renderSingleMatch(match, prediction);
        showLoading(false);
        showToast("Analise gerada com sucesso.");
    }, 450);
}

function buildMatch(homeName, awayName){
    const home = teamsCatalog.find(team => team.name === homeName);
    const away = teamsCatalog.find(team => team.name === awayName);

    return {
        home: home.name,
        away: away.name,
        homeStats: pickStats(home),
        awayStats: pickStats(away),
        homeDetails: home,
        awayDetails: away
    };
}

function pickStats(team){
    return {
        attack: team.attack,
        defense: team.defense,
        form: team.form,
        goalsAvg: team.goalsAvg
    };
}

function updateMainPrediction(match, prediction){
    setText("winProbability", prediction.probabilities.home);
    setText("expectedGoals", prediction.metrics.expectedGoals.total.toFixed(2));
    setText("corners", prediction.metrics.corners);
    setText("cards", prediction.metrics.cards);
    setText("aiSummary", prediction.analysis);

    updateProgress("home", prediction.probabilities.home);
    updateProgress("draw", prediction.probabilities.draw);
    updateProgress("away", prediction.probabilities.away);

    setText("attackGoals", match.homeStats.goalsAvg.toFixed(1));
    setText("shots", match.homeDetails.shots);
    setText("accuracy", match.homeDetails.accuracy + "%");
    setText("goalsAgainst", match.homeDetails.goalsAgainst.toFixed(1));
    setText("tackles", match.homeDetails.tackles);
    setText("interceptions", match.homeDetails.interceptions);
    setText("possession", match.homeDetails.possession + "%");
    setText("passes", match.homeDetails.passes);
    setText("passAccuracy", match.homeDetails.passAccuracy + "%");

    updateConfidence(prediction.confidence);
}

function updateProgress(type, value){
    const progress = byId(type + "Progress");
    const percent = byId(type + "Percent");

    if(progress){
        progress.style.width = value;
    }

    if(percent){
        percent.textContent = value;
    }
}

function updateCharts(match, prediction){
    createProbabilityChart(prediction);
    createPerformanceChart(match);
    createRadarChart(match);
    createBarChart(match);
}

function renderDashboard(data){
    const matchesContainer = byId("matchesContainer");

    if(!matchesContainer){
        return;
    }

    matchesContainer.innerHTML = "";

    data.matches.forEach(match => {
        renderMatchCard(matchesContainer, match, generatePrediction(match), data.league);
    });

    const firstMatch = data.matches[0];

    if(firstMatch){
        const prediction = generatePrediction(firstMatch);
        updateMainPrediction(enrichMatch(firstMatch), prediction);
        updateCharts(enrichMatch(firstMatch), prediction);
    }
}

function renderSingleMatch(match, prediction){
    const matchesContainer = byId("matchesContainer");

    if(!matchesContainer){
        return;
    }

    matchesContainer.innerHTML = "";
    renderMatchCard(matchesContainer, match, prediction, byId("competition")?.value || "Confronto");
}

function renderMatchCard(container, match, prediction, league){
    const card = document.createElement("div");
    card.className = "match-card card";
    card.innerHTML = `
        <div class="match-header">
            <h3>${league}</h3>
            <span>${prediction.confidence}</span>
        </div>
        <div class="match-teams">
            <div class="team"><div class="team-name">${match.home}</div></div>
            <div class="vs">VS</div>
            <div class="team"><div class="team-name">${match.away}</div></div>
        </div>
        <div class="prediction">
            <h4>Previsao IA</h4>
            <p>${prediction.home}: ${prediction.probabilities.home}</p>
            <p>Empate: ${prediction.probabilities.draw}</p>
            <p>${prediction.away}: ${prediction.probabilities.away}</p>
        </div>
        <div class="ai-analysis">
            <h4>Analise Inteligente</h4>
            <p>${prediction.analysis}</p>
        </div>
    `;

    container.appendChild(card);
}

function addHistory(match, prediction){
    history.unshift({
        title: match.home + " x " + match.away,
        result: prediction.probabilities.home + " / " + prediction.probabilities.draw + " / " + prediction.probabilities.away,
        confidence: prediction.confidence
    });

    if(history.length > 6){
        history.pop();
    }
}

function renderHistory(){
    const container = byId("historyContainer");

    if(!container){
        return;
    }

    container.innerHTML = history.map(item => `
        <div class="history-item">
            <strong>${item.title}</strong>
            <span>${item.result}</span>
            <small>Confianca: ${item.confidence}</small>
        </div>
    `).join("");
}

function updatePlayerModal(player){
    setText("modalPlayerName", player.name);
    setText("modalPlayerTeam", player.team);
    setText("overall", player.overall);
    setText("goals", player.goals);
    setText("assists", player.assists);
    setText("rating", player.rating);
}

function getDefaultDashboardData(){
    return {
        league:"Jogos em analise",
        matches:[
            buildMatch("Flamengo", "Palmeiras"),
            buildMatch("Brasil", "Argentina"),
            buildMatch("Real Madrid", "Manchester City"),
            buildMatch("Franca", "Inglaterra")
        ]
    };
}

function enrichMatch(match){
    return buildMatch(match.home, match.away);
}

function createOption(value, label){
    const option = document.createElement("option");
    option.value = value;
    option.textContent = label;
    return option;
}

function showLoading(visible){
    byId("loadingOverlay")?.classList.toggle("hidden", !visible);
}

function showToast(message){
    const toast = byId("toast");
    const text = byId("toastMessage");

    if(!toast || !text){
        return;
    }

    text.textContent = message;
    toast.classList.remove("hidden");

    window.setTimeout(() => {
        toast.classList.add("hidden");
    }, 2600);
}

function setText(id, value){
    const element = byId(id);

    if(element){
        element.textContent = value;
    }
}

function byId(id){
    return document.getElementById(id);
}
