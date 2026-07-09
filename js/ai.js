/* =====================================
   GAMESENSE AI
   PREDICTIVE ENGINE
===================================== */

function generatePrediction(match){
    const home = match.homeStats;
    const away = match.awayStats;

    const homePower = calculateTeamPower(home) + 4;
    const awayPower = calculateTeamPower(away);
    const totalPower = Math.max(homePower + awayPower, 1);
    const balance = Math.abs(homePower - awayPower);
    const drawChance = clamp(30 - balance * 0.45, 16, 30);
    const remaining = 100 - drawChance;

    const homeChance = (homePower / totalPower) * remaining;
    const awayChance = remaining - homeChance;
    const rounded = normalizePercentages(homeChance, drawChance, awayChance);
    const expectedGoals = calculateExpectedGoals(home, away);
    const confidence = calculateConfidence(homePower, awayPower);

    return {
        home: match.home,
        away: match.away,
        probabilities: {
            home: formatPercent(rounded.home),
            draw: formatPercent(rounded.draw),
            away: formatPercent(rounded.away)
        },
        metrics: {
            homePower: round(homePower, 1),
            awayPower: round(awayPower, 1),
            expectedGoals: expectedGoals,
            corners: calculateCorners(home, away),
            cards: calculateCards(home, away),
            winProbability: rounded.home
        },
        confidence: confidence,
        analysis: generateAnalysis(match, homePower, awayPower, expectedGoals)
    };
}

function calculateTeamPower(stats){
    return (
        stats.attack * 0.35 +
        stats.defense * 0.30 +
        stats.form * 0.25 +
        (stats.goalsAvg * 10) * 0.10
    );
}

function calculateConfidence(home, away){
    const difference = Math.abs(home - away);

    if(difference >= 20){
        return "Alta";
    }

    if(difference >= 10){
        return "Media";
    }

    return "Baixa";
}

function calculateExpectedGoals(home, away){
    const homeXg =
        (home.goalsAvg * 0.65) +
        ((100 - away.defense) / 100) +
        (home.attack / 120);

    const awayXg =
        (away.goalsAvg * 0.55) +
        ((100 - home.defense) / 120) +
        (away.attack / 145);

    return {
        home: round(homeXg, 2),
        away: round(awayXg, 2),
        total: round(homeXg + awayXg, 2)
    };
}

function calculateCorners(home, away){
    return Math.max(
        5,
        Math.round(
            (home.attack + away.attack) / 18 +
            (home.form + away.form) / 60
        )
    );
}

function calculateCards(home, away){
    const pressure = Math.abs(
        homePowerFallback(home) - homePowerFallback(away)
    );

    return round(2.6 + pressure / 25, 1);
}

function homePowerFallback(stats){
    return stats.attack * 0.45 + stats.defense * 0.25 + stats.form * 0.30;
}

function generateAnalysis(match, homePower, awayPower, expectedGoals){
    const favorite = homePower >= awayPower ? match.home : match.away;
    const gap = Math.abs(homePower - awayPower);
    const tone = gap < 6
        ? "confronto equilibrado, com margem curta entre as equipes"
        : "vantagem estatistica clara nos indicadores analisados";

    return (
        favorite + " chega como equipe com melhor indice preditivo. " +
        "O modelo encontrou " + tone + ". " +
        "Projecao de gols esperados: " +
        match.home + " " + expectedGoals.home + " xG, " +
        match.away + " " + expectedGoals.away + " xG."
    );
}

function formatPercent(value){
    return Math.round(value) + "%";
}

function clamp(value, min, max){
    return Math.min(Math.max(value, min), max);
}

function round(value, decimals){
    const factor = Math.pow(10, decimals);
    return Math.round(value * factor) / factor;
}

function normalizePercentages(home, draw, away){
    const rounded = {
        home: Math.round(home),
        draw: Math.round(draw),
        away: Math.round(away)
    };

    const difference = 100 - (rounded.home + rounded.draw + rounded.away);
    rounded.home += difference;

    return rounded;
}
