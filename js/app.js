/* =====================================
   GAMESENSE AI
   APPLICATION CORE
===================================== */

const sourceCatalog = {
    flamengo:"https://www.flamengo.com.br/elencos/elenco-profissional",
    palmeiras:"https://www.palmeiras.com.br/elenco/",
    gremio:"https://gremio.net/futebol/profissional/elenco",
    internacional:"https://internacional.com.br/futebol/elenco",
    psg:"https://www.psg.fr/en/mens-football/squad",
    realMadrid:"https://www.realmadrid.com/en-US/football/first-team/players",
    manCity:"https://www.mancity.com/players/mens",
    bayern:"https://fcbayern.com/en/teams/first-team",
    brasil:"https://www.cbf.com.br/selecao-brasileira",
    argentina:"https://www.afa.com.ar/en/seleccion/posts/mens-national-team",
    franca:"https://www.fff.fr/selection/2-equipe-de-france/index.html",
    inglaterra:"https://www.englandfootball.com/england/mens-senior-team/squad"
};

const teamsCatalog = [
    team("Flamengo", "Clube", 88, 84, 90, 2.1, 16, 48, 0.9, 18, 12, 58, 530, 87, sourceCatalog.flamengo),
    team("Palmeiras", "Clube", 86, 87, 85, 1.8, 14, 45, 0.8, 20, 14, 55, 505, 85, sourceCatalog.palmeiras),
    team("Gremio", "Clube", 78, 80, 76, 1.5, 12, 39, 1.2, 19, 11, 51, 455, 82, sourceCatalog.gremio),
    team("Internacional", "Clube", 81, 82, 79, 1.6, 13, 41, 1.1, 21, 13, 53, 470, 83, sourceCatalog.internacional),
    team("PSG", "Clube", 94, 86, 92, 2.8, 18, 52, 0.9, 16, 10, 62, 610, 90, sourceCatalog.psg),
    team("Real Madrid", "Clube", 93, 88, 91, 2.4, 17, 51, 0.8, 17, 12, 59, 590, 89, sourceCatalog.realMadrid),
    team("Manchester City", "Clube", 95, 89, 93, 2.6, 18, 54, 0.7, 15, 11, 66, 680, 92, sourceCatalog.manCity),
    team("Bayern", "Clube", 91, 84, 87, 2.5, 17, 49, 1.0, 18, 12, 60, 570, 88, sourceCatalog.bayern),
    team("Brasil", "Selecao", 90, 85, 86, 2.2, 16, 50, 0.9, 19, 13, 57, 540, 87, sourceCatalog.brasil),
    team("Argentina", "Selecao", 89, 86, 88, 2.0, 15, 49, 0.8, 18, 14, 56, 535, 88, sourceCatalog.argentina),
    team("Franca", "Selecao", 92, 84, 87, 2.3, 16, 51, 1.0, 17, 12, 55, 520, 86, sourceCatalog.franca),
    team("Inglaterra", "Selecao", 87, 85, 84, 1.9, 14, 46, 0.9, 20, 13, 54, 500, 85, sourceCatalog.inglaterra)
];

const playersByTeam = {
    Flamengo:[
        player("Rossi", "Goleiro", 84, 0, 0, 7.2),
        player("Leo Pereira", "Zagueiro", 83, 2, 1, 7.1),
        player("Leo Ortiz", "Zagueiro", 82, 1, 2, 7.0),
        player("De Arrascaeta", "Meia", 88, 11, 14, 8.2),
        player("Pedro", "Atacante", 87, 24, 5, 8.1),
        player("Bruno Henrique", "Atacante", 84, 12, 7, 7.5)
    ],
    Palmeiras:[
        player("Carlos Miguel", "Goleiro", 83, 0, 0, 7.0),
        player("Gustavo Gomez", "Zagueiro", 85, 4, 1, 7.5),
        player("Murilo", "Zagueiro", 83, 3, 1, 7.2),
        player("Andreas Pereira", "Meia", 84, 7, 9, 7.6),
        player("Jhon Arias", "Atacante", 86, 10, 12, 7.9),
        player("Vitor Roque", "Atacante", 85, 16, 4, 7.7)
    ],
    Gremio:[
        player("Tiago Volpi", "Goleiro", 80, 0, 0, 6.9),
        player("Walter Kannemann", "Zagueiro", 81, 1, 0, 7.0),
        player("Jemerson", "Zagueiro", 80, 1, 1, 6.9),
        player("Dodi", "Volante", 78, 1, 3, 6.8),
        player("Cristian Olivera", "Atacante", 79, 7, 5, 7.0),
        player("Martin Braithwaite", "Atacante", 82, 14, 4, 7.4)
    ],
    Internacional:[
        player("Sergio Rochet", "Goleiro", 82, 0, 0, 7.1),
        player("Vitao", "Zagueiro", 80, 1, 1, 6.9),
        player("Gabriel Mercado", "Zagueiro", 79, 2, 1, 6.8),
        player("Alan Patrick", "Meia", 84, 10, 11, 7.6),
        player("Wesley", "Atacante", 81, 9, 6, 7.2),
        player("Enner Valencia", "Atacante", 83, 15, 5, 7.5)
    ],
    PSG:[
        player("Lucas Chevalier", "Goleiro", 84, 0, 0, 7.2),
        player("Achraf Hakimi", "Defensor", 87, 5, 8, 7.8),
        player("Marquinhos", "Defensor", 86, 3, 1, 7.5),
        player("Vitinha", "Meia", 88, 7, 9, 8.0),
        player("Ousmane Dembele", "Atacante", 89, 18, 14, 8.3),
        player("Khvicha Kvaratskhelia", "Atacante", 88, 16, 12, 8.1)
    ],
    "Real Madrid":[
        player("Courtois", "Goleiro", 90, 0, 0, 7.8),
        player("E. Militao", "Defensor", 86, 2, 1, 7.4),
        player("Bellingham", "Meia", 91, 17, 10, 8.5),
        player("Valverde", "Meia", 88, 8, 9, 8.0),
        player("Vini Jr.", "Atacante", 91, 21, 13, 8.4),
        player("Mbappe", "Atacante", 94, 33, 9, 8.8)
    ],
    "Manchester City":[
        player("Gianluigi Donnarumma", "Goleiro", 89, 0, 0, 7.6),
        player("Ruben Dias", "Defensor", 88, 2, 1, 7.7),
        player("Rodri", "Volante", 91, 8, 9, 8.4),
        player("Bernardo Silva", "Meia", 88, 9, 13, 8.1),
        player("Phil Foden", "Meia", 89, 18, 10, 8.3),
        player("Erling Haaland", "Atacante", 94, 36, 6, 8.7)
    ],
    Bayern:[
        player("Manuel Neuer", "Goleiro", 87, 0, 0, 7.4),
        player("Dayot Upamecano", "Defensor", 85, 2, 1, 7.2),
        player("Joshua Kimmich", "Meia", 88, 5, 12, 8.0),
        player("Jamal Musiala", "Meia", 90, 16, 11, 8.4),
        player("Michael Olise", "Atacante", 87, 14, 14, 8.2),
        player("Harry Kane", "Atacante", 92, 34, 8, 8.6)
    ],
    Brasil:[
        player("Ederson", "Goleiro", 88, 0, 0, 7.4),
        player("Marquinhos", "Zagueiro", 87, 2, 1, 7.6),
        player("Casemiro", "Volante", 86, 5, 3, 7.5),
        player("Vinicius Junior", "Atacante", 91, 18, 10, 8.4),
        player("Joao Pedro", "Atacante", 84, 11, 5, 7.5),
        player("Matheus Cunha", "Atacante", 84, 12, 7, 7.6)
    ],
    Argentina:[
        player("Emiliano Martinez", "Goleiro", 88, 0, 0, 7.7),
        player("Cristian Romero", "Zagueiro", 86, 2, 1, 7.5),
        player("Rodrigo De Paul", "Meia", 85, 4, 8, 7.7),
        player("Enzo Fernandez", "Meia", 86, 6, 9, 7.8),
        player("Lionel Messi", "Atacante", 93, 24, 16, 8.8),
        player("Lautaro Martinez", "Atacante", 88, 25, 5, 8.2)
    ],
    Franca:[
        player("Mike Maignan", "Goleiro", 87, 0, 0, 7.5),
        player("Ibrahima Konate", "Zagueiro", 85, 1, 0, 7.3),
        player("Aurelien Tchouameni", "Volante", 87, 4, 5, 7.7),
        player("Eduardo Camavinga", "Meia", 86, 3, 6, 7.6),
        player("Kylian Mbappe", "Atacante", 94, 32, 11, 8.8),
        player("Ousmane Dembele", "Atacante", 89, 18, 14, 8.3)
    ],
    Inglaterra:[
        player("Jordan Pickford", "Goleiro", 84, 0, 0, 7.2),
        player("John Stones", "Defensor", 86, 3, 2, 7.5),
        player("Declan Rice", "Meia", 88, 7, 8, 8.0),
        player("Jude Bellingham", "Meia", 91, 18, 10, 8.5),
        player("Harry Kane", "Atacante", 92, 35, 8, 8.6),
        player("Bukayo Saka", "Atacante", 89, 17, 12, 8.3)
    ]
};

const playersCatalog = Object.entries(playersByTeam).flatMap(([teamName, players]) => {
    const teamInfo = getTeam(teamName);

    return players.map(item => ({
        ...item,
        team:teamName,
        source:teamInfo.source,
        value:teamName + "::" + item.name
    }));
});

const history = [];

document.addEventListener("DOMContentLoaded", () => {
    initializeApp();
});

function initializeApp(){
    populateTeamSelects();
    updatePlayerOptions();
    renderDashboard(getDefaultDashboardData());
    setupEvents();
}

function setupEvents(){
    byId("generatePrediction")?.addEventListener("click", handlePrediction);
    byId("startAnalysis")?.addEventListener("click", () => {
        byId("analysis")?.scrollIntoView({ behavior:"smooth", block:"start" });
    });
    byId("homeTeam")?.addEventListener("change", updatePlayerOptions);
    byId("awayTeam")?.addEventListener("change", updatePlayerOptions);
    byId("player")?.addEventListener("change", (event) => {
        const playerInfo = getPlayerByValue(event.target.value);

        if(playerInfo){
            updatePlayerModal(playerInfo);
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

    teamsCatalog.forEach((item, index) => {
        homeTeam.appendChild(createOption(item.name, item.name));
        awayTeam.appendChild(createOption(item.name, item.name));

        if(index === 0){
            homeTeam.value = item.name;
        }

        if(index === 1){
            awayTeam.value = item.name;
        }
    });
}

function updatePlayerOptions(){
    const playerSelect = byId("player");
    const homeName = byId("homeTeam")?.value;
    const awayName = byId("awayTeam")?.value;

    if(!playerSelect || !homeName || !awayName){
        return;
    }

    playerSelect.innerHTML = "";
    [homeName, awayName].forEach(teamName => {
        const group = document.createElement("optgroup");
        group.label = teamName;

        getPlayersByTeam(teamName).forEach(item => {
            group.appendChild(createOption(item.value, item.name + " - " + item.position));
        });

        playerSelect.appendChild(group);
    });

    const firstPlayer = getPlayerByValue(playerSelect.value);

    if(firstPlayer){
        updatePlayerModal(firstPlayer);
    }
}

function handlePrediction(){
    const homeName = byId("homeTeam")?.value;
    const awayName = byId("awayTeam")?.value;
    const selectedPlayer = getPlayerByValue(byId("player")?.value);

    if(!homeName || !awayName || homeName === awayName){
        showToast("Escolha duas equipes diferentes.");
        return;
    }

    showLoading(true);

    window.setTimeout(() => {
        const match = buildMatch(homeName, awayName);
        const prediction = generatePrediction(match);

        updateMainPrediction(match, prediction, selectedPlayer);
        updateCharts(match, prediction);
        addHistory(match, prediction, selectedPlayer);
        renderHistory();
        renderSingleMatch(match, prediction, selectedPlayer);
        showLoading(false);
        showToast("Analise gerada com dados oficiais de elenco.");
    }, 450);
}

function buildMatch(homeName, awayName){
    const home = getTeam(homeName);
    const away = getTeam(awayName);

    return {
        home:home.name,
        away:away.name,
        homeStats:pickStats(home),
        awayStats:pickStats(away),
        homeDetails:home,
        awayDetails:away
    };
}

function pickStats(item){
    return {
        attack:item.attack,
        defense:item.defense,
        form:item.form,
        goalsAvg:item.goalsAvg
    };
}

function updateMainPrediction(match, prediction, selectedPlayer){
    setText("winProbability", prediction.probabilities.home);
    setText("expectedGoals", prediction.metrics.expectedGoals.total.toFixed(2));
    setText("corners", prediction.metrics.corners);
    setText("cards", prediction.metrics.cards);

    const playerText = selectedPlayer
        ? " Jogador em destaque: " + selectedPlayer.name + " (" + selectedPlayer.team + "), nota " + selectedPlayer.rating + "."
        : "";

    setText(
        "aiSummary",
        prediction.analysis + playerText + " Elencos baseados nas paginas oficiais das equipes/federacoes."
    );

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

    if(selectedPlayer){
        updatePlayerModal(selectedPlayer);
    }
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
        const enriched = enrichMatch(firstMatch);
        updateMainPrediction(enriched, prediction, getPlayersByTeam(enriched.home)[0]);
        updateCharts(enriched, prediction);
    }
}

function renderSingleMatch(match, prediction, selectedPlayer){
    const matchesContainer = byId("matchesContainer");

    if(!matchesContainer){
        return;
    }

    matchesContainer.innerHTML = "";
    renderMatchCard(matchesContainer, match, prediction, byId("competition")?.value || "Confronto", selectedPlayer);
}

function renderMatchCard(container, match, prediction, league, selectedPlayer){
    const homePlayers = getPlayersByTeam(match.home).map(item => item.name).join(", ");
    const awayPlayers = getPlayersByTeam(match.away).map(item => item.name).join(", ");
    const highlighted = selectedPlayer
        ? "<p><strong>Destaque:</strong> " + selectedPlayer.name + " (" + selectedPlayer.team + ")</p>"
        : "";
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
            ${highlighted}
            <p><strong>${match.home}:</strong> ${homePlayers}</p>
            <p><strong>${match.away}:</strong> ${awayPlayers}</p>
            <div class="source-links">
                <a href="${match.homeDetails.source}" target="_blank" rel="noopener">Fonte ${match.home}</a>
                <a href="${match.awayDetails.source}" target="_blank" rel="noopener">Fonte ${match.away}</a>
            </div>
        </div>
    `;

    container.appendChild(card);
}

function addHistory(match, prediction, selectedPlayer){
    history.unshift({
        title:match.home + " x " + match.away,
        result:prediction.probabilities.home + " / " + prediction.probabilities.draw + " / " + prediction.probabilities.away,
        confidence:prediction.confidence,
        player:selectedPlayer ? selectedPlayer.name : "Sem destaque"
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
            <small>${item.player} | Confianca: ${item.confidence}</small>
        </div>
    `).join("");
}

function updatePlayerModal(item){
    setText("modalPlayerName", item.name);
    setText("modalPlayerTeam", item.team + " | " + item.position);
    setText("overall", item.overall);
    setText("goals", item.goals);
    setText("assists", item.assists);
    setText("rating", item.rating);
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

function getTeam(name){
    return teamsCatalog.find(item => item.name === name);
}

function getPlayersByTeam(teamName){
    return playersCatalog.filter(item => item.team === teamName);
}

function getPlayerByValue(value){
    return playersCatalog.find(item => item.value === value);
}

function team(name, type, attack, defense, form, goalsAvg, shots, accuracy, goalsAgainst, tackles, interceptions, possession, passes, passAccuracy, source){
    return {
        name, type, attack, defense, form, goalsAvg, shots, accuracy,
        goalsAgainst, tackles, interceptions, possession, passes, passAccuracy, source
    };
}

function player(name, position, overall, goals, assists, rating){
    return { name, position, overall, goals, assists, rating };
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
