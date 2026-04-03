const form = document.getElementById('curriculoForm');
const resultSection = document.getElementById('resultado');

// --- TABS ---
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById('tab-' + tab.dataset.tab).classList.add('active');
  });
});

// --- IMPRIMIR ---
document.getElementById('btnImprimir').addEventListener('click', () => window.print());

// --- FORM SUBMIT ---
form.addEventListener('submit', e => {
  e.preventDefault();

  const d = {
    nome:         val('nome'),
    area:         val('area'),
    cargo:        val('cargo'),
    email:        val('email'),
    telefone:     val('telefone'),
    cidade:       val('cidade'),
    objetivo:     val('objetivo'),
    experiencias: val('experiencias'),
    formacao:     val('formacao'),
    habilidades:  val('habilidades'),
    idiomas:      val('idiomas'),
    certificados: val('certificados'),
  };

  renderCurriculo(d);
  renderLinkedIn(d);
  renderDicas(d);

  resultSection.classList.remove('hidden');
  resultSection.scrollIntoView({ behavior: 'smooth' });
});

function val(id) { return document.getElementById(id).value.trim(); }

// --- CURRÍCULO ---
function renderCurriculo(d) {
  const skills = d.habilidades.split(/[,\n]+/).map(s => s.trim()).filter(Boolean);
  const expLines = d.experiencias.split('\n').filter(Boolean);
  const formLines = d.formacao.split('\n').filter(Boolean);
  const certLines = d.certificados ? d.certificados.split('\n').filter(Boolean) : [];

  const contato = [d.email, d.telefone, d.cidade].filter(Boolean)
    .map(c => `<span>📍 ${c}</span>`).join('');

  document.getElementById('curriculo-output').innerHTML = `
    <div class="cv-header">
      <div class="cv-name">${d.nome}</div>
      <div class="cv-cargo">${d.cargo} · ${d.area}</div>
      <div class="cv-contato">${contato}</div>
    </div>

    <div class="cv-section">
      <div class="cv-section-title">Objetivo Profissional</div>
      <p>${d.objetivo}</p>
    </div>

    <div class="cv-section">
      <div class="cv-section-title">Experiência Profissional</div>
      ${expLines.map(line => formatExpLine(line)).join('')}
    </div>

    <div class="cv-section">
      <div class="cv-section-title">Formação Acadêmica</div>
      <ul>${formLines.map(l => `<li>${l.replace(/^[-•]\s*/, '')}</li>`).join('')}</ul>
    </div>

    <div class="cv-section">
      <div class="cv-section-title">Habilidades</div>
      <div class="skills-grid">${skills.map(s => `<span class="skill-tag">${s}</span>`).join('')}</div>
    </div>

    ${d.idiomas ? `
    <div class="cv-section">
      <div class="cv-section-title">Idiomas</div>
      <p>${d.idiomas}</p>
    </div>` : ''}

    ${certLines.length ? `
    <div class="cv-section">
      <div class="cv-section-title">Certificações</div>
      <ul>${certLines.map(l => `<li>${l.replace(/^[-•]\s*/, '')}</li>`).join('')}</ul>
    </div>` : ''}
  `;
}

function formatExpLine(line) {
  line = line.replace(/^[-•]\s*/, '');
  if (line.includes('|')) {
    const parts = line.split('|').map(p => p.trim());
    return `<div class="cv-exp-item">
      <div class="cv-exp-title">${parts[0]}</div>
      <div class="cv-exp-meta">${parts.slice(1).join(' · ')}</div>
    </div>`;
  }
  if (line.startsWith(' ') || line.startsWith('\t')) {
    return `<p style="margin-left:1rem;color:#b0b0c8;font-size:0.88rem">${line.trim()}</p>`;
  }
  return `<p>${line}</p>`;
}

// --- LINKEDIN ---
function renderLinkedIn(d) {
  const headline = gerarHeadline(d);
  const sobre = gerarSobre(d);

  document.getElementById('linkedin-output').innerHTML = `
    <div class="li-block">
      <div class="li-label">🔖 Headline (título do perfil)</div>
      <div class="li-headline">${headline}</div>
      <div class="li-char">${headline.length} / 220 caracteres</div>
    </div>

    <div class="li-block">
      <div class="li-label">📝 Seção "Sobre"</div>
      <div class="li-sobre">${sobre}</div>
      <div class="li-char">${sobre.length} / 2.600 caracteres recomendados</div>
    </div>

    <div class="li-block">
      <div class="li-label">🔑 Palavras-chave sugeridas para o perfil</div>
      <div class="skills-grid">
        ${d.habilidades.split(/[,\n]+/).map(s => s.trim()).filter(Boolean)
          .map(s => `<span class="skill-tag">${s}</span>`).join('')}
      </div>
    </div>
  `;
}

function gerarHeadline(d) {
  const skills = d.habilidades.split(/[,\n]+/).map(s => s.trim()).filter(Boolean);
  const top3 = skills.slice(0, 3).join(' · ');
  return `${d.cargo} | ${d.area} | ${top3}`;
}

function gerarSobre(d) {
  const primeiraExp = d.experiencias.split('\n').find(l => l.trim()) || '';
  const skills = d.habilidades.split(/[,\n]+/).map(s => s.trim()).filter(Boolean).slice(0, 5).join(', ');

  return `Olá! Sou ${d.nome}, profissional da área de ${d.area} com foco em ${d.cargo}.

${d.objetivo}

Ao longo da minha trajetória, acumulei experiências relevantes que me permitiram desenvolver uma visão estratégica e orientada a resultados. ${primeiraExp.replace(/^[-•]\s*/, '').split('|')[0]?.trim() || ''}

Minhas principais competências incluem: ${skills}.

${d.idiomas ? `Idiomas: ${d.idiomas}.` : ''}

Estou sempre em busca de novos desafios e oportunidades para crescer e contribuir com times de alta performance. Vamos nos conectar? 🚀`;
}

// --- DICAS ---
function renderDicas(d) {
  const dicas = [
    {
      icon: '📸',
      titulo: 'Foto profissional no LinkedIn',
      texto: 'Perfis com foto recebem até 21x mais visualizações. Use uma foto com fundo neutro, boa iluminação e traje adequado à sua área.'
    },
    {
      icon: '🔗',
      titulo: 'URL personalizada no LinkedIn',
      texto: 'Acesse Configurações > URL do perfil público e personalize para linkedin.com/in/seunome. Facilita o compartilhamento e passa mais profissionalismo.'
    },
    {
      icon: '📊',
      titulo: 'Adicione métricas e resultados',
      texto: 'Sempre que possível, quantifique suas conquistas. Ex: "Reduzi o tempo de entrega em 40%" ou "Gerenciei equipe de 8 pessoas". Números chamam atenção.'
    },
    {
      icon: '🏆',
      titulo: 'Solicite recomendações',
      texto: 'Peça recomendações a ex-gestores, colegas e clientes no LinkedIn. Elas aumentam a credibilidade do seu perfil significativamente.'
    },
    {
      icon: '📝',
      titulo: 'Currículo: máximo 2 páginas',
      texto: 'Mantenha o currículo objetivo. Para profissionais com até 10 anos de experiência, 1 página é o ideal. Priorize as experiências mais recentes e relevantes.'
    },
    {
      icon: '🎯',
      titulo: 'Adapte o currículo para cada vaga',
      texto: 'Leia a descrição da vaga e ajuste palavras-chave no seu currículo. Muitas empresas usam sistemas ATS que filtram currículos automaticamente.'
    },
    {
      icon: '🌐',
      titulo: 'Ative "Aberto para trabalho"',
      texto: 'No LinkedIn, ative o modo "Aberto para oportunidades" nas configurações de carreira. Recrutadores filtram candidatos por essa opção.'
    },
    {
      icon: '✍️',
      titulo: 'Publique conteúdo na sua área',
      texto: 'Compartilhe artigos, insights e aprendizados no LinkedIn. Profissionais que publicam regularmente têm perfis com muito mais alcance e visibilidade.'
    },
  ];

  document.getElementById('dicas-output').innerHTML = dicas.map(d => `
    <div class="dica-item">
      <div class="dica-icon">${d.icon}</div>
      <div class="dica-text">
        <strong>${d.titulo}</strong>
        <span>${d.texto}</span>
      </div>
    </div>
  `).join('');
}
