const studyPlan = [

{
title: "Semana 1 - Normas e Segurança (Base Alemã)",
topics: [
"Normas VDE principais",
"Normas DIN aplicadas à elétrica",
"Sistema 230V / 400V - padrão Alemanha",
"Cores dos cabos (marrom, azul, verde/amarelo)",
"Sistemas de aterramento TN, TT e IT",
"Proteção contra choque elétrico",
"Classes de proteção IP",
"Trabalho seguro em instalações",
"Bloqueio e etiquetagem (LOTO)",
"EPI obrigatório na Alemanha"
]},

{
title: "Semana 2 - Proteções e Sistema Trifásico",
topics: [
"Disjuntor LS (Leitungsschutzschalter)",
"Dispositivo DR / FI (RCD)",
"Proteção contra sobrecarga",
"Proteção contra curto-circuito",
"Coordenação de proteções",
"Sistema trifásico 400V",
"Ligação estrela (Y)",
"Ligação triângulo (Δ)",
"Fator de potência",
"Medições com multímetro e alicate amperímetro"
]},

{
title: "Semana 3 - Quadros, Comandos e Leitura de Esquemas",
topics: [
"Montagem de quadro elétrico",
"Organização em trilho DIN",
"Contatores e relés térmicos",
"Comando liga/desliga com contator",
"Partida direta de motor trifásico",
"Relé temporizador",
"Leitura de diagrama unifilar",
"Leitura de diagrama multifilar",
"Simbologia elétrica europeia",
"Interpretação de projetos industriais"
]}
];

const container = document.getElementById("weeks-container");

studyPlan.forEach(week => {
    const weekDiv = document.createElement("div");
    weekDiv.className = "week";

    const header = document.createElement("div");
    header.className = "week-header";
    header.innerHTML = `<span>${week.title}</span><span>▼</span>`;
    header.onclick = () => toggleWeek(header);

    const tasks = document.createElement("div");
    tasks.className = "tasks";

    week.topics.forEach(topic => {
        const task = document.createElement("div");
        task.className = "task";
        task.innerHTML = `<input type="checkbox" onchange="updateProgress()"> ${topic}`;
        tasks.appendChild(task);
    });

    weekDiv.appendChild(header);
    weekDiv.appendChild(tasks);
    container.appendChild(weekDiv);
});

function toggleWeek(header){
    const tasks = header.nextElementSibling;
    tasks.style.display = tasks.style.display === "block" ? "none" : "block";
}

function updateProgress(){
    const checkboxes = document.querySelectorAll("input[type='checkbox']");
    const total = checkboxes.length;
    const checked = document.querySelectorAll("input[type='checkbox']:checked").length;
    document.getElementById("global-progress-bar").style.width = (checked/total)*100 + "%";

    checkboxes.forEach(cb=>{
        cb.parentElement.classList.toggle("completed", cb.checked);
    });
}

function filterTasks(type){
    document.querySelectorAll(".task").forEach(task=>{
        const checked = task.querySelector("input").checked;
        if(type==="all") task.style.display="block";
        if(type==="completed") task.style.display=checked?"block":"none";
        if(type==="pending") task.style.display=!checked?"block":"none";
    });
}

/* ANIMAÇÃO ELÉTRICA */

const canvas=document.getElementById("energyCanvas");
const ctx=canvas.getContext("2d");
canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

let particles=[];

class Particle{
constructor(){
this.x=Math.random()*canvas.width;
this.y=Math.random()*canvas.height;
this.speedX=(Math.random()-0.5)*1.5;
this.speedY=(Math.random()-0.5)*1.5;
this.size=2;
}
update(){
this.x+=this.speedX;
this.y+=this.speedY;
if(this.x<0||this.x>canvas.width) this.speedX*=-1;
if(this.y<0||this.y>canvas.height) this.speedY*=-1;
}
draw(){
ctx.fillStyle="cyan";
ctx.shadowBlur=15;
ctx.shadowColor="cyan";
ctx.beginPath();
ctx.arc(this.x,this.y,this.size,0,Math.PI*2);
ctx.fill();
}
}

function init(){
particles=[];
for(let i=0;i<120;i++){
particles.push(new Particle());
}
}

function animate(){
ctx.clearRect(0,0,canvas.width,canvas.height);
particles.forEach(p=>{
p.update();
p.draw();
});
requestAnimationFrame(animate);
}

init();
animate();

window.addEventListener("resize",()=>{
canvas.width=window.innerWidth;
canvas.height=window.innerHeight;
init();
});
