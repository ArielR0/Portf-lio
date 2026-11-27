(() => {
  const initTerminal = () => {
    const output = document.getElementById('terminalOutput');
    const form = document.getElementById('terminalForm');
    const input = document.getElementById('terminalInput');
    const clearButton = document.getElementById('terminalClear');
    if (!output || !form || !input || output.dataset.ready === 'true') return;
    output.dataset.ready = 'true';

    const commands = {
      help: '<strong>Comandos:</strong> whoami · stack · projects · neuralmind · contact · clear',
      whoami: '<strong>Ariel Rodrigues</strong> — Desenvolvedor Full Stack.<br>Python, aplicações web e APIs.',
      stack: '<span class="term-accent">Back-end:</span> Python, Flask, APIs REST<br><span class="term-accent">Front-end:</span> HTML, CSS, JavaScript<br><span class="term-accent">Dados & ambiente:</span> PostgreSQL, SQLite, Supabase, Docker, Linux',
      projects: '01 NeuralMind — IA local e arquitetura distribuída<br>02 SysChaga — gestão de vendas e operação<br>03 ChagaStudents — portal de formação<br>04 ChagaAdmin — estoque multiplataforma',
      neuralmind: 'IA local com Ollama; comunicação entre Nós Neurais e um Mestre Neural via eventos em tempo real.<br><span class="term-accent">Projeto:</span> estudo e demonstração de arquitetura distribuída.',
      contact: 'E-mail: <a href="mailto:ariel.contactwork@gmail.com">ariel.contactwork@gmail.com</a><br>GitHub: <a href="https://github.com/ArielR0" target="_blank" rel="noopener noreferrer">github.com/ArielR0</a>'
    };

    const run = (value) => {
      const command = value.trim().toLowerCase();
      if (!command) return;
      if (command === 'clear') {
        output.replaceChildren();
        input.focus();
        return;
      }
      const line = document.createElement('div');
      line.className = 'terminal-line';
      const prompt = document.createElement('span');
      prompt.className = 'prompt';
      prompt.textContent = '>';
      const entered = document.createElement('span');
      entered.className = 'command-text';
      entered.textContent = ` ${command}`;
      line.append(prompt, entered);

      const result = document.createElement('div');
      result.className = 'terminal-result';
      if (Object.prototype.hasOwnProperty.call(commands, command)) {
        result.innerHTML = commands[command];
      } else {
        result.textContent = `Comando "${command}" não encontrado. Digite help para ver as opções.`;
      }
      output.append(line, result);
      output.scrollTop = output.scrollHeight;
    };

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      run(input.value);
      input.value = '';
      input.focus();
    });
    document.querySelectorAll('.terminal-commands [data-command]').forEach((button) => {
      button.addEventListener('click', () => run(button.dataset.command || ''));
    });
    clearButton?.addEventListener('click', () => {
      output.replaceChildren();
      input.focus();
    });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTerminal, { once: true });
  } else {
    initTerminal();
  }
})();
