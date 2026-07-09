/* =====================================
   GAMESENSE AI
   CHART ENGINE
===================================== */

let probabilityChart = null;
let performanceChart = null;
let radarChart = null;
let barChart = null;

function createProbabilityChart(prediction){
    const canvas = document.getElementById("probabilityChart");

    if(!canvas){
        return;
    }

    if(typeof Chart === "undefined"){
        drawDoughnutFallback(canvas, [
            parseInt(prediction.probabilities.home, 10),
            parseInt(prediction.probabilities.draw, 10),
            parseInt(prediction.probabilities.away, 10)
        ], [prediction.home, "Empate", prediction.away]);
        return;
    }

    if(probabilityChart){
        probabilityChart.destroy();
    }

    probabilityChart = new Chart(canvas, {
        type:"doughnut",
        data:{
            labels:[prediction.home, "Empate", prediction.away],
            datasets:[{
                data:[
                    parseInt(prediction.probabilities.home, 10),
                    parseInt(prediction.probabilities.draw, 10),
                    parseInt(prediction.probabilities.away, 10)
                ],
                backgroundColor:["#2D7FF9", "#FFC107", "#00D26A"],
                borderWidth:0
            }]
        },
        options:{
            responsive:true,
            maintainAspectRatio:false,
            plugins:{
                legend:{ position:"bottom", labels:{ color:"#FFFFFF" } }
            }
        }
    });
}

function createPerformanceChart(match){
    const canvas = document.getElementById("performanceChart");

    if(!canvas){
        return;
    }

    if(typeof Chart === "undefined"){
        drawRadarFallback(canvas, match);
        return;
    }

    if(performanceChart){
        performanceChart.destroy();
    }

    performanceChart = new Chart(canvas, {
        type:"radar",
        data:getRadarData(match),
        options:getRadarOptions()
    });
}

function createRadarChart(match){
    const canvas = document.getElementById("radarChart");

    if(!canvas){
        return;
    }

    if(typeof Chart === "undefined"){
        drawRadarFallback(canvas, match);
        return;
    }

    if(radarChart){
        radarChart.destroy();
    }

    radarChart = new Chart(canvas, {
        type:"radar",
        data:getRadarData(match),
        options:getRadarOptions()
    });
}

function createBarChart(match){
    const canvas = document.getElementById("barChart");

    if(!canvas){
        return;
    }

    if(typeof Chart === "undefined"){
        drawBarFallback(canvas, match);
        return;
    }

    if(barChart){
        barChart.destroy();
    }

    barChart = new Chart(canvas, {
        type:"bar",
        data:{
            labels:["Ataque", "Defesa", "Forma", "Gols"],
            datasets:[
                {
                    label:match.home,
                    data:[
                        match.homeStats.attack,
                        match.homeStats.defense,
                        match.homeStats.form,
                        match.homeStats.goalsAvg * 30
                    ],
                    backgroundColor:"#2D7FF9"
                },
                {
                    label:match.away,
                    data:[
                        match.awayStats.attack,
                        match.awayStats.defense,
                        match.awayStats.form,
                        match.awayStats.goalsAvg * 30
                    ],
                    backgroundColor:"#00D26A"
                }
            ]
        },
        options:{
            responsive:true,
            maintainAspectRatio:false,
            plugins:{
                legend:{ labels:{ color:"#FFFFFF" } }
            },
            scales:{
                x:{ ticks:{ color:"#AAB5C5" }, grid:{ color:"rgba(255,255,255,.06)" } },
                y:{ beginAtZero:true, max:100, ticks:{ color:"#AAB5C5" }, grid:{ color:"rgba(255,255,255,.06)" } }
            }
        }
    });
}

function updateConfidence(confidence){
    const element = document.querySelector("#aiConfidence");

    if(!element){
        return;
    }

    element.innerHTML = "Confianca IA: <strong>" + confidence + "</strong>";
}

function getRadarData(match){
    return {
        labels:["Ataque", "Defesa", "Forma", "Gols", "Regularidade"],
        datasets:[
            {
                label:match.home,
                data:[
                    match.homeStats.attack,
                    match.homeStats.defense,
                    match.homeStats.form,
                    match.homeStats.goalsAvg * 30,
                    (match.homeStats.attack + match.homeStats.defense + match.homeStats.form) / 3
                ],
                borderColor:"#2D7FF9",
                backgroundColor:"rgba(45,127,249,.22)",
                pointBackgroundColor:"#2D7FF9"
            },
            {
                label:match.away,
                data:[
                    match.awayStats.attack,
                    match.awayStats.defense,
                    match.awayStats.form,
                    match.awayStats.goalsAvg * 30,
                    (match.awayStats.attack + match.awayStats.defense + match.awayStats.form) / 3
                ],
                borderColor:"#00D26A",
                backgroundColor:"rgba(0,210,106,.18)",
                pointBackgroundColor:"#00D26A"
            }
        ]
    };
}

function getRadarOptions(){
    return {
        responsive:true,
        maintainAspectRatio:false,
        plugins:{
            legend:{ labels:{ color:"#FFFFFF" } }
        },
        scales:{
            r:{
                beginAtZero:true,
                max:100,
                ticks:{ display:false },
                pointLabels:{ color:"#AAB5C5" },
                grid:{ color:"rgba(255,255,255,.08)" },
                angleLines:{ color:"rgba(255,255,255,.08)" }
            }
        }
    };
}

function drawDoughnutFallback(canvas, values, labels){
    const ctx = prepareCanvas(canvas);
    const colors = ["#2D7FF9", "#FFC107", "#00D26A"];
    const total = values.reduce((sum, value) => sum + value, 0) || 1;
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2 - 18;
    const radius = Math.min(canvas.width, canvas.height) * 0.28;
    let start = -Math.PI / 2;

    values.forEach((value, index) => {
        const slice = (value / total) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, start, start + slice);
        ctx.closePath();
        ctx.fillStyle = colors[index];
        ctx.fill();
        start += slice;
    });

    ctx.beginPath();
    ctx.arc(centerX, centerY, radius * 0.58, 0, Math.PI * 2);
    ctx.fillStyle = "#101B29";
    ctx.fill();

    drawLegend(ctx, labels, values, colors, 18, canvas.height - 54);
}

function drawRadarFallback(canvas, match){
    const ctx = prepareCanvas(canvas);
    const labels = ["Ataque", "Defesa", "Forma", "Gols", "Regular."];
    const homeValues = [
        match.homeStats.attack,
        match.homeStats.defense,
        match.homeStats.form,
        match.homeStats.goalsAvg * 30,
        (match.homeStats.attack + match.homeStats.defense + match.homeStats.form) / 3
    ];
    const awayValues = [
        match.awayStats.attack,
        match.awayStats.defense,
        match.awayStats.form,
        match.awayStats.goalsAvg * 30,
        (match.awayStats.attack + match.awayStats.defense + match.awayStats.form) / 3
    ];
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = Math.min(canvas.width, canvas.height) * 0.32;

    ctx.strokeStyle = "rgba(255,255,255,.10)";
    ctx.fillStyle = "#AAB5C5";
    ctx.font = "13px Inter, Arial";

    for(let ring = 1; ring <= 4; ring++){
        drawRadarShape(ctx, labels.length, centerX, centerY, radius * ring / 4);
        ctx.stroke();
    }

    labels.forEach((label, index) => {
        const point = radarPoint(index, labels.length, centerX, centerY, radius + 22);
        ctx.fillText(label, point.x - 22, point.y);
    });

    drawRadarSeries(ctx, homeValues, labels.length, centerX, centerY, radius, "#2D7FF9", "rgba(45,127,249,.22)");
    drawRadarSeries(ctx, awayValues, labels.length, centerX, centerY, radius, "#00D26A", "rgba(0,210,106,.18)");
    drawLegend(ctx, [match.home, match.away], ["", ""], ["#2D7FF9", "#00D26A"], 18, canvas.height - 32);
}

function drawBarFallback(canvas, match){
    const ctx = prepareCanvas(canvas);
    const labels = ["Ataque", "Defesa", "Forma", "Gols"];
    const homeValues = [
        match.homeStats.attack,
        match.homeStats.defense,
        match.homeStats.form,
        match.homeStats.goalsAvg * 30
    ];
    const awayValues = [
        match.awayStats.attack,
        match.awayStats.defense,
        match.awayStats.form,
        match.awayStats.goalsAvg * 30
    ];
    const chartTop = 28;
    const chartBottom = canvas.height - 58;
    const chartHeight = chartBottom - chartTop;
    const groupWidth = canvas.width / labels.length;

    ctx.strokeStyle = "rgba(255,255,255,.10)";
    ctx.beginPath();
    ctx.moveTo(28, chartBottom);
    ctx.lineTo(canvas.width - 18, chartBottom);
    ctx.stroke();

    labels.forEach((label, index) => {
        const x = index * groupWidth + groupWidth / 2;
        const homeHeight = chartHeight * (homeValues[index] / 100);
        const awayHeight = chartHeight * (awayValues[index] / 100);

        ctx.fillStyle = "#2D7FF9";
        ctx.fillRect(x - 24, chartBottom - homeHeight, 18, homeHeight);
        ctx.fillStyle = "#00D26A";
        ctx.fillRect(x + 4, chartBottom - awayHeight, 18, awayHeight);
        ctx.fillStyle = "#AAB5C5";
        ctx.font = "13px Inter, Arial";
        ctx.fillText(label, x - 28, canvas.height - 34);
    });

    drawLegend(ctx, [match.home, match.away], ["", ""], ["#2D7FF9", "#00D26A"], 18, canvas.height - 12);
}

function prepareCanvas(canvas){
    const rect = canvas.getBoundingClientRect();
    const width = Math.max(Math.floor(rect.width), 320);
    const height = Math.max(Math.floor(rect.height), 260);

    canvas.width = width;
    canvas.height = height;
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";

    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, width, height);
    return ctx;
}

function drawRadarShape(ctx, count, centerX, centerY, radius){
    ctx.beginPath();

    for(let index = 0; index < count; index++){
        const point = radarPoint(index, count, centerX, centerY, radius);

        if(index === 0){
            ctx.moveTo(point.x, point.y);
        }
        else{
            ctx.lineTo(point.x, point.y);
        }
    }

    ctx.closePath();
}

function drawRadarSeries(ctx, values, count, centerX, centerY, radius, stroke, fill){
    ctx.beginPath();

    values.forEach((value, index) => {
        const point = radarPoint(index, count, centerX, centerY, radius * Math.min(value, 100) / 100);

        if(index === 0){
            ctx.moveTo(point.x, point.y);
        }
        else{
            ctx.lineTo(point.x, point.y);
        }
    });

    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 2;
    ctx.stroke();
}

function radarPoint(index, count, centerX, centerY, radius){
    const angle = -Math.PI / 2 + (index / count) * Math.PI * 2;

    return {
        x:centerX + Math.cos(angle) * radius,
        y:centerY + Math.sin(angle) * radius
    };
}

function drawLegend(ctx, labels, values, colors, startX, y){
    let x = startX;

    ctx.font = "13px Inter, Arial";

    labels.forEach((label, index) => {
        const text = values[index] === "" ? label : label + " " + values[index] + "%";
        ctx.fillStyle = colors[index];
        ctx.fillRect(x, y - 10, 10, 10);
        ctx.fillStyle = "#AAB5C5";
        ctx.fillText(text, x + 16, y);
        x += ctx.measureText(text).width + 52;
    });
}
