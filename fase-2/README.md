# Pata & Companhia · Fase 2

Catálogo e agendamento demonstrativo para a disciplina Fundamentos de Sistemas Web. Autor: Daniel Santos Lima.

[Abrir o petshop](https://iddanielsan.github.io/petshop-fase1/fase-2/) · [Consultar a Fase 1](https://iddanielsan.github.io/petshop-fase1/)

## Como usar

Na página inicial, use as setas para passar pelos destaques ou escolha **Reproduzir** para trocar de imagem a cada 6,5 segundos. **Pausar rotação**, as setas ou o foco em um link do destaque interrompem a reprodução.

Em **Produtos**, os atalhos levam aos dois itens de cada categoria. Cada ficha traz foto, descrição e preço. Em **Serviços**, escolha **Agendar banho** ou **Agendar tosa** para abrir o formulário com esse serviço selecionado. O menu **Agendar** também permite começar do zero.

1. Preencha os dados fictícios do cliente e do cão. O CPF aceita 11 dígitos, com ou sem a pontuação usual. Isso verifica o formato. Para filhotes com menos de um ano, informe idade zero.
2. Escolha o serviço e o transporte. A entrega no local usa o preço base. A tele-busca acrescenta R$ 20,00 pelo trajeto de ida e volta. O total aparece imediatamente.
3. Abra o calendário e selecione o dia e o horário. Os atendimentos ocupam intervalos de uma hora, de segunda a sexta das 9h às 18h e sábado das 9h às 13h. O último início disponível antecede o fechamento em uma hora.
4. Marque a caixa de ciência e confirme. O comprovante informa pet, serviço, dia, hora, transporte e total. Use **Fazer outro agendamento** para recomeçar.

A simulação funciona inteiramente na página. Os dados pessoais do formulário são limpos após a confirmação. A página mantém o nome do pet no comprovante e os horários ocupados em memória. Recarregar ou sair encerra a simulação. As vagas não são compartilhadas entre navegadores.

## Ajustes da Fase 2

- Mantivemos o catálogo, os valores individuais, o contato e os créditos da primeira fase. O formulário oferece as duas escolhas previstas nesta etapa: banho e tosa.
- Organizamos o conteúdo em páginas com navegação comum, cartões de produtos e campos que passam a uma coluna em telas estreitas.
- Usamos Bootstrap 5.3.3 e CSS próprio. As cópias locais do Bootstrap e das fotografias permitem abrir o site sem serviços externos.
- Acrescentamos a rotação temporizada sob controle do visitante, o cálculo do transporte e a confirmação do agendamento. A validação verifica campos obrigatórios, dia de atendimento, horários passados e reservas repetidas na mesma página.
- Preservamos as descrições das imagens. Incluímos rótulos nos campos, agrupamento por assunto, foco visível, atalho para o conteúdo e aviso de mudança de preço para leitores de tela.

## Organização

Os arquivos HTML contêm as páginas. A pasta `css` contém os estilos do petshop. Em `js`, `carrossel.js` controla os destaques e `agenda.js` controla o cadastro e os horários. As fotos estão em `imagens` e a biblioteca, com sua licença, está em `vendor/bootstrap`. As atribuições das fotografias estão em [Créditos](creditos.html).

Para usar localmente, abra `index.html` em um navegador com JavaScript habilitado e mantenha a estrutura das pastas. A publicação usa a pasta `fase-2` da branch `main` no GitHub Pages.
