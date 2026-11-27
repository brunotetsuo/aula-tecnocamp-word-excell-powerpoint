'use strict';
const slides=[
  {
    "phase": "Boas-vindas",
    "range": "00–01 min",
    "min": 1,
    "title": "Tecnologia no<br>nosso dia a dia",
    "cover": true,
    "html": "<p class=\"lead\">Aula 24 · Oficina de integração</p><p>Uma pesquisa, um resumo, uma planilha<br>e uma apresentação feita por vocês.</p><p class=\"note\">28/11/2026 · Enzo Rocha e Bruno Tetsuo</p>"
  },
  {
    "phase": "Organização",
    "range": "01–05 min",
    "min": 4,
    "title": "O que vamos fazer hoje",
    "html": "<p>Cada aluno fará seu próprio trabalho no computador:</p><ol><li>Pesquisar <strong>tecnologia no nosso dia a dia</strong>.</li><li>Escrever <strong>três frases no Word</strong> sobre um exemplo.</li><li>Montar uma tabela no Excel e três slides no PowerPoint.</li></ol><p class=\"note\">Antes de começar: em Documentos, botão direito → Novo → Pasta. Nome: <strong>Aula24_SeuNome</strong>. Coloquem seu nome no lugar de SeuNome.</p>"
  },
  {
    "phase": "Pesquisa • prática",
    "range": "05–12 min",
    "min": 7,
    "title": "1. Uma pesquisa no Google",
    "html": "<p>No Google, digitem exatamente:</p><p><code>exemplos de tecnologia no dia a dia</code></p><ol><li>Abram uma página com a ajuda do professor e leiam um trecho.</li><li>Escolham <strong>um exemplo</strong>: celular, computador ou outro.</li><li>Descubram <strong>para que ele serve</strong>. Deixem a página aberta.</li></ol><p class=\"note\">O que vocês precisam encontrar: um exemplo e seu uso.<br><strong>Exemplo: computador — escrever textos.</strong></p><p class=\"small\">Sem internet? Usem esse exemplo. Texto de apoio baseado no IFAM.</p>"
  },
  {
    "phase": "Word • exemplo",
    "range": "12–15 min",
    "min": 3,
    "title": "2. O resumo tem só três frases",
    "html": "<p>Contem <strong>qual é a tecnologia</strong>, <strong>para que serve</strong> e <strong>como usá-la no dia a dia</strong>.</p><blockquote>A tecnologia que escolhi é o computador.<br>Ele serve para escrever textos e organizar informações.<br>No dia a dia, posso usá-lo para fazer trabalhos da escola.</blockquote><p class=\"note\">Esse é um exemplo pronto. Façam o mesmo com a tecnologia que vocês encontraram na pesquisa.</p><p class=\"small\">Base do exemplo: IFAM, “Conceitos iniciais”, seção 2. <a href=\"https://sites.google.com/ifam.edu.br/pibex-maues-goprofessores/conceitos-iniciais/infbas\" target=\"_blank\" rel=\"noopener\">Consultar texto de apoio</a>.</p>"
  },
  {
    "phase": "Word • prática",
    "range": "15–25 min",
    "min": 10,
    "title": "3. Agora vamos escrever no Word",
    "html": "<p>Abram o Word → <strong>Documento em branco</strong>.<br>Título: <strong>Tecnologia no nosso dia a dia</strong>.</p><blockquote>Escolhi __________.<br>Essa tecnologia serve para __________.<br>No dia a dia, posso usá-la para __________.</blockquote><p>Ao final, escrevam seu <strong>nome</strong> e colem o <strong>endereço da página</strong> pesquisada.</p><p class=\"note\">Arquivo → Salvar como → sua pasta → <strong>Resumo.docx</strong>.<br>Sem internet: no lugar do endereço, escrevam “Texto de apoio da aula”.</p>"
  },
  {
    "phase": "Excel",
    "range": "25–27 min",
    "min": 2,
    "title": "Uma votação imaginária",
    "html": "<p>Qual dispositivo você escolheria para fazer um trabalho escolar? Cada aluno imaginário escolheu apenas um.</p><table><tr><th>Dispositivo</th><th>Votos</th></tr><tr><td>Computador</td><td>20</td></tr><tr><td>Celular</td><td>12</td></tr><tr><td>Tablet</td><td>8</td></tr></table><p class=\"note\"><strong>Dados fictícios para praticar.</strong> Não fizemos uma votação real. Cada número representa votos, não o número de aparelhos que os alunos possuem.</p>"
  },
  {
    "phase": "Excel • prática",
    "range": "27–31 min",
    "min": 4,
    "title": "Cada informação em sua célula",
    "html": "<div class=\"split wide\"><table class=\"sheet\"><tr><th></th><th>A</th><th>B</th></tr><tr><th>1</th><td>Dispositivo</td><td>Votos</td></tr><tr><th>2</th><td>Computador</td><td>20</td></tr><tr><th>3</th><td>Celular</td><td>12</td></tr><tr><th>4</th><td>Tablet</td><td>8</td></tr><tr><th>5</th><td>Total</td><td>?</td></tr></table><div><p>1. Abram uma pasta de trabalho em branco no Excel.</p><p>2. Digitem a tabela em <strong>A1 até B5</strong>. Deixem B5 vazia por enquanto.</p><p class=\"small\">A letra indica a coluna. O número indica a linha. B2 é o encontro da coluna B com a linha 2.</p></div></div><p class=\"small\">Se o texto não couber, arrastem a divisão entre as letras das colunas.</p>"
  },
  {
    "phase": "Excel • prática",
    "range": "31–34 min",
    "min": 3,
    "title": "A soma fica por conta do Excel",
    "html": "<p>Cliquem em <strong>B5</strong>, digitem e pressionem Enter:</p><p class=\"big\"><code>=SOMA(B2:B4)</code></p><p><strong>B2:B4</strong> significa de B2 até B4: 20 + 12 + 8.</p><button class=\"reveal\" data-answer=\"sum\">Conferir resultado</button><div id=\"sum\" class=\"answer\" hidden>O resultado é <strong>40 votos</strong>. Se der erro, confiram os números e o sinal =. Excel em inglês usa SUM.</div><p class=\"small\">A soma não deve incluir a própria célula B5.</p>"
  },
  {
    "phase": "Excel • prática",
    "range": "34–38 min",
    "min": 4,
    "title": "Um gráfico para comparar",
    "html": "<ol><li>Selecionem de <strong>A1 até B4</strong>. Deixem o total de fora.</li><li>Cliquem em <strong>Inserir → Gráfico de colunas</strong> e escolham colunas agrupadas.</li><li>Troquem o título para <strong>Dispositivos preferidos (votos)</strong>.</li><li>Salvem na sua pasta como <strong>Tecnologia.xlsx</strong>.</li></ol><p class=\"note\">O gráfico deve mostrar Computador, Celular e Tablet. A coluna do computador deve ser a mais alta.</p><p class=\"small\">Os nomes dos menus podem variar um pouco entre as versões do Excel.</p>"
  },
  {
    "phase": "Excel • interpretação",
    "range": "38–40 min",
    "min": 2,
    "title": "O que os números contam?",
    "html": "<div class=\"split\"><div><p>Qual dispositivo recebeu mais votos?</p><p>Qual recebeu menos votos?</p><p>Quantos votos há ao todo?</p><button class=\"reveal\" data-answer=\"chart\">Conferir respostas</button><div id=\"chart\" class=\"answer\" hidden>Computador: 20. Tablet: 8.<br>Total: <strong>40 votos</strong>.</div></div><div><p class=\"small\">Mesmos dados, em barras horizontais</p><div class=\"bars\" role=\"img\" aria-label=\"Computador 20 votos, celular 12 votos, tablet 8 votos\"><div class=\"barrow\"><span>Computador</span><div class=\"bar\" style=\"width:100%\"></div><b>20</b></div><div class=\"barrow\"><span>Celular</span><div class=\"bar\" style=\"width:60%\"></div><b>12</b></div><div class=\"barrow\"><span>Tablet</span><div class=\"bar\" style=\"width:40%\"></div><b>8</b></div></div><p class=\"small\">Dados fictícios da atividade.</p></div></div><p class=\"note\">Mais votos não significa melhor aparelho. A escolha depende da tarefa. Esses dados não representam a nossa turma.</p>"
  },
  {
    "phase": "PowerPoint",
    "range": "40–42 min",
    "min": 2,
    "title": "Nosso trabalho em três slides",
    "html": "<table><tr><th>Slide</th><th>O que colocar</th></tr><tr><td><strong>1 · Minha pesquisa</strong></td><td>Título, seu nome e uma descoberta da pesquisa.</td></tr><tr><td><strong>2 · Os dados</strong></td><td>Gráfico do Excel e a frase “Dados fictícios”.</td></tr><tr><td><strong>3 · Um uso no dia a dia</strong></td><td>Um uso da tecnologia no dia a dia e o endereço pesquisado.</td></tr></table><p class=\"note\">O resumo do Word ajuda a escolher o texto dos slides. Usem frases curtas, sem copiar o parágrafo inteiro.</p>"
  },
  {
    "phase": "PowerPoint • prática",
    "range": "42–46 min",
    "min": 4,
    "title": "Primeiro slide: minha pesquisa",
    "html": "<ol><li>Abram o PowerPoint → <strong>Apresentação em branco</strong>.</li><li>No título, digitem <strong>Tecnologia no nosso dia a dia</strong>.</li><li>No subtítulo, coloquem seu nome e uma frase do resumo.</li><li>Em <strong>Página Inicial → Novo Slide</strong>, criem os slides 2 e 3.</li></ol><p class=\"note\">Exemplo de frase: “O computador ajuda a escrever textos e organizar informações.”</p>"
  },
  {
    "phase": "PowerPoint • prática",
    "range": "46–50 min",
    "min": 4,
    "title": "Segundo slide: os dados",
    "html": "<ol><li>No Excel, cliquem na <strong>borda do gráfico</strong> e usem <strong>Ctrl+C</strong>.</li><li>Voltem ao slide 2 do PowerPoint e usem <strong>Ctrl+V</strong>.</li><li>Ajustem o tamanho pelos cantos, sem cobrir o título.</li><li>Escrevam abaixo: <strong>Dados fictícios da atividade. Total: 40 votos.</strong></li></ol><p class=\"note\">Se o gráfico não colar: Inserir → Tabela → 2 colunas e 4 linhas. Copiem os dispositivos e votos do slide 6 desta aula.</p>"
  },
  {
    "phase": "PowerPoint • prática",
    "range": "50–53 min",
    "min": 3,
    "title": "Terceiro slide: um uso no dia a dia",
    "html": "<p>No slide 3, copiem a última frase do resumo:</p><blockquote>“No dia a dia, posso usá-la para __________.”</blockquote><p>No final, coloquem o <strong>endereço da página</strong> usado na pesquisa. Podem copiar do Word.</p><p class=\"note\">Salvem na sua pasta como <strong>Apresentacao.pptx</strong>.</p><p class=\"small\">Sem internet: escrevam “Texto de apoio da aula”.</p>"
  },
  {
    "phase": "PowerPoint • revisão",
    "range": "53–55 min",
    "min": 2,
    "title": "Os slides estão fáceis de ler?",
    "html": "<ul><li>Títulos com tamanho <strong>36 ou maior</strong>. Textos com <strong>28 ou maior</strong>.</li><li>Fundo claro com letras escuras. Poucas frases.</li><li>Gráfico grande, sem imagens ou texto por cima.</li><li>Seu nome no primeiro slide.</li></ul><p class=\"note\">Use F5 para conferir os slides no seu computador e Esc para sair. Depois, salve o arquivo.</p>"
  },
  {
    "phase": "Revisão individual",
    "range": "55–58 min",
    "min": 3,
    "title": "Seu trabalho está completo?",
    "html": "<p>Confira os três arquivos na sua pasta:</p><ul><li><strong>Word:</strong> título, três frases, seu nome e endereço da pesquisa.</li><li><strong>Excel:</strong> tabela, soma de 40 votos e gráfico.</li><li><strong>PowerPoint:</strong> três slides com sua pesquisa e os dados fictícios.</li></ul><p class=\"note\">Salve as últimas alterações. Deixe os três arquivos abertos para o professor conferir no seu computador.</p>"
  },
  {
    "phase": "Conferência no computador",
    "range": "58–60 min",
    "min": 2,
    "title": "Agora o professor vai conferir",
    "html": "<div class=\"split\"><div><p><strong>Na sua pasta:</strong></p><p>□ Resumo.docx</p><p>□ Tecnologia.xlsx</p><p>□ Apresentacao.pptx</p></div><div><p><strong>Quando terminar:</strong></p><p>Avise o professor e aguarde no seu computador.</p><p>Enquanto espera, releia suas frases e confira se tudo está salvo.</p></div></div><p class=\"note\">O professor olhará os arquivos na sua tela. Não haverá apresentação oral. Mantenha os programas abertos até a conferência.</p>"
  }
];
const stage=document.querySelector('#stage'),slide=document.querySelector('#slide'),jump=document.querySelector('#jump');
let current=0,remaining=0,running=false,deadline=0;
function markup(s,i){return `<p class="eyebrow">${s.phase} · ${s.range}</p><${s.cover?'h1':'h2'}>${s.title}</${s.cover?'h1':'h2'}>${s.html}<footer class="foot"><span>Aula 24 · Oficina de integração</span><span>${s.min} min neste slide · ${String(i+1).padStart(2,'0')} / ${slides.length}</span></footer>`;}
slides.forEach((s,i)=>{const o=document.createElement('option');o.value=i;o.textContent=`${i+1}. ${s.title.replace(/<br>/g,' ')}`;jump.append(o)});
function fit(){document.documentElement.style.setProperty('--scale',Math.min(stage.clientWidth/1280,stage.clientHeight/720));}
function clock(){const m=Math.floor(remaining/60),s=remaining%60;document.querySelector('#time').textContent=`${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;document.querySelector('#timer').firstChild.textContent=running?'Ⅱ ':'▶ ';}
function show(n){current=Math.max(0,Math.min(slides.length-1,n));const s=slides[current];slide.className=s.cover?'cover':'';slide.innerHTML=markup(s,current);jump.value=current;document.querySelector('#prev').disabled=current===0;document.querySelector('#next').disabled=current===slides.length-1;document.querySelector('#progress').style.width=`${(current+1)/slides.length*100}%`;running=false;remaining=s.min*60;clock();history.replaceState(null,'',`#${current+1}`);}
document.querySelector('#prev').onclick=()=>show(current-1);document.querySelector('#next').onclick=()=>show(current+1);jump.onchange=()=>show(Number(jump.value));
document.querySelector('#timer').onclick=()=>{if(!remaining)remaining=slides[current].min*60;running=!running;deadline=Date.now()+remaining*1000;clock()};
document.querySelector('#reset').onclick=()=>{running=false;remaining=slides[current].min*60;clock()};
setInterval(()=>{if(running){remaining=Math.max(0,Math.ceil((deadline-Date.now())/1000));if(!remaining)running=false;clock()}},200);
async function fullscreen(){try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{alert('Use F11 no navegador para ativar a tela cheia.')}}
document.querySelector('#full').onclick=fullscreen;const guide=document.querySelector('#guide');document.querySelector('#help').onclick=()=>guide.showModal();document.querySelector('#close').onclick=()=>guide.close();
document.addEventListener('keydown',e=>{if(guide.open||['SELECT','INPUT','BUTTON','A'].includes(document.activeElement.tagName))return;if(['ArrowRight','PageDown',' '].includes(e.key)){e.preventDefault();show(current+1)}if(['ArrowLeft','PageUp'].includes(e.key)){e.preventDefault();show(current-1)}if(e.key==='Home')show(0);if(e.key==='End')show(slides.length-1);if(e.key.toLowerCase()==='f')fullscreen()});
slide.addEventListener('click',e=>{const b=e.target.closest('[data-answer]');if(b){const a=document.getElementById(b.dataset.answer);a.hidden=!a.hidden;b.setAttribute('aria-expanded',String(!a.hidden))}});
window.addEventListener('resize',fit);
window.addEventListener('beforeprint',()=>{document.querySelectorAll('.print-slide').forEach(n=>n.remove());slides.forEach((s,i)=>{const a=document.createElement('article');a.className='print-slide'+(s.cover?' cover':'');a.innerHTML=markup(s,i);a.querySelectorAll('[id]').forEach(n=>n.removeAttribute('id'));document.body.append(a)})});
show((Number(location.hash.slice(1))||1)-1);fit();


