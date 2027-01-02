# Notas de lançamento

O ATBOffice evolui continuamente por meio de lançamentos frequentes e focados no **Quire**, **Ledger** e **Lectern**, aprimorando a fidelidade de arquivos Office, o acabamento dos editores e a estabilidade multiplataforma. Todas as versões publicadas estão listadas da mais recente para a mais antiga; clique em qualquer versão anterior para expandir as notas.

<div id="atb-releases-summary" class="atb-releases-summary" data-releases-api="https://api.github.com/repos/aitobox/ATBOffice/releases?per_page=10" data-releases-prefix="https://github.com/aitobox/ATBOffice/releases/" data-latest-static-tag="v1.9.0" data-static-count="18" data-lang="pt">
  <div class="atb-releases-metrics">
    <div class="atb-releases-metric">
      <span class="atb-releases-metric-value" data-metric="total">18</span>
      <span class="atb-releases-metric-label">Versões publicadas</span>
    </div>
    <div class="atb-releases-metric">
      <span class="atb-releases-metric-value" data-metric="latest">v1.9.0</span>
      <span class="atb-releases-metric-label">Última versão · <span data-metric="latest-date">2027-01-01</span></span>
    </div>
    <div class="atb-releases-metric">
      <span class="atb-releases-metric-value" data-metric="recent">13 lançamentos</span>
      <span class="atb-releases-metric-label">Últimos 30 dias</span>
    </div>
  </div>
  <a class="atb-releases-cta" href="https://github.com/aitobox/ATBOffice/releases" target="_blank" rel="noopener noreferrer">GitHub Releases ↗</a>
</div>

<div id="atb-releases-live-slot" class="atb-releases-live-slot" aria-live="polite"></div>

## Última versão

<a id="release-v1-9-0"></a>

???+ info "v1.9.0 · 2027-01-01 · Mais recente · 3 adições · 4 correções"

    [Ver esta versão no GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.9.0)

    **Adicionado**

    - **Incorporação (Embedding)**: Outras aplicações PySide6 podem exibir e editar arquivos do Word, Excel e PowerPoint em suas próprias janelas usando `atboffice.embed`, podendo omitir o shell, as caixas de diálogo, o servidor MCP e as pastas grandes de recursos em seu build. Consulte `docs/guide/embedding.md`.
    - **Todos os editores**: As visualizações de documento contam com um modo somente leitura, no qual é possível selecionar, copiar, rolar e aplicar zoom sem alterar nada.
    - **Empacotamento**: Adicionado empacotamento do instalador EXE do Windows com Inno Setup.

    **Corrigido**

    - **Ledger (planilhas)**: Sobrescrever uma célula, colar, alterar uma fonte, redimensionar colunas e ocultar linhas em uma pasta de trabalho `.xlsx` aberta agora é salvo corretamente; esse tipo de edição era perdido quando era a única alteração realizada.
    - **Ledger (planilhas)**: Um valor escolhido na lista de entradas da coluna (`Alt+Down`) agora pode ser desfeito.
    - **Lectern (apresentações)**: Desfazer logo após abrir uma célula de tabela para digitação não esvazia mais a célula.
    - **Testes multiplataforma**: Corrigidos testes para passarem no Windows e no macOS.

## Histórico de versões

<a id="release-v1-8-0"></a>

??? note "v1.8.0 · 2026-12-31 · 1 adições · 106 correções"

    [Ver esta versão no GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.8.0)

    **Adicionado**

    - **Quire (processador de texto)**: WordArt criado no Word 2010 ou posterior é curvado conforme definido pela predefinição de Transformação: ondas, arcos, círculos e os demais estilos exibidos pelo Lectern.

    **Corrigido**

    - **Ledger (planilhas)**: Uma folha de gráfico permanece como folha de gráfico ao salvar a pasta de trabalho; o Excel a perdia anteriormente. Ela é exibida sem cabeçalhos de célula nem linhas de grade e recusa edições de célula.
    - **Ledger (planilhas)**: Pastas de trabalho cujas partes estão nomeadas com letras maiúsculas/minúsculas diferentes das indicadas nos relacionamentos abrem com todos os seus gráficos e textos, e gráficos que não armazenam números os leem diretamente das células.
    - **Gráficos (todos os editores)**: As séries usam as cores automáticas do Office independentemente de sua ordem no arquivo, e os eixos de valor exibem os números no formato do gráfico, como graus, percentual ou moeda.
    - **Ledger (planilhas)**: Linhas com números com quebra de texto têm apenas a altura necessária para o número exibido, e não até três vezes mais.
    - **Ledger (planilhas)**: Cabeçalhos e rodapés exibem e imprimem suas fontes, tamanhos, negrito, itálico, sublinhado e tachado. A exibição Layout de Página oculta as réguas e margens de página quando o arquivo assim define.
    - **Quire (processador de texto)**: Linhas e polígonos de arquivos antigos do Word (VML) ficam na posição definida pelo arquivo, com o texto ao redor, e permanecem lá ao salvar. Polígonos exibem seu preenchimento.
    - **Quire (processador de texto)**: A medianiz de uma seção da direita para a esquerda fica à direita.
    - **Quire (processador de texto)**: Texto distribuído espalha suas letras por todas as linhas, inclusive a última.
    - **Quire (processador de texto)**: Texto automático fica branco apenas sobre sombreamentos tão escuros quanto o Word exige; permanece preto em cores médias.
    - **Lectern (apresentações)**: Um slide com mapeamento próprio de cores, como um slide preto em uma apresentação branca, mantém essas cores ao salvar. Planos de fundo com gradiente usam as cores atribuídas pelo slide mestre.
    - **Lectern (apresentações)**: Marcadores têm a cor definida pelo arquivo, e parágrafos vazios não exibem marcador.
    - **Lectern (apresentações)**: Texto girado dentro de sua forma é exibido e salvo dessa maneira, e texto em um triângulo retângulo permanece dentro dele.
    - **Lectern (apresentações)**: Formas em um grupo mantêm sua posição e tamanho exatos ao salvar, inclusive em grupos com coordenadas internas muito pequenas.
    - **Lectern (apresentações)**: Formas 3D com material de estrutura de arame (wireframe) exibem apenas suas arestas.
    - **Lectern (apresentações)**: Sombras mantêm sua inclinação, alinhamento e demais configurações quando o slide é salvo.
    - **Lectern (apresentações)**: O texto em edição não exibe mais uma segunda moldura tracejada ao redor das linhas.
    - **Quire (processador de texto)**: Uma linha de tabela adicionada ou excluída com o Controle de Alterações mantém sua marca ao salvar. Uma linha excluída recebe tonalidade rosa, e aceitar ou rejeitar a alteração remove ou mantém a linha inteira.
    - **Quire (processador de texto)**: Formas em grupos de arquivos antigos do Word (VML) que omitem uma coordenada voltam a aparecer na página.
    - **Quire (processador de texto)**: Várias tabulações seguidas até uma parada na margem direita não preenchem mais linha após linha com sublinhados.
    - **Quire (processador de texto)**: Uma tabela flutuante em cabeçalho ou rodapé fica na posição definida pelo arquivo, não empurra mais o texto da página para baixo e tem o texto disposto ao redor.
    - **Quire (processador de texto)**: O texto começa ao lado de uma tabela flutuante empurrada para baixo por outra tabela, e não acima dela.
    - **Lectern (apresentações)**: O texto mantém e exibe gradientes circulares e retangulares, cores de gradiente transparentes e contornos transparentes ou pontilhados; texto definido sem contorno mantém essa definição.
    - **Lectern (apresentações)**: Uma forma cujo brilho não tem raio não recebe mais um halo ao ser exibida ou salva.
    - **Lectern (apresentações)**: Rótulos nas partes giradas de uma matriz SmartArt ficam na posição vertical correta.
    - **Lectern (apresentações)**: Texto centralizado em uma caixa baixa demais transborda igualmente para cima e para baixo, e não apenas para baixo.
    - **Lectern (apresentações)**: Parágrafos vazios têm a altura correspondente ao tamanho definido pelo arquivo.
    - **Lectern (apresentações)**: Uma tabela cujo estilo não está descrito no arquivo exibe linhas simples em vez dos preenchimentos do estilo padrão, e o Medium Style 1 aparece como no PowerPoint. A linha externa da tabela passa por células mescladas em sua borda.
    - **Lectern (apresentações)**: O texto de pirâmides e outros diagramas SmartArt que separam uma forma de seu texto usa a cor definida pelo PowerPoint, e não branco.
    - **Lectern (apresentações)**: Gráficos exibem a imagem ou textura de fundo e o contorno ao redor com sua própria espessura, mantendo ambos ao editar o gráfico.
    - **Lectern (apresentações)**: Texto girado e empilhado em células de tabela é exibido dessa maneira.
    - **Desenho (todos os editores)**: A forma de funil é um copo com borda oca, como no Office.
    - **Lectern (apresentações)**: Colunas de texto são preenchidas uma após a outra, como no PowerPoint, em vez de equilibradas.
    - **Quire (processador de texto)**: Gráficos e SmartArt dentro de um grupo de formas são exibidos junto com ele e permanecem quando o grupo é desagrupado.
    - **Quire (processador de texto)**: Um tipo de forma apenas declarado pelo arquivo não aparece mais como uma caixa cinza "Imagem" que empurra o texto para o lado.
    - **Imagens (todos os editores)**: Ícones em imagens WMF e EMF, como botões de opção de um formulário, são transparentes ao redor de sua forma em vez de terem cantos pretos.
    - **Quire (processador de texto)**: O texto do SmartArt exibe seus marcadores e numeração.
    - **Quire (processador de texto)**: O texto em fórmulas mantém sua cor, e uma fórmula com um espaço ao lado permanece na linha em vez de ser centralizada.
    - **Quire (processador de texto)**: Acentos agudo, grave, anel e ponto em fórmulas ficam tão próximos da letra quanto os demais acentos.
    - **Ledger (planilhas)**: Barras de dados de intervalos com números negativos partem de uma linha zero tracejada: barras negativas crescem para a esquerda, com suas próprias cores, e o valor 0 não tem barra.
    - **Gráficos (todos os editores)**: Um gráfico de rosca com várias séries exibe um anel para cada uma, com seus rótulos, e o furo central tem o tamanho definido pelo arquivo.
    - **Gráficos (todos os editores)**: As caixas que os arquivos colocam atrás de títulos e legendas de gráficos são pintadas e salvas, permitindo a leitura de texto branco sobre elas.
    - **Ledger (planilhas)**: Legendas de caixas de seleção e botões de opção ficam à direita, ao centro, na parte superior ou na parte inferior, conforme definido pelo arquivo.
    - **Gráficos (todos os editores)**: Caixas de texto e setas desenhadas em um gráfico são exibidas e permanecem quando o gráfico é editado.
    - **Gráficos (todos os editores)**: Barras e colunas têm o contorno definido pelo arquivo, com sua cor, espessura e tracejado, inclusive na legenda. Gráficos no Quire usam as cores do tema do documento.
    - **Quire (processador de texto)**: A sombra de uma forma não escurece mais um preenchimento transparente; ela é tão suave quanto o preenchimento.
    - **Quire (processador de texto)**: Arcos de bloco com contorno espesso não apresentam mais pontas salientes nos cantos, e o brilho ao redor de uma forma tem a intensidade e a largura do Word.
    - **Quire (processador de texto)**: Caixas de texto com texto vertical que crescem para se ajustar ao conteúdo exibem todas as linhas.
    - **Quire (processador de texto)**: O texto do SmartArt usa a fonte do tema do documento e não é mais cortado.
    - **Quire (processador de texto)**: Delimitadores como ∥ e 〈 〉 em fórmulas não invadem mais o conteúdo que envolvem.
    - **Lectern (apresentações)**: Formas preenchidas com imagem mantêm e exibem a recoloração (como tons de cinza ou preto e branco) e o corte da imagem.
    - **Lectern (apresentações)**: Gráficos do Office 2016, como cascata, continuam sendo gráficos depois que o slide é salvo; antes restava apenas a imagem de visualização.
    - **Lectern (apresentações)**: Um SmartArt de Matriz de Ciclo sem desenho armazenado é disposto como no PowerPoint, com quatro quadrantes e um cartão de marcadores para cada um.
    - **Lectern e Quire**: Cada parágrafo de WordArt ao redor de um círculo tem seu próprio círculo.
    - **Lectern (apresentações)**: Um parágrafo definido sem marcador não herda mais um, mesmo depois de seu texto ser editado.
    - **Lectern (apresentações)**: Uma borda suave também esmaece linhas e suas pontas de seta; uma linha fina com borda suave larga fica invisível, como no PowerPoint.
    - **Ledger (planilhas)**: Barras de dados com gradiente terminam em um tom claro de sua cor, como no Excel, e não mais em branco.
    - **Ledger (planilhas)**: O texto de um cabeçalho termina no botão de filtro em vez de passar por trás dele. Células em Tw Cen MT ou Futura Lt BT usam uma fonte estreita quando essas fontes não estão instaladas, para que o texto caiba na coluna.
    - **Gráficos (todos os editores)**: Um título ou legenda movido manualmente é exibido naquela posição e permanece lá ao salvar.
    - **Ledger (planilhas)**: Em uma planilha com dados, a exibição Layout de Página solicita dados apenas na página vazia sob o ponteiro ou com a célula ativa.
    - **Gráficos (todos os editores)**: Gráficos com cantos arredondados os exibem corretamente, e as caixas de títulos e legendas mostram suas sombras; ambos são preservados ao salvar.
    - **Quire (processador de texto)**: Caixas de texto com texto vertical mongol o exibem de cima para baixo, em linhas que avançam da esquerda para a direita.
    - **Quire (processador de texto)**: Texto e tabelas em triângulos, elipses e losangos permanecem dentro da forma.
    - **Quire (processador de texto)**: Uma parada de tabulação de um estilo que o parágrafo limpa não desloca mais seu texto.
    - **Quire (processador de texto)**: Formas com rotação 3D, profundidade, contorno, bisel ou estrutura de arame parecem sólidos.
    - **Quire (processador de texto)**: WordArt de arquivos antigos do Word (VML) preenchido com uma imagem a exibe corretamente, em vez de ficar branco sobre branco.
    - **Gráficos (todos os editores)**: Os contornos da área do gráfico e da área de plotagem têm a espessura, cor e tracejado definidos pelo arquivo. Rótulos de dados exibem as caixas preenchidas e sombreadas atrás deles.
    - **SmartArt (todos os editores)**: Diagramas de Equação e Radial Divergente salvos sem desenho têm suas próprias formas em vez de uma lista de barras; no Quire e no Ledger, diagramas de Lista de Blocos Vertical também.
    - **Quire (processador de texto)**: Texto com formato 3D exibe seu contorno e bisel.
    - **Quire (processador de texto)**: Texto que um documento coloca em seu separador de notas de rodapé é exibido entre a página e as notas.
    - **Ledger (planilhas)**: Caixas de texto e formas exibem os sublinhados de seu texto (duplo, grosso, tracejado, ondulado e os demais) na cor definida pelo arquivo e os mantêm ao salvar.
    - **Ledger (planilhas)**: Letras em caixas de texto e formas ficam mais próximas ou mais afastadas conforme definido pelo arquivo.
    - **Ledger (planilhas)**: Uma Tabela Dinâmica em formato compacto com estilo Light 22 tem cabeçalhos e rótulos de linha em negrito em uma grade cinza, como no Excel.
    - **Ledger (planilhas)**: Cabeçalhos de Tabela Dinâmica exibem um funil quando o campo está filtrado e uma seta quando está classificado. O botão `[-]` de um número ou data fica ao lado dele, e esse item fica alinhado à borda direita da célula.
    - **Gráficos (todos os editores)**: Rótulos de dados de gráficos de linhas movidos manualmente não invadem a moldura do gráfico, e rótulos largos são quebrados em linhas, como no Excel.
    - **Quire (processador de texto)**: Um plano de fundo de página com padrão de duas cores usa as cores do arquivo e se repete em seu próprio tamanho, em vez de uma imagem em preto e branco esticada pela página.
    - **Gráficos (todos os editores)**: Gráficos de área exibem seus rótulos de dados, e o eixo de valor de gráficos empilhados 100% termina em 100%.
    - **Quire (processador de texto)**: O brilho e a sombra de um grupo de formas são exibidos, e uma sombra aplicada a um grupo é salva.
    - **Quire (processador de texto)**: Bordas definidas por uma tabela são desenhadas quando o lado de uma célula está como "none" sem largura, como faz o Word.
    - **Quire (processador de texto)**: Linhas horizontais de arquivos antigos do Word (VML) têm a largura do texto ou a fração dela definida pelo arquivo.
    - **Quire (processador de texto)**: Colchetes altos em fórmulas não tocam mais o que vem depois, e os limites de somatórios não invadem as linhas acima e abaixo.
    - **Lectern (apresentações)**: Contornos com gradiente são exibidos e salvos com ele, e texto transparente permanece transparente.
    - **Lectern (apresentações)**: Texto configurado para permanecer na vertical fica nivelado em uma forma girada, inclusive durante a edição, e o texto de textos explicativos de seta permanece dentro da caixa.
    - **Lectern (apresentações)**: Formas 3D sob uma câmera isométrica são inclinadas e iluminadas como no PowerPoint, e as laterais de uma forma 3D usam a cor de seu contorno.
    - **Lectern (apresentações)**: Os layouts de SmartArt Processo com Ênfase e Processo de Bloco Contínuo ficam como no PowerPoint.
    - **Gráficos (todos os editores)**: A legenda ao lado de colunas empilhadas lista as séries do topo das colunas para baixo, e títulos de gráfico preservam suas quebras de linha.
    - **Ledger (planilhas)**: Quando o ponto médio de uma escala de três cores é igual ao menor ou maior valor, as células recebem a cor daquela extremidade, como no Excel.
    - **Gráficos (todos os editores)**: Barras e colunas 3D em um eixo de datas ficam nas posições de suas datas, com espaço para os meses entre elas, e pontos em branco não deixam mais uma caixa plana.
    - **Gráficos (todos os editores)**: Barras individuais de um gráfico de barras 3D girado mantêm cor própria, e cores transparentes de barras e colunas individuais são exibidas e preservadas.
    - **Quire (processador de texto)**: Documentos Strict Open XML permanecem Strict em todas as partes ao salvar; o Word antes os recusava como danificados. Arquivos salvos dessa forma anteriormente são corrigidos ao salvá-los novamente.
    - **Quire (processador de texto)**: Planos de fundo de página com padrão têm suas duas cores na ordem correta.
    - **Quire (processador de texto)**: Formas e caixas de texto de arquivos antigos do Word (VML) exibem seus gradientes e suas sombras inclinadas, duplas e em relevo.
    - **Quire (processador de texto)**: Uma caixa de texto vazia que se ajusta ao texto não oculta mais o que está atrás dela.
    - **Gráficos (todos os editores)**: Gráficos de área 3D empilhados são exibidos em perspectiva e permanecem 3D, e a legenda ao lado de áreas empilhadas lista as séries de cima para baixo.
    - **Quire (processador de texto)**: Uma coluna de tabela tem largura suficiente para uma tabela aninhada dentro dela.
    - **Lectern (apresentações)**: Marcadores de imagem são exibidos e mantidos ao salvar; antes eram convertidos em pontos.
    - **Lectern (apresentações)**: Os layouts de SmartArt Blocos com Ênfase de Imagem e Lista de Tabelas ficam como no PowerPoint.
    - **Desenho (todos os editores)**: Formas 3D sob uma câmera isométrica fora do eixo são inclinadas e exibem os lados corretos, inclusive através de uma abertura.
    - **Lectern (apresentações)**: Formas 3D recebem a iluminação do PowerPoint sob luz forte girada e em perspectiva voltada para a esquerda.
    - **Lectern (apresentações)**: WordArt é salvo sem configurações que não existiam no arquivo, espaços após ele ocupam espaço como no PowerPoint e texto em uma Arial Black ausente mantém a largura correta.
    - **Gráficos (todos os editores)**: As barras lado a lado em um gráfico de barras horizontais, e a legenda ao lado delas, seguem de baixo para cima como no Excel. Rótulos grandes ou em negrito ficam após o final da barra, e não sobre ela.
    - **Gráficos (todos os editores)**: Uma legenda com tamanho próprio aproxima mais suas linhas antes de omitir entradas.
    - **Ledger (planilhas)**: Um cabeçalho de tabela cuja célula está vazia exibe o nome da coluna.
    - **Ledger (planilhas)**: Números no formato Texto ficam alinhados à esquerda na célula.
    - **Todos os editores**: Abrir um arquivo em uma janela já aberta ativa essa janela e entrega o foco do teclado ao documento, fazendo o cursor piscante aparecer onde antes estava uma caixa da barra de ferramentas ou outra janela. O Quire exibe o início do documento aberto em vez da posição de rolagem do documento anterior.
    - **macOS**: Restaurado o cursor de texto piscante após abrir arquivos no macOS.
    - **Ferramentas e documentação**: Adicionados links de recursos de CDN, verificações interativas de CRUD na interface gráfica e a skill `atb-office-anything-diff`, além de atualizar o guia multiplataforma de download e instalação e a documentação.

<a id="release-v1-7-0"></a>

??? note "v1.7.0 · 2026-12-27 · 4 adições · 57 correções"

    [Ver esta versão no GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.7.0)

    **Adicionado**

    - **Assistentes de IA (MCP)**: Os downloads agora incluem o servidor MCP, e `atboffice --mcp` é o único comando necessário para um cliente: ele atua no ATBOffice em execução quando permitido e diretamente nos arquivos caso contrário; `--headless` sempre atua nos arquivos.
    - **Assistentes de IA (MCP)**: `Ferramentas > Console de Assistente de IA (MCP)` inicia e para o servidor, exibe cada chamada feita por um assistente e permite desfazer o último passo, traz configurações prontas para colar no Claude Desktop, Cursor, Antigravity e Claude Code com teste de conexão e lista os documentos abertos. Um campo na barra de status de cada janela mostra o estado do servidor e a chamada em andamento.
    - **Assistentes de IA (MCP)**: Assistentes podem criar documentos, exportá-los como PDF, PNG ou qualquer formato salvo pelo editor e ler o contorno e a seleção do documento em uma única chamada. Documentos do Word e do PowerPoint abertos por um assistente agora podem ser exibidos em uma janela, como já ocorria com planilhas.
    - **Assistentes de IA (MCP)**: Uma configuração restringe os assistentes aos documentos que estão abertos. Um assistente nunca substitui outro arquivo sem informar explicitamente.

    **Corrigido**

    - **Lectern (apresentações)**: Imagens que preenchem o plano de fundo de um slide ou uma forma mantêm sua transparência e ladrilhamento no slide e no arquivo salvo; antes ficavam opacas e esticadas.
    - **Lectern (apresentações)**: Texto preenchido com imagem exibe e mantém a imagem em vez de um gradiente, e WordArt com efeito "Transformar" preenche sua forma como no PowerPoint.
    - **Lectern (apresentações)**: Formas giradas em um grupo esticado de forma desigual têm o tamanho e a posição corretos.
    - **Lectern (apresentações)**: Linhas de tabela têm altura suficiente para texto com quebra de linha, o preenchimento próprio da tabela é salvo e texto de cabeçalho configurado como não negrito permanece assim.
    - **Lectern (apresentações)**: Parágrafos da direita para a esquerda têm o marcador à direita e permanecem da direita para a esquerda ao salvar.
    - **Lectern (apresentações)**: Conectores curvos com três ou quatro curvas são desenhados como curvas em vez de caixas.
    - **Lectern (apresentações)**: O SmartArt Ciclo Multidirecional exibe caixas arredondadas e setas que apontam para os dois lados.
    - **Quire, Ledger e Lectern**: Gráficos que combinam áreas, colunas e linhas exibem todas as suas séries, cada uma no eixo definido pelo arquivo. No Ledger, editar uma célula não substitui mais um gráfico desse tipo por um gráfico de área ao salvar a pasta de trabalho.
    - **Quire, Ledger e Lectern**: Linhas em um gráfico combinado têm os marcadores e a espessura definidos pelo arquivo (ou nenhum), e o eixo à direita rotula cada etapa.
    - **Ledger (planilhas)**: Uma planilha salva com uma célula bem à direita selecionada abre na coluna A, como no Excel.
    - **Ledger (planilhas)**: A estrutura de tópicos não exibe botões para grupos dentro de um grupo recolhido.
    - **Ledger (planilhas)**: Legendas de caixas de seleção, botões e outros controles de formulário têm a fonte, o tamanho, a cor e o estilo definidos pelo arquivo.
    - **Ledger (planilhas)**: Enquanto um AutoFiltro está ativo, os números das linhas exibidas ficam azuis, como no Excel.
    - **Quire (processador de texto)**: Tabelas da direita para a esquerda exibem sua primeira coluna à direita, e a régua, o arrasto de colunas e o comando Inserir Coluna acompanham o que é exibido.
    - **Quire (processador de texto)**: Notas de fim são numeradas como i, ii, iii, salvo definição em contrário no arquivo, e o texto de uma nota de rodapé ou nota de fim começa com seu número.
    - **Quire (processador de texto)**: Colunas com "Linha entre colunas" exibem a linha na página, e não apenas na visualização da caixa de diálogo.
    - **Quire (processador de texto)**: Bordas de parágrafo com sombra exibem a sombra corretamente.
    - **Quire e Lectern**: Os símbolos de rosto triste, rosto neutro e mão levantada do Wingdings são exibidos corretamente; o rosto triste aparecia como marcador.
    - **Quire (processador de texto)**: Planos de fundo de página com gradiente "do centro" se repetem pela página como no Word.
    - **Lectern (apresentações)**: Apresentações com áudio WAV incorporado voltam a abrir no PowerPoint após salvar; antes o áudio era salvo como uma imagem comum.
    - **Lectern (apresentações)**: Brilhos e sombras em cor de tema são desenhados nessa cor e a mantêm ao salvar, em vez de ficarem pretos.
    - **Lectern (apresentações)**: Gráficos com tema próprio usam as cores desse tema.
    - **Quire, Ledger e Lectern**: Datas e números formatados ao longo do eixo de categorias de um gráfico são exibidos como tais em vez de números seriais, girados quando não cabem, e gráficos de área são sólidos a menos que o arquivo defina transparência.
    - **Quire, Ledger e Lectern**: Gráficos de radar rotulam seu eixo de valor, mantêm os rótulos de categoria afastados da teia, têm anéis sólidos e exibem uma linha na legenda.
    - **Lectern (apresentações)**: Desfazer reverte um comando como Novo Slide em uma única etapa; antes havia uma etapa extra "Editar".
    - **Assistentes de IA (MCP)**: Salvar um documento protegido por senha por meio de um assistente mantém a proteção, e um documento é encontrado em sua janela mesmo antes da execução do primeiro comando nele.
    - **Quire (processador de texto)**: Sublinhados com cor própria são desenhados nessa cor, e salvar preserva a cor e sua cor de tema.
    - **Quire (processador de texto)**: Parágrafos da direita para a esquerda ficam do lado definido pelo Word quando o alinhamento e a direção vêm de lugares diferentes, como um estilo e o parágrafo.
    - **Quire (processador de texto)**: Texto em células de tabela pode correr para cima ou para baixo na página, com cursor, cliques e seleção acompanhando a direção, e linhas de células vazias têm a altura reduzida como no Word.
    - **Quire (processador de texto)**: Células mescladas verticalmente exibem as bordas de todas as linhas que abrangem.
    - **Quire (processador de texto)**: Um documento que começa em uma página par inicia na página 2, sem página em branco nem cabeçalhos e rodapés trocados adiante.
    - **Quire, Ledger e Lectern**: Gráficos de arquivos Strict OOXML exibem seus próprios dados em vez de um gráfico de exemplo.
    - **Ledger (planilhas)**: Formas e imagens giradas cerca de 45 graus ou mais mantêm seu tamanho, tanto a partir do arquivo quanto durante a rotação e ao salvar. As alças de um objeto girado ficam nos próprios cantos e lados do objeto, que também sai girado na impressão.
    - **Ledger (planilhas)**: Cores gravadas por alguns programas com byte alfa igual a 0 não ficam mais invisíveis, e "Reduzir para caber" diminui o tamanho do texto em vez de cortá-lo.
    - **Ledger (planilhas)**: Texto orientado para baixo fica na borda direita da célula, salvo outro alinhamento, e texto girado quebra linha e mantém suas quebras de linha.
    - **Ledger (planilhas)**: A marca vermelha de um comentário fica no canto de uma célula mesclada, e qualquer parte dela exibe o comentário. Equações em formas são desenhadas e permanecem no arquivo quando um desenho é alterado.
    - **Lectern (apresentações)**: WordArt dimensionado para a forma mantém esse tamanho ao salvar em vez de encolher para 18 pontos, e texto em arco exibe cada linha em seu próprio arco, com gradiente e contorno. Editar o texto dessa forma não remove mais o efeito "Transformar".
    - **Lectern (apresentações)**: Imagens em preto e branco usam e mantêm o limiar definido no arquivo; antes era sempre 50%.
    - **Lectern (apresentações)**: Organogramas SmartArt exibem seus níveis e assistentes como no PowerPoint, e as linhas conectoras de diagramas SmartArt são desenhadas.
    - **Lectern (apresentações)**: Formas com bordas suaves esmaecem em direção às extremidades.
    - **Lectern (apresentações)**: Brilhos têm a largura do PowerPoint; antes se espalhavam cerca de três vezes mais.
    - **Ledger (planilhas)**: Pastas de trabalho que não informam qual programa fez os cálculos são recalculadas ao abrir, em vez de exibir resultados provisórios como 0.00; resultados de pastas de trabalho vinculadas são mantidos.
    - **Ledger (planilhas)**: Salvar preserva janelas divididas, a primeira célula de painéis congelados e a seleção de cada painel.
    - **Quire, Ledger e Lectern**: Gráficos de linhas 3D cujas séries não têm contorno exibem suas linhas em vez de uma grade vazia.
    - **Quire, Ledger e Lectern**: Títulos verticais de eixo com letras empilhadas são desenhados dessa maneira, e gráficos 3D exibem o título de seu eixo de profundidade.
    - **Ledger (planilhas)**: Formatos condicionais desenham e mantêm suas bordas, e cabeçalhos e rodapés mantêm as cores do arquivo na exibição Layout de Página e na impressão.
    - **Quire (processador de texto)**: Documentos com formas agrupadas de versões antigas do Word são salvos com uma única cópia do grupo; cada salvamento anterior adicionava mais cópias com tamanhos errados.
    - **Quire (processador de texto)**: Conectores angulares de versões antigas do Word são desenhados como linhas com pontas de seta em vez de caixas brancas, e as formas adotam o preenchimento, o contorno e o formato definidos por seu tipo.
    - **Quire (processador de texto)**: Contornos de texto podem ter gradiente, linha dupla e tracejada, deixando as letras legíveis.
    - **Quire (processador de texto)**: Brilhos ficam próximos às letras, sombras de texto inclinadas são desenhadas e reflexos de texto esmaecem como no Word. Brilhos de texto no Ledger também ficaram mais concentrados.
    - **Quire (processador de texto)**: Bordas duplas, triplas, grosso-fino e fino-grosso de tabelas, parágrafos e páginas são desenhadas como linhas separadas.
    - **Lectern (apresentações)**: WordArt mantém sua aparência 3D ao salvar e é desenhado girado, extrudado, contornado e biselado. As transformações "Curva" seguem as curvas do PowerPoint, inclusive no Quire.
    - **Lectern (apresentações)**: Texto sem tamanho próprio adota o tamanho padrão do PowerPoint e é salvo sem tamanho explícito, deixando de encolher. Texto vertical com colunas centralizadas fica no meio da forma.
    - **Lectern (apresentações)**: Listas de Caixas Verticais SmartArt exibem barras nas molduras, e uma Lista de Blocos Básica exibe seus subitens como marcadores. As caixas inferiores de um organograma ficam suspensas em coluna.
    - **Quire, Ledger e Lectern**: As formas de igual e diferente acompanham seus ajustes, e nuvens têm o contorno do PowerPoint.
    - **Lectern (apresentações)**: Tabelas exibem sua sombra externa. Formas com bisel têm bordas iluminadas, e texto em uma nuvem quebra linha dentro dela.
    - **CI e documentação**: Limitadas as novas tentativas de `zypper` e ignorado `publish-release` em jobs cancelados no CI de lançamento, além de adicionar e atualizar a documentação do guia do usuário de MCP.

<a id="release-v1-6-0"></a>

??? note "v1.6.0 · 2026-12-26 · 3 adições · 8 alterações · 30 correções"

    [Ver esta versão no GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.6.0)

    **Adicionado**

    - **Quire (processador de texto)**: Fórmulas exibem acentos, barras, chaves, limites e matrizes de equações, que antes permaneciam invisíveis.
    - **Lectern (apresentações)**: Reflexos e brilhos de formas, imagens e texto são exibidos; antes ficavam apenas preservados no arquivo.
    - **Quire (processador de texto)**: WordArt de documentos antigos do Word é desenhado em sua forma original, como arco, onda ou triângulo, em vez de texto simples.

    **Alterado**

    - **Quire (processador de texto)**: Documentos longos com muitas seções abrem muito mais rápido; um livro de 338 páginas leva 4 segundos em vez de 30.
    - **Quire (processador de texto)**: Balões de comentário ficam em uma faixa clara ao lado da página. Comentários longos são encurtados para que todos caibam, com "..." onde o texto é omitido.
    - **Quire, Ledger e Lectern**: Gráficos planos de barras e colunas mantêm a largura do espaçamento e a sobreposição definidas pelo arquivo.
    - **Ledger (planilhas)**: Pastas de trabalho grandes repletas de fórmulas respondem imediatamente. A primeira edição após abrir o arquivo, desfazer, refazer, colar e preencher recalculam apenas o que depende das células alteradas. Em uma pasta de trabalho com 118.000 fórmulas, uma edição leva menos de 0,1 segundo; antes levava minutos. Os resultados armazenados no arquivo permanecem exibidos até que algo de que dependam mude, salvo se o arquivo solicitar cálculo completo.
    - **Ledger (planilhas)**: Comandos não permitidos por uma planilha protegida ficam desabilitados (acinzentados), de acordo com as permissões definidas na proteção.
    - **Quire, Ledger e Lectern**: Títulos e legendas de gráficos sem cor própria ficam pretos, e gráficos de barras 3D em perspectiva preenchem sua área de gráfico como no Excel.
    - **Quire, Ledger e Lectern**: Grupos da Ribbon se fecham antes que qualquer um deles seja recolhido. No Ledger, os botões Inserir, AutoSoma, Preencher e Limpar na aba Início exibem seus nomes.
    - **Lectern (apresentações)**: Apresentações com fontes grandes incorporadas abrem várias vezes mais rápido; as fontes são descompactadas assim que os slides aparecem na tela.

    **Corrigido**

    - **Atualizações**: A janela de atualização não fecha mais o aplicativo inesperadamente quando uma atualização falha ou é cancelada, nem ao pressionar `Esc` durante um download; `Esc` cancela o download. Fechar a janela durante um download não a congela mais por cinco segundos.
    - **Ledger (planilhas)**: Fórmulas que usam um nome definido, coluna de tabela ou nome de planilha com maiúsculas/minúsculas diferentes acompanham todas as edições, e não apenas a primeira.
    - **Ledger (planilhas)**: Digitar em uma célula protegida exibe o aviso uma vez em vez de uma vez por tecla, e na Ribbon o aviso aponta para `Revisão > Desproteger Planilha`.
    - **Ledger (planilhas)**: A régua vertical da exibição Layout de Página não fica mais em branco quando a célula selecionada está em uma página fora de vista.
    - **Ledger (planilhas)**: Texto em uma fonte chinesa não instalada é exibido com uma fonte serifada, como no Excel.
    - **Quire (processador de texto)**: `Tab` e `Shift+Tab` voltam a navegar entre células de tabela em vez de sair do documento, inclusive em tabelas aninhadas.
    - **Quire e Lectern**: Texto SmartArt em formas deitadas de lado é lido nivelado e permanece dentro delas.
    - **Quire (processador de texto)**: O espaçamento entre caracteres chineses e texto latino ou dígitos é exibido, preenchimentos com pontos ficam alinhados, bordas finas de caracteres ficam cinza e os rótulos de Configurar Página não exibem mais "&".
    - **Quire, Ledger e Lectern**: Nuvens, textos explicativos de nuvem, biséis, sóis, símbolos de vários documentos e textos explicativos de seta dupla são preenchidos de forma sólida em vez de exibir furos brancos.
    - **Lectern (apresentações)**: Aspas curvas em texto chinês vertical ficam deitadas de lado e ocupam meio caractere, fazendo as colunas quebrarem onde o PowerPoint quebra.
    - **Lectern (apresentações)**: Um novo slide exibe os textos orientativos de seu layout no estilo próprio do layout, garantindo leitura em designs escuros, e a digitação começa nesse estilo. Um objeto que apenas encosta no texto orientativo de um espaço reservado vazio não o oculta mais.
    - **Lectern (apresentações)**: A barra de status exibe o nome do tema em vez de "Master slideMaster1".
    - **Lectern (apresentações)**: Apresentações com vídeo ou áudio voltam a abrir no PowerPoint após salvar. O corte do pôster e as ações de reproduzir e pausar são preservados.
    - **Lectern (apresentações)**: Imagens em um espaço reservado assumem posição, tamanho e forma do layout e permanecem no espaço reservado ao salvar.
    - **Lectern (apresentações)**: Salvar preserva as bordas diagonais, os detalhes de linha e as cores de tema das células de tabela. Alterar uma borda ou o sombreamento mantém o restante intacto.
    - **Lectern (apresentações)**: Listas numeradas continuam após um parágrafo recuado sem número. Salvar não grava mais a fonte do tema em texto que segue o tema e mantém as fontes dos marcadores.
    - **Lectern (apresentações)**: Um marcador permanece na linha de seu texto quando a primeira palavra é mais larga que a linha, e campos de data com formato próprio exibem o texto do arquivo.
    - **Quire, Ledger e Lectern**: Gráficos de colunas 3D com eixo de profundidade são desenhados em perspectiva como no PowerPoint: colunas mais finas que deixam visível a série de trás, nomes de série ao longo do eixo de profundidade e menos etapas no eixo de valor.
    - **Quire (processador de texto)**: Bordas de página com sombra exibem a sombra e a mantêm quando o documento é salvo.
    - **Quire (processador de texto)**: Capitulares têm a largura de suas letras e ficam ao lado do texto ou na margem, em vez de sobre o texto.
    - **Quire (processador de texto)**: Guias fonéticos armazenados pelo Word como campo são exibidos junto com seu texto, que antes sumia. O deslocamento de um guia acima do texto é respeitado.
    - **Quire (processador de texto)**: Marcas d'água de texto do Word preenchem sua forma em uma única linha; em marcas d'água chinesas apenas o primeiro caractere aparecia.
    - **Ledger (planilhas)**: Pastas de trabalho com fórmulas de matriz voltam a abrir no Excel após uma edição; o Ledger não confunde mais os resultados de uma fórmula desse tipo com outros dados nem exibe `#SPILL!`.
    - **Ledger (planilhas)**: SmartArt em uma planilha é exibido em vez de um gráfico de exemplo e permanece SmartArt ao ser movido.
    - **Ledger (planilhas)**: Preenchimentos de célula em gradiente e hachura e bordas diagonais são exibidos e mantidos ao editar a célula. O Excel preserva a formatação de rich text salva pelo Ledger, e códigos de cor não aparecem mais nos cabeçalhos de página.
    - **Quire, Ledger e Lectern**: Gráficos de pizza 3D são desenhados em 3D com suas fatias destacadas e exibem rótulos digitados ou movidos manualmente. Fatias estreitas têm seus rótulos ao lado da pizza.
    - **Ledger (planilhas)**: Barras de dados com extremos automáticos começam em zero, para que o menor valor também tenha barra. Pastas de trabalho cuja formatação condicional foi alterada podem ser salvas novamente.
    - **Ledger (planilhas)**: Comentários que ficam abertos permanecem na posição definida pelo Excel em vez de cobrir as células vizinhas.
    - **Quire, Ledger e Lectern**: Gráficos de dispersão e bolhas exibem linhas de grade verticais.
    - **Atualizador e empacotamento**
      - Atribuído um único proprietário à thread da caixa de diálogo de atualização.
      - Garantido que fontes incorporadas e arquivos do pacote tenham permissão de leitura global para validação da Mac App Store (`ITMS-90255`), e incluídos arquivos de artefato ocultos com proteção para uploads opcionais de lançamento no CI.

<a id="release-v1-5-0"></a>

??? note "v1.5.0 · 2026-12-25 · 8 adições · 19 correções"

    [Ver esta versão no GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.5.0)

    **Adicionado**

    - **Ledger (planilhas)**: Pastas de trabalho do Excel 97–2003 (`.xls`) abrem com muito mais do seu conteúdo
      - Fórmulas, todos os nomes definidos e proteção de planilha. Resultados salvos permanecem exibidos até que algo de que dependam mude. Fórmulas que referenciam outras pastas de trabalho, links DDE e tabelas de dados são mantidos como valores.
      - Formatos condicionais, validação de dados e AutoFiltro.
      - Imagens, formas básicas, caixas de texto, grupos, gráficos e folhas de gráfico. Tabelas Dinâmicas permanecem como valores e formas livres são omitidas.
    - **Auditoria de corpus**: `scripts/run_corpus_audit.py --compare-libreoffice` relata o que o LibreOffice preserva de cada arquivo e o ATBOffice descarta.
    - **Quire (processador de texto)**: Paridade com o Word, rodada 7
      - Referências: Inserir Citação, Gerenciar Fontes Bibliográficas e Bibliografia, no estilo APA. As fontes são salvas onde o Word as mantém. Documentos com outro estilo de citação preservam o texto das citações.
      - Referências: Marcar Entrada (`Alt+Shift+X`) com subentradas, referências cruzadas e Marcar Tudo, além de Atualizar Índice. `Inserir > Índice` agora preenche as entradas e suas páginas.
      - Correspondências: uma caixa Registro para ir a um destinatário, Atualizar Etiquetas e Verificar Erros.
      - `Arquivo > Personalizar Barra de Ferramentas`: escolha os comandos da Barra de Ferramentas de Acesso Rápido e sua ordem.
    - **Lectern (apresentações)**: Fontes incorporadas em uma apresentação são usadas enquanto ela está aberta, inclusive as compactadas pelo PowerPoint. Uma fonte instalada com o mesmo nome tem preferência.
    - **Ledger (planilhas)**: Paridade com o Excel, rodada 6
      - `Inserir > Minigráficos`: gráficos de linha, coluna e ganho/perda dentro das células. Minigráficos de arquivos abertos agora são exibidos e impressos e se movem com suas células.
      - Revisão: Tradicional para Simplificado, Simplificado para Tradicional e Conversão de Chinês para as células selecionadas ou a planilha inteira. Fórmulas permanecem inalteradas.
      - Formatar Efeitos de Texto (contorno, sombra, brilho e reflexo) para texto de formas e títulos de gráficos.
      - `Arquivo > Personalizar Barra de Ferramentas`: escolha os comandos da Barra de Ferramentas de Acesso Rápido e sua ordem.
    - **Quire (processador de texto)**: Paridade com o Word, rodada 6
      - `Arquivo > Proteger Documento`: Marcar como Final, Criptografar com Senha e Restringir Edição para leitura. Um documento protegido recusa edições de pessoas e agentes até que a proteção seja removida. Uma restrição com senha é mantida no arquivo, mas não bloqueia o documento.
      - Inserir: Folha de Rosto com três designs, Partes Rápidas (propriedades do documento e texto salvo) e Linha de Assinatura para assinatura manual.
      - Revisão: Traduzir abre a seleção ou o documento inteiro no site do Google Translate, após aviso prévio, e aplica a tradução colada ao texto.
      - Correspondências: Realçar Campos de Mesclagem, Regras (Se...Então...Senão, Próximo Registro, Perguntar), Corresponder Campos e Localizar Destinatário.
    - **Quire (processador de texto)**: Tabelas e quebra automática de texto como no Word 2010
      - Editar Pontos de Disposição: arraste, adicione e exclua os pontos ao redor dos quais o texto se ajusta. A disposição Através permite que o texto entre nas áreas abertas de uma imagem.
      - Propriedades da Tabela: Quebra de Texto e uma caixa de diálogo de Posicionamento para tabelas com texto ao redor.
      - Formatar Objeto: Mover objeto com o texto, Bloquear âncora, Permitir sobreposição e Layout em célula de tabela. Opções de Layout oferece Mover com o texto, Corrigir posição na página e Ver mais.
      - Início: Guia Fonético, Caracteres Circundados e Layout Asiático com Combinar Caracteres, Duas Linhas em Uma e Ajustar Texto. Arquivos que já os possuem agora os exibem.
      - Revisão: Tradicional para Simplificado, Simplificado para Tradicional e Conversão de Chinês para a seleção ou o documento inteiro.
      - Revisão: Comparar exibe as diferenças entre dois arquivos como alterações controladas em um novo documento. Texto e células de tabela são comparados; formatação, cabeçalhos, rodapés e notas não.
      - Ferramentas de Desenho: Preenchimento de Texto, Contorno de Texto e Formatar Efeitos de Texto (sombra, brilho e reflexo) para texto dentro de formas.
    - **Ledger (planilhas)**: Preenchimento de Texto, Contorno de Texto e Efeitos de Texto para formas e caixas de texto. Compartilhar Pasta de Trabalho explica que uma pasta de trabalho admite um editor por vez e oferece o Controle de Alterações como alternativa.

    **Corrigido**

    - **Quire (processador de texto)**: Arquivos do Word preservam mais conteúdo ao salvar
      - Referências de página e sumários mantêm os números de página do arquivo até que você atualize os campos. Antes, um indicador ausente os transformava em texto de erro. Números de página `\* roman` ficam em minúsculas.
      - Tabelas da direita para a esquerda, texto vertical em células, marcas de ênfase, contorno, sombra, relevo e formatações semelhantes de caracteres, além de configurações que desativam a formatação de um estilo.
      - Imagens dentro de caixas de texto permanecem alinhadas com o texto e mantêm seu tamanho.
      - Formatação de parágrafo controlada pode ser aceita ou rejeitada, intervalos editáveis em um documento protegido são mantidos e uma tabela dentro de um parágrafo não é mais perdida.
    - **Ledger (planilhas)**: Formatos condicionais para colunas inteiras não deixam mais a planilha lenta, e arquivos `.xls` grandes abrem cerca de três vezes mais rápido. Datas de arquivos `.xls` são números com formato próprio. Uma área de impressão com vários intervalos e a opção "ignorar em branco" desmarcada na validação de dados sobrevivem ao salvamento.
    - **Ledger (planilhas)**: O espaço entre dois intervalos retorna as células que eles compartilham, como no Excel (`B:B 3:3`); antes, colunas e linhas inteiras travavam o Ledger. Funções de títulos sem data de liquidação não ficam mais calculando indefinidamente, e uma fórmula que agora retorna texto vazio não exibe mais o resultado antigo do arquivo.
    - Arquivos com extensão incorreta abrem pelo conteúdo (por exemplo, uma pasta de trabalho `.xlsx` nomeada `.xls`), e Salvar Como sugere o nome correto. Arquivos OpenDocument exibem uma mensagem informando seu formato. Pastas de trabalho com um objeto do Word dentro não são mais recusadas como documentos do Word.
    - A auditoria semanal de corpus voltou a verificar seus arquivos; antes não encontrava nenhum e era aprovada.
    - **Ledger (planilhas)**: Paridade com o Excel, rodada 7
      - Após ir para outra planilha e salvar, apenas a aba dessa planilha fica selecionada. Antes, o Excel podia abrir o arquivo com ambas agrupadas e editá-las juntas.
      - Em telas a 200%, linhas em 宋体, 新細明體, 微软雅黑 e Times New Roman e os cabeçalhos de linha têm o tamanho definido pelo Excel. Alturas declaradas no arquivo são salvas sem alterações.
      - Uma célula com quebra de linha cujo texto cabe em uma linha não gera mais uma linha com o dobro da altura.
      - A exibição Layout de Página tem uma régua vertical, e ambas as réguas acompanham a página da célula ativa e marcam as células selecionadas. Páginas sem dados exibem "Clique para adicionar dados".
      - Uma configuração de página sem tamanho de papel declarado usa papel Carta (Letter), como no Excel, e não mais A4.
      - Os níveis de uma Tabela Dinâmica compacta recuam para a direita junto com seus botões `[-]`.
      - Gráficos de barras 3D horizontais em perspectiva usam a largura de espaçamento do arquivo e têm faces laterais claras.
    - **Quire (processador de texto)**: O espaço antes de um parágrafo no topo de uma página é mantido onde o Word o mantém: no início do documento, após uma quebra de seção para a próxima página e, em documentos do Word 2010 e anteriores, com Quebra de página antes. Após os dois últimos casos, o espaço depois do parágrafo anterior é subtraído dele.
    - **Quire (processador de texto)**: Paridade com o Word, rodada 7
      - Salvar preserva a numeração de página, o tipo de quebra de seção, proteção de formulário, direção do texto, alinhamento vertical e o código de papel de uma seção.
      - Salvar preserva fontes e cores de tema, "não verificar ortografia", negrito e itálico de scripts complexos, marcas da direita para a esquerda e alinhamento à esquerda que substitui o estilo. Não grava mais um idioma em cada trecho nem margens de célula em cada tabela.
      - As linhas acima de notas de rodapé e notas de fim mantêm sua formatação.
      - Linhas quebradas de listas ficam alinhadas à primeira palavra quando o arquivo cancela um recuo de primeira linha em caracteres.
      - Balões de alterações de formatação usam a cor das outras alterações do autor, e marcas de margem não invadem um título com borda.
      - Mesclar para Novo Documento e Mesclar para Impressora geravam um documento vazio. Cartas mescladas agora preservam suas tabelas, imagens e notas.
      - Um formato de número de página escolhido em `Inserir > Números de Página` agora é usado e salvo.
      - Estilos que o Quire adiciona a um arquivo aberto, como os de uma tabela de figuras, são salvos com ele.
    - **Lectern (apresentações)**: Paridade com o PowerPoint, rodada 7
      - Arquivos incorporados e vinculados (objetos OLE) permanecem na apresentação quando seu slide é editado e exibem sua imagem de visualização.
      - Reflexos, sombras internas, bordas suaves, desfoques e brilhos de texto são preservados quando um slide é editado. Eles ainda não são desenhados.
      - Conectores retos e personalizados continuam sendo conectores quando um slide é editado e mantêm seu efeito de tema.
      - Imagens EMF com borda feita de linhas e curvas não são mais cobertas por ela, e o topo de letras altas não é mais cortado.
    - **Ledger (planilhas)**: Paridade com o Excel, rodada 6
      - Salvar preserva um elemento vazio de proteção de pasta de trabalho, o zoom de cada exibição, planilhas da direita para a esquerda e a cor da linha de grade. Uma planilha recém-protegida declara apenas o que difere dos padrões, e uma planilha protegida que não menciona objetos permite editá-los, como faz o Excel.
      - Em telas a 200%, colunas de pastas de trabalho em DengXian e linhas automáticas em Microsoft YaHei e Trebuchet MS têm o tamanho do Excel.
      - Ícones redondos de conjuntos de ícones são sombreados, rótulos de gráficos de barras 3D mantêm a distância do Excel e um gráfico editado mantém a cor e a sombra do título.
    - **Quire (processador de texto)**: Paridade com o Word, rodada 6
      - Salvar preserva larguras automáticas de tabela, Não Quebrar Linha e Ocultar Marca de Fim de Célula, além de sombreamento de célula que apenas remove o sombreamento do estilo.
      - Salvar preserva as fontes exatas de um trecho. Não adiciona mais SimSun e Times New Roman a trechos que não as declararam. Texto oculto para web e indicadores entre parágrafos, linhas e células também são mantidos.
      - Notas de rodapé e notas de fim mantêm o número antes de seu texto quando o arquivo é aberto no Word.
      - O sombreamento de comentário cobre exatamente o texto comentado, sem lacunas entre palavras, e deixa números de lista de fora.
      - Nenhuma parte de uma marca de margem aparece entre as linhas de um cabeçalho.
      - Documentos grandes abrem e salvam em cerca de metade do tempo.
      - Uma mala direta com destinatários excluídos não usa mais os dados dos destinatários errados, e um campo IF preserva o campo de mesclagem que compara.
    - **Lectern (apresentações)**: Paridade com o PowerPoint, rodada 6
      - Controles ActiveX permanecem controles ativos quando seu slide é editado, inclusive quando movidos, redimensionados ou renomeados. Antes eram salvos como imagens.
      - Imagens, vídeos e áudios não modificados não são mais gravados uma segunda vez a cada salvamento.
      - Preenchimentos em gradiente são espelhados em formas invertidas.
      - Caracteres de texto vertical distribuído não são mais cortados, e uma linha que começa com texto pequeno tem a altura de seu maior texto.
      - Tw Cen MT é exibida em Arial quando não está instalada, inclusive no Windows.
    - **Quire (processador de texto)**: O cursor abaixo de tabelas, tabelas flutuantes e quebra de texto em células
      - Uma tabela inserida antes de uma quebra de página ou no fim de uma seção tem um parágrafo abaixo dela na mesma página. Dê um clique duplo abaixo de uma tabela que termina a página para iniciar um parágrafo ali.
      - Cliques ao lado e abaixo de uma tabela com texto ao redor vão para o texto, e não para dentro da tabela.
      - As setas Para Cima e Para Baixo atravessam tabelas em cabeçalhos, rodapés, notas de rodapé e caixas de texto, além de tabelas com três ou mais páginas, linha por linha. Tabelas em notas de rodapé agora são exibidas.
      - Texto em uma célula se ajusta ao redor de uma imagem posicionada a partir da margem, e uma imagem em uma célula permanece onde estava ao receber quebra automática de texto.
      - Texto acima de uma tabela flutuante, ou acima de uma tabela com uma imagem que alcança mais alto, se ajusta ao redor dela.
      - Objetos que não podem se sobrepor são mantidos separados também na frente e atrás do texto, mesmo quando apenas um deles proíbe a sobreposição, considerando a área ocupada após a rotação.
    - **Quire (processador de texto)**: Tabelas e quebra automática de texto como no Word 2010
      - Uma tabela sempre tem um parágrafo após ela, permitindo continuar digitando abaixo. Inserir uma tabela no meio do texto o divide, e inseri-la em uma célula cria uma tabela aninhada.
      - Para Cima e Para Baixo percorrem células altas e centralizadas linha por linha até sair da tabela. Não param mais no início de uma linha quebrada.
      - `Enter` no início de uma tabela que abre o documento cria espaço acima dela, e `Ctrl+Shift+Enter` divide a tabela.
      - Cliques em tabelas aninhadas e à direita de uma imagem com texto nos dois lados caem no local correto.
      - Texto acima da âncora de uma imagem também se ajusta ao redor da imagem, e um parágrafo que passa para a próxima página se ajusta ao redor de sua imagem lá.
      - Texto em células de tabela se ajusta ao redor de imagens na célula. Imagens que não podem se sobrepor são mantidas separadas, e posições relativas a um caractere, linha ou margem interna são respeitadas.
      - Colunas de uma tabela automática sem larguras declaradas têm a largura de seu conteúdo.
    - **Quire (processador de texto)**: Paridade com o Word, rodada 5
      - Salvar preserva a grade do documento, para que o espaçamento entre linhas e as linhas de tabela não encolham mais ao abrir o arquivo no Word.
      - Espaçamento de parágrafo definido como 0 permanece 0 em vez de retornar ao estilo.
      - Linhas de tabela que começam mais para dentro ou terminam antes mantêm seu deslocamento, e larguras automáticas de célula são preservadas.
      - Bordas de caractere são desenhadas como uma única caixa completa, inclusive ao redor de texto sem outra formatação.
      - Células de tabela sombreadas e texto sombreado não exibem mais linhas claras tênues.
      - Efeitos de texto do Word 2010 sobrevivem ao salvamento.
      - Um guia fonético mais largo que seu texto não se sobrepõe mais ao texto ao lado.
      - Rejeitar um parágrafo inserido não transfere mais sua formatação para o parágrafo seguinte.
    - **Ledger (planilhas)**: Paridade com o Excel, rodada 5
      - O Excel 2010 volta a abrir pastas de trabalho que vieram sem tema após serem salvas pelo Ledger, e novas pastas de trabalho têm um tema válido.
      - Colunas não redimensionadas mantêm sua largura exata no arquivo, e colunas ocultas mantêm a largura na qual voltam a ser exibidas.
      - Alturas de linha em telas de alta resolução e a altura dos cabeçalhos de coluna correspondem ao Excel, evitando que as planilhas desloquem para cima ou para baixo.
      - Linhas de grade e a sombra sobre células selecionadas usam as cores do Excel. Linhas de grade impressas permanecem inalteradas.
      - Tabelas Dinâmicas: filtros de relatório têm sombreamento e botão próprios, colunas de total geral não ficam em negrito nos estilos claros 15–21 e o texto do cabeçalho não é mais cortado ao lado de uma célula vazia.
      - Permissões armazenadas para uma planilha não protegida são preservadas quando a planilha é editada.
    - **Lectern (apresentações)**: Paridade com o PowerPoint, rodada 5
      - Gráficos e SmartArt não editados mantêm suas partes inalteradas quando outro objeto no slide é editado. Cópias no mesmo slide ou em outro também preservam seu conteúdo completo.
      - Gráficos de dispersão e bolhas editados mantêm uma cor por série, eixo X numérico e limites de eixo fixos.
      - Imagens exibidas muito menores que seu tamanho real, como visualizações de controles ActiveX, não perdem mais traços finos.
      - Um espaço reservado vazio com o texto orientativo próprio do layout tem uma moldura sólida fina, e texto em Tw Cen MT é exibido em Arial quando a fonte está ausente, como no PowerPoint.
    - **Fontes CJK incorporadas**: Incorporadas fontes CJK de código aberto sob licença SIL OFL por meio de um manifesto de download verificado.
    - **Compilação, empacotamento e documentação**
      - Adicionado empacotamento Linux multi-distro, testes de fumaça e publicação em repositórios ao fluxo de lançamento, atualizados os e-mails de mantenedor Linux/AUR e de contato, e adicionado um guia multiplataforma de download e instalação.
      - Adicionadas regras de baixo risco, compartilhamento entre editores e layout em `AGENTS.md`, e restringidas as permissões de token do fluxo de auditoria de corpus.

<a id="release-v1-4-0"></a>

??? note "v1.4.0 · 2026-12-24 · 3 adições · 10 correções"

    [Ver esta versão no GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.4.0)

    **Adicionado**

    - **Quire, Ledger e Lectern**: Funções compartilhadas entre os editores agora têm a mesma aparência e comportamento em cada um deles
      - Inserir Tabela: o Lectern usa a caixa de diálogo do Quire, com Ajuste Automático e tamanho memorizado, e abre a primeira célula para digitação.
      - Ferramentas de Tabela: as mesmas opções de estilo, Excluir, Ajuste Automático, Dividir Células e nove alinhamentos de célula no Quire e no Lectern.
      - Zoom: uma única caixa de diálogo com predefinições, percentual digitado e os ajustes adequados a cada editor.
      - Formas: uma única galeria com as mesmas formas, conectores e setas.
      - Ferramentas de Desenho e Imagem: os mesmos menus para preenchimento, contorno, tracejados, efeitos, estilos rápidos, correções, rotação, ordenação e Compactar Imagens.
      - Painel de Seleção: um único painel com caixas de seleção, Mostrar Tudo, Ocultar Tudo, Renomear e movimentação de vários objetos de uma vez. O Ledger agora pode ocultar objetos e mantém isso, além dos nomes e da ordem dos objetos, no arquivo.
      - Barra de ferramentas de Desenho: as mesmas opções de linha, tracejado, seta e sombra da Ribbon, com a opção atual marcada. Setas também estão no menu Contorno da Forma, e a barra de ferramentas do Ledger conta com botão de cor de linha.
      - Hiperlink: o Quire pode editar e remover links; o Lectern pode vincular a um slide.
      - Lectern: caixa de diálogo Fonte e menu de espaçamento entre linhas do Quire, Colar Especial, Excluir Todos os Comentários e Rejeitar Tudo.
      - Quire: Excluir, Anterior e Próximo para comentários.
    - **Ledger (planilhas)**: Paridade com o Excel, rodada 4
      - Ferramentas de Gráfico: Linhas de Projeção, Linhas Máx-Mín, Barras Superior/Inferior e modelos de gráfico (`.crtx`) para salvar e aplicar.
      - Revisão: Permitir que Usuários Editem Intervalos, com senhas, e Controle de Alterações para a pasta de trabalho aberta.
      - Dados: Conexões e Editar Vínculos (alterar fonte, quebrar vínculo).
      - Ferramentas de Desenho: Editar Forma. Layout da Página: Efeitos de Tema.
    - **Quire (documentos)**: Paridade com o Word, rodada 4
      - Referências: Adicionar Texto, Próxima Nota de Rodapé, Mostrar Notas, Inserir Índice de Ilustrações e Atualizar Tabela.
      - Ferramentas de Imagem: Correções, Efeitos Artísticos, Remover Plano de Fundo e Layout de Imagem.
      - Ferramentas de Desenho: Criar Vínculo permite que o texto continue de uma caixa de texto para outra.
      - Menu Alinhar em Layout da Página, Ferramentas de Imagem e Ferramentas de Desenho, com Distribuir.

    **Corrigido**

    - **Lectern (apresentações)**: `Tab` move para a próxima célula da tabela em vez de inserir um caractere de tabulação; bordas de tabela permanecem na tabela na tela; visitar uma célula não gera nada para desfazer.
    - **Quire (documentos)**: Dicas de Tela de hiperlink são lidas e salvas; links recém-adicionados são desenhados na cor de link.
    - **Quire (documentos)**: Tracejados e pontas de seta de linhas de documentos antigos do Word (VML) são exibidos, e pontas de seta alteradas são salvas.
    - **Quire, Ledger e Lectern**: Toda nova forma recebe um nome próprio, como "Rectangle 2".
    - **Ledger (planilhas)**: Formas recém-desenhadas exibem sombra, brilho e tracejados de contorno antes de reabrir a pasta de trabalho.
    - **Ledger (planilhas)**: Paridade com o Excel, rodada 4
      - Comentários mantêm sua posição, tamanho e rich text ao salvar a pasta de trabalho; novos comentários aparecem ao lado da célula.
      - Estilos de Tabela Dinâmica Light 15–28 ficam como no Excel 2010, e o texto do cabeçalho não invade o botão de filtro.
      - A exibição Layout de Página mostra folhas de papel separadas e esmaece as páginas sem nada para imprimir.
      - Em telas com escala, as colunas têm a largura definida pelo Excel ali, para que gráficos e formas cubram as mesmas células.
      - Alterações em um gráfico vindo do arquivo, como tipo, legenda ou cores, são salvas.
      - Comentários são salvos corretamente em arquivos de outros programas e em planilhas com imagem no cabeçalho ou rodapé.
      - Botões de segmentação de dados usam o formato numérico do campo; formatos como `.0` mantêm os dígitos antes do ponto.
    - **Quire (documentos)**: Paridade com o Word, rodada 4
      - Comentários que terminam entre linhas, células ou parágrafos de tabela mantêm seu intervalo ao salvar.
      - Documentos com caixas de texto vinculadas voltam a abrir, e o texto preenche cada caixa.
      - Texto movido com o Controle de Alterações ativado é salvo como movimentação, e não como exclusão e inserção.
      - Texto que não cabe em uma caixa de texto é cortado nas margens internas; marcas de corte permanecem atrás dos cabeçalhos.
      - Fontes não instaladas usam uma fonte serifada alternativa quando o documento as define assim.
      - Legendas trazem um campo de número, permitindo que o Word monte e atualize índices de ilustrações a partir delas.
    - **Lectern (apresentações)**: Paridade com o PowerPoint, rodada 4
      - Arcos, círculos e botões de WordArt acompanham o ângulo definido no arquivo e mantêm o tamanho do texto.
      - Paradas de tabulação de parágrafo são lidas, dispostas e salvas; texto após um marcador alinha-se com suas linhas quebradas em todos os níveis de tópico.
      - Diagramas salvos sem desenho dimensionam seu texto conforme a definição do layout.
      - Títulos, eixos e legendas de gráficos usam o tamanho de texto definido para o gráfico inteiro, ou os padrões 18 pt e 10 pt do Office.
      - Formas extrudadas vistas obliquamente são iluminadas como no PowerPoint 2010.
    - **Quire e Ledger**: Gráficos usam os mesmos tamanhos de texto; gráficos do Quire medem o texto em pontos.
    - **Correções de paridade e salvamento entre aplicativos (R1–R3)**
      - **Quire (documentos)**: Rodadas 1–3 de paridade com o Word cobrindo layout, paginação e correções de salvamento DOCX.
      - **Ledger (planilhas)**: Rodadas 1–3 de paridade com o Excel cobrindo renderização, cálculo e correções de salvamento XLSX.
      - **Lectern (apresentações)**: Rodadas 1–3 de paridade com o PowerPoint cobrindo layouts/espaços reservados personalizados de slide, renderização e correções de salvamento PPTX.

<a id="release-v1-3-0"></a>

??? note "v1.3.0 · 2026-12-22 · 4 correções · 1 manutenção"

    [Ver esta versão no GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.3.0)

    **Corrigido**

    - **Quire (documentos)**: Correções de paridade de renderização e layout (craft-diff) com o Word.
    - **Ledger (planilhas)**: Correções de paridade de renderização e recursos (craft-diff) com o Excel e pendências subsequentes de craft-diff.
    - **Lectern (apresentações)**: Correções de paridade de renderização e recursos (craft-diff) com o PowerPoint, além de sublinhados grossos, duplos e compostos durante a edição de texto.
    - **CI multiplataforma**: Corrigidos testes que falhavam no macOS e no Windows no CI de lançamento.

    **Manutenção**

    - Atualizado o `.gitignore`.

<a id="release-v1-2-0"></a>

??? note "v1.2.0 · 2026-12-20 · 1 adições · 1 desempenho · 1 correções · 1 docs"

    [Ver esta versão no GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.2.0)

    **Adicionado**

    - **Arquitetura MVC e superfície de agentes MCP**
      - Base compartilhada Model/Control, sessão de documento, barramento de comandos e superfície de agentes MCP stdio/localhost.
      - Migrados os comandos do Ledger, Quire e Lectern para a camada Control.

    **Desempenho**

    - **Ledger (planilhas)**: Acelerado o recálculo de fórmulas e corrigida a falha em totais acumulados longos.

    **Corrigido**

    - **Testes e CI**: Corrigidas verificações instáveis de widgets e temporização em `main`.

    **Documentação**

    - Adicionados documentos de design da arquitetura MVC.

<a id="release-v1-1-0"></a>

??? note "v1.1.0 · 2026-12-17 · 1 adições · 3 correções"

    [Ver esta versão no GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.1.0)

    **Adicionado**

    - **Paridade de interface e barra de ferramentas com o MS Office 2010**: Resolvidas lacunas de paridade na interface, ações da barra de ferramentas e itens-chave em relação ao MS Office 2010.

    **Corrigido**

    - **Paridade de renderização rodada 2 com o MS Office 2010**: Corrigidos problemas de paridade de renderização da rodada 2 no Quire, Ledger e Lectern.
    - **Menu de estouro da barra de ferramentas**: Exibido menu suspenso de estouro para botões ocultos da barra de ferramentas.
    - **Layout da barra de status**: Mantidos o alternador de exibição e o controle de zoom da barra de status alinhados à direita.

<a id="release-v1-0-0"></a>

??? note "v1.0.0 · 2026-12-14 · 3 adições · 1 desempenho · 5 correções · 1 manutenção"

    [Ver esta versão no GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v1.0.0)

    Primeiro lançamento 1.0.0 do ATBOffice, concluindo a Fase 14 de paridade completa da suíte, localização, atualização automática e otimização de desempenho no Quire, Ledger e Lectern.

    **Adicionado**

    - **Atualização automática**: Suporte a atualização automática multiplataforma via `latest.json` do GitHub Releases.
    - **Localização (i18n)**
      - Opção de seguir o idioma do sistema como padrão.
      - Concluídos os catálogos de idioma espanhol (`es`) e russo (`ru`), além de botões padrão do Qt, rótulos de ação e textos de interface localizados.
    - **Pincel de Formatação e fontes**: Um clique duplo no Pincel de Formatação o mantém ativo até pressionar `Esc` ou clicar novamente no Quire, Ledger e Lectern; as caixas de fonte listam as fontes instaladas.

    **Desempenho**

    - **Quire (writer)**: Paginação incremental com emenda final (tail-splice) e cache de propriedades de parágrafo resolvidas.

    **Corrigido**

    - **Shell e interface**
      - Unificada a caixa de diálogo `Ajuda -> Sobre o ATBOffice` em todas as janelas.
      - Uma abertura com falha não deixa mais janela vazia e um arquivo já aberto é trazido para frente; rascunhos de salvamento automático são serializados fora da thread da interface e renomeados no lugar; cada atalho tem um único significado por editor e o Ledger recebe as teclas de preenchimento/inserção/exibição do Excel; cada exceção silenciada é registrada ou explicada; arquivos soltos abrem em seu próprio editor e a caixa de diálogo Abrir lista todos os tipos; caixas de diálogo seguem o tema, uma troca de tema alcança todas as janelas, cada editor tem seu próprio formato padrão de salvamento e erros de abertura são traduzidos; verificações de atualização ocorrem uma de cada vez, uma versão pode ser ignorada e a ausência de lançamento não é tratada como erro.
    - **Quire (documentos)**
      - Layout misto de texto e imagem e interação com objetos.
      - Fidelidade de desenho DOCX e área de transferência rica.
      - Comandos de formatação, estado da barra de ferramentas e navegação.
    - **Ledger (planilhas)**
      - Correção de dados, desfazer e preservação em ida e volta de arquivos.
      - Edição, navegação, planilhas e comandos.
    - **Lectern (apresentações)**
      - Segurança de dados, roteamento de visualização e correção de comandos.
      - Paridade na edição de slides, formas e texto.
    - **Paridade de renderização entre aplicativos**
      - Paridade de renderização com o MS Office 2010 no Quire, Ledger e Lectern.

    **Documentação e manutenção**

    - Adicionados a auditoria de pontos de entrada de interface da Fase 14 e o mapa de Épicos do GitHub, e ignorado o cache `.claude`.

<a id="release-v0-9-0"></a>

??? note "v0.9.0 · 2026-12-09 · 7 alterações"

    [Ver esta versão no GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v0.9.0)

    **Alterado**

    - feat(ui): adicionado tema Apple Modern HIG, ícones HiDPI e refatoração de layout anti-overflow
    - Estágio 0: correções de falhas, integridade de dados e fortalecimento do núcleo compartilhado
    - Quire Estágio 1: edição avançada, quebra de texto, tabelas, revisão e paridade de layout
    - Restante do Quire Estágio 1 — AutoFormatação de Tabela, notas de fim, colagem HTML e blocos de mesclagem
    - Ledger Estágio 2 — integridade de fórmulas, edição, gráficos, objetos, ferramentas de dados, proteção e desfazer
    - Estágio 3: Lectern (PowerPoint) — paridade de nível industrial
    - Estágio 4: fidelidade DrawingML/EMF, vinculação de configurações globais e transparência de interface

<a id="release-v0-8-0"></a>

??? note "v0.8.0 · 2026-12-06 · 2 adições · 1 correções · 1 docs · 1 manutenção"

    [Ver esta versão no GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v0.8.0)

    **Adicionado**

    - **Tema e configurações de interface**
      - Unificadas as caixas de diálogo de tema Luna e Suite em uma única caixa de configurações.
      - Desacoplada a paleta de cores do tema do estilo de layout da interface.
    - **Ferramentas de QA e comparação visual**
      - Adicionadas suítes de QA de ações de edição DOCX/XLSX/PPTX e corrigidas lacunas descobertas de recursos e round-trip.
      - Adicionados o executor de comparação visual `big_files` e o script de captura de telas da interface em inglês com imagens de visualização.

    **Corrigido**

    - **Renderização e paridade**
      - Unificadas métricas de pintura sem hinting e fallback para Helvetica no Windows no Quire.
      - Alinhada a paridade de renderização PPTX/DOCX/XLSX.
      - Aprimorada a renderização da interface em inglês para capturas de tela e reforçado o isolamento de captura.

    **Documentação**

    - Dividido o README em inglês padrão e chinês simplificado, adicionados `CONTRIBUTING` e `LICENSE-COMMERCIAL` bilíngues em inglês/chinês e movidos os documentos secundários bilíngues para `docs/` com links relativos atualizados.

    **Manutenção**

    - Substituídos documentos antigos removidos por fixtures gerados e sincronizado `expectations.json`, atualizado o teste de visibilidade do menu `pageSetup` e ignorados fixtures de documento inválidos.

<a id="release-v0-7-0"></a>

??? note "v0.7.0 · 2026-12-02 · 4 alterações"

    [Ver esta versão no GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v0.7.0)

    **Alterado**

    - Unificação do cursor do Quire, DPI da tela e geometria visual das linhas
    - Paridade de cabeçalho/rodapé, herança de estilos e decoração de parágrafo no Quire
    - Paridade de fidelidade de renderização de tabelas e paginação multisseção no Quire
    - Paridade avançada de layout OOXML e acabamento visual no Quire

<a id="release-v0-6-0"></a>

??? note "v0.6.0 · 2026-11-30 · Manutenção e melhorias incrementais"

    [Ver esta versão no GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v0.6.0)

    Manutenção e melhorias incrementais. [Ver comparação completa de commits no GitHub](https://github.com/aitobox/ATBOffice/compare/v0.5.0...v0.6.0).

<a id="release-v0-5-0"></a>

??? note "v0.5.0 · 2026-11-29 · Manutenção e melhorias incrementais"

    [Ver esta versão no GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v0.5.0)

    Manutenção e melhorias incrementais. [Ver comparação completa de commits no GitHub](https://github.com/aitobox/ATBOffice/compare/v0.4.0...v0.5.0).

<a id="release-v0-4-0"></a>

??? note "v0.4.0 · 2026-11-29 · Manutenção e melhorias incrementais"

    [Ver esta versão no GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v0.4.0)

    Manutenção e melhorias incrementais. [Ver comparação completa de commits no GitHub](https://github.com/aitobox/ATBOffice/compare/v0.3.0...v0.4.0).

<a id="release-v0-3-0"></a>

??? note "v0.3.0 · 2026-11-28 · Manutenção e melhorias incrementais"

    [Ver esta versão no GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v0.3.0)

    Manutenção e melhorias incrementais. [Ver comparação completa de commits no GitHub](https://github.com/aitobox/ATBOffice/compare/v0.2.0...v0.3.0).

<a id="release-v0-2-0"></a>

??? note "v0.2.0 · 2026-11-26 · Primeiro lançamento público"

    [Ver esta versão no GitHub ↗](https://github.com/aitobox/ATBOffice/releases/tag/v0.2.0)

    Primeiro lançamento público do ATBOffice — estabelecendo a suíte de escritório multiplataforma em Python 3.12 / PySide6 entre **Quire**, **Ledger** e **Lectern**.

    **Destaques**

    - **Base da suíte**: Arquitetura multiplataforma PySide6 com suporte a Windows, macOS e Linux, incluindo ActionRegistry unificado, barra de menus nativa do macOS, Central de Início com visualizações e paleta Office 2003 Luna.
    - **OOXML sem perdas e criptografia**: Motor de empacotamento OPC incremental sem perdas com ordem estrita de esquema XML (`lxml`), criptografia/descriptografia AES padrão e ágil ECMA-376 (`msoffcrypto-tool`) e salvamento atômico reforçado.
    - **Ledger (planilhas)**: Lexer de fórmulas, analisador AST com precedência de Pratt, recálculo topológico DAG com detecção de ciclos e cálculo iterativo, biblioteca principal de funções de planilha, matrizes dinâmicas, referências estruturadas, janela de visualização virtualizada da grade, estrutura de tópicos, painéis divididos e suporte ao formato `.xls` legado.
    - **Quire (processador de texto)**: Motor de layout e paginação de documentos, modos de exibição, Controle de Alterações, objetos flutuantes, renderização de cabeçalho/rodapé e caixas de diálogo de formatação integradas.
    - **Lectern (apresentações)**: Editor de slides, ciclo de vida reforçado da cena, visualizações ao vivo, ensaio de intervalos e fidelidade visual de gráficos 3D e SmartArt.
    - **Recursos de produtividade compartilhados**: Histórico de desfazer/refazer limitado por documento com listas suspensas, Visualização de Impressão unificada (`QPrinter`), inserção compartilhada de Clipart/WordArt e área de transferência com vários itens e colagem de imagens.

    Para o histórico completo de commits e PRs deste lançamento inicial, consulte a [página de lançamento do GitHub para v0.2.0](https://github.com/aitobox/ATBOffice/releases/tag/v0.2.0).

---

Procurando instaladores ou o histórico completo de commits? Acesse [GitHub Releases](https://github.com/aitobox/ATBOffice/releases) ou consulte [Download e instalação](download.md) para saber como atualizar em cada plataforma.
