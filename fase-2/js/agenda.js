const formulario = document.querySelector('#agenda');
const servico = document.querySelector('#servico');
const dia = document.querySelector('#dia');
const hora = document.querySelector('#hora');
const comprovante = document.querySelector('#comprovante');
const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const tarifaBusca = 20;

// A agenda guarda apenas os horários ocupados enquanto esta página permanece aberta.
const ocupados = new Set();

function dataLocal(data) {
  const ano = data.getFullYear();
  const mes = String(data.getMonth() + 1).padStart(2, '0');
  const diaDoMes = String(data.getDate()).padStart(2, '0');
  return `${ano}-${mes}-${diaDoMes}`;
}

function usaTeleBusca() {
  return formulario.elements.transporte.value === 'busca';
}

function precoTotal() {
  const preco = Number(servico.selectedOptions[0].dataset.preco);
  return preco + (usaTeleBusca() ? tarifaBusca : 0);
}

function atualizarPreco() {
  document.querySelector('#total').textContent = servico.value
    ? `Total: ${moeda.format(precoTotal())}`
    : 'Escolha um serviço para ver o total.';
  document.querySelector('#orientacao').textContent = usaTeleBusca()
    ? 'A retirada e a devolução serão no endereço do cadastro, a até 5 km do petshop.'
    : 'Leve e busque seu cão no petshop.';
}

function horariosDisponiveis(data, agora) {
  if (!data || data < dataLocal(agora)) return [];
  // Construir a data em horário local evita mudar o dia da semana por causa do fuso.
  const semana = new Date(data + 'T12:00:00').getDay();
  if (semana === 0) return [];

  const fechamento = semana === 6 ? 13 : 18;
  const horarios = [];
  for (let h = 9; h < fechamento; h++) {
    const inicio = String(h).padStart(2, '0') + ':00';
    const chave = data + 'T' + inicio;
    if (new Date(chave) > agora && !ocupados.has(chave)) horarios.push(inicio);
  }
  return horarios;
}

function atualizarHorarios() {
  const agora = new Date();
  dia.min = dataLocal(agora);
  const horarios = horariosDisponiveis(dia.value, agora);
  const anterior = hora.value;
  hora.replaceChildren(new Option(dia.value ? 'Selecione um horário' : 'Escolha o dia', ''));
  for (const inicio of horarios) hora.add(new Option(inicio, inicio));
  if (horarios.includes(anterior)) hora.value = anterior;
  const semVaga = dia.value && dia.value >= dia.min && !horarios.length;
  dia.setCustomValidity(semVaga ? 'Sem horários disponíveis para este dia. Escolha outra data.' : '');
  if (semVaga) hora.options[0].text = 'Sem horários neste dia';
}

function validarCadastro() {
  const cpf = document.querySelector('#cpf');
  const telefone = document.querySelector('#telefone');
  const formatoCpf = /^(?:\d{11}|\d{3}\.\d{3}\.\d{3}-\d{2})$/;
  cpf.setCustomValidity(formatoCpf.test(cpf.value.trim()) ? '' : 'Informe o CPF com 11 números.');
  const numero = telefone.value.replace(/[\s()-]/g, '');
  telefone.setCustomValidity(/^\d{10,11}$/.test(numero) ? '' : 'Informe o telefone com DDD e 10 ou 11 números.');
  for (const id of ['cliente', 'endereco', 'pet', 'raca']) {
    const campo = document.getElementById(id);
    campo.setCustomValidity(campo.value.trim() ? '' : 'Preencha este campo.');
  }
}

servico.addEventListener('change', atualizarPreco);
for (const opcao of formulario.elements.transporte) opcao.addEventListener('change', atualizarPreco);
dia.addEventListener('input', atualizarHorarios);
formulario.addEventListener('input', evento => evento.target.setCustomValidity(''));
dia.addEventListener('change', atualizarHorarios);

formulario.addEventListener('submit', evento => {
  evento.preventDefault();
  validarCadastro();
  // Reconfere o relógio antes da confirmação, mesmo se o formulário ficou aberto.
  atualizarHorarios();
  if (!formulario.reportValidity()) return;
  ocupados.add(dia.value + 'T' + hora.value);
  const data = new Date(dia.value + 'T12:00').toLocaleDateString('pt-BR');
  const nome = document.querySelector('#pet').value.trim();
  const transporte = usaTeleBusca() ? 'Tele-busca no endereço cadastrado' : 'Entrega do pet no local';
  // Exibir como texto evita interpretar o nome digitado como marcação HTML.
  document.querySelector('#detalhes').textContent =
    `${servico.selectedOptions[0].text} de ${nome} em ${data}, às ${hora.value}. ${transporte}.`;
  document.querySelector('#preco-final').textContent = 'Total: ' + moeda.format(precoTotal());
  formulario.reset();
  formulario.hidden = true;
  comprovante.hidden = false;
  document.querySelector('#conclusao').focus();
});

document.querySelector('#novo').addEventListener('click', () => {
  comprovante.hidden = true;
  document.querySelector('#detalhes').textContent = '';
  formulario.hidden = false;
  atualizarPreco();
  atualizarHorarios();
  document.querySelector('#cliente').focus();
});

const escolha = new URLSearchParams(location.search).get('servico');
if (['banho', 'tosa'].includes(escolha)) servico.value = escolha;
atualizarPreco();
atualizarHorarios();
document.querySelector('#confirmar').disabled = false;
