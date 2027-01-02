# Usando o ATBOffice com Assistentes de IA (MCP)

O ATBOffice possui uma ponte local integrada chamada **MCP** (*Model Context Protocol*). Depois de ativá-la, aplicativos de IA que você já usa — como **Claude Desktop**, **Cursor**, **Antigravity** ou **Claude Code** — podem ler, escrever, formatar e exportar seus arquivos do Word (`.docx`), Excel (`.xlsx`) e PowerPoint (`.pptx`) diretamente no seu computador, como um colega prestativo sentado ao seu lado.

- **Desligado até você ativar** — nada fica rodando em segundo plano a menos que você clique em **Iniciar**.
- **Veja cada mudança ao vivo e desfaça quando quiser** — as edições aparecem direto na tela no **Quire**, **Ledger** ou **Lectern**, e pressionar `Ctrl+Z` (`Cmd+Z` no macOS) desfaz tudo como se fosse sua própria digitação.
- **Nada extra para instalar** — já vem integrado nos downloads padrão para **macOS (DMG)**, **Windows** e **Linux**.

> [!NOTE]
> A versão da **Mac App Store** roda dentro do App Sandbox da Apple e não pode incluir MCP local. No macOS, baixe o DMG direto notarizado em [Download e Instalação](download.md) para usar este recurso. *(Se você executa o ATBOffice a partir do código-fonte Python, instale o extra opcional uma vez com `python -m pip install -e ".[mcp]"`.)*

---

## Duas formas práticas de usar no dia a dia

| Forma | Melhor para | O que você vê |
| :--- | :--- | :--- |
| **1. Editar juntos ao vivo** *(Recomendado para iniciantes)* | Refinar um documento, adicionar uma tabela ou estilizar slides enquanto acompanha | Cada mudança aparece na janela aberta do ATBOffice — pressione `Ctrl+Z` / `Cmd+Z` se não gostar. |
| **2. Tarefas em lote em segundo plano** | Converter uma pasta inteira para PDF ou resumir várias planilhas de uma vez | Trabalha em silêncio em segundo plano, sem abrir janelas, e salva os arquivos finalizados. |

Você só precisa configurar **uma vez** usando o **Modo inteligente** — o ATBOffice escolhe automaticamente a opção certa (edita as janelas abertas quando o ATBOffice está rodando com o MCP ativado, ou trabalha nos arquivos diretamente quando não está).

---

## Configuração passo a passo (3 passos simples)

Você não precisa decorar comandos nem editar arquivos complicados do zero — o **Console MCP** integrado do ATBOffice gera o texto exato para copiar e colar.

### Passo 1: Ative o servidor MCP no ATBOffice

1. Abra o ATBOffice e clique em **Ferramentas → Console do Assistente de IA (MCP)…** (ou clique no pequeno indicador **MCP** no canto inferior direito de qualquer janela).
2. Clique em **Iniciar Servidor MCP** no canto superior direito.
3. Confira a linha de status no canto superior esquerdo — quando aparecer o ponto azul e `Listening on http://127.0.0.1:7345/mcp`, o servidor estará pronto.

*(Dica: Há duas caixas de seleção opcionais logo abaixo da linha de status.)*

- **Iniciar automaticamente com o ATBOffice** — marque se você usa assistentes de IA com frequência e não quer clicar em **Iniciar** toda vez que abrir o aplicativo.
- **Restringir apenas aos documentos abertos no momento** — marque para maior tranquilidade. Seu aplicativo de IA só poderá mexer nos documentos que já estão abertos na tela e não poderá abrir, criar ou sobrescrever outros arquivos do computador.

---

### Passo 2: Conecte seu aplicativo de IA (escolha o Método 1 ou o Método 2)

A maioria das pessoas deve usar o **Método 1**. Só use o **Método 2** se o seu aplicativo de IA pedir especificamente uma URL local da web.

#### Método 1: Configuração padrão de aplicativo *(Recomendado — funciona com Claude Desktop, Cursor, Antigravity e Claude Code)*

1. No **Console do Assistente de IA (MCP)**, clique na aba **Configuração do Cliente**.
2. No menu suspenso **Cliente**, escolha seu aplicativo de IA (por exemplo, **Claude Desktop**).
3. Mantenha a primeira opção selecionada: **Modo inteligente: edita os documentos abertos na tela ou trabalha nos arquivos diretamente quando o ATBOffice não estiver em execução**.
4. Clique em **Testar Conexão** na parte inferior — confirme se aparece **`Connected. Tools available: 15`**.
5. Clique em **Copiar** no canto inferior esquerdo.
6. Veja a linha logo acima da caixa de texto — ela indica exatamente qual arquivo abrir (confira a aba do seu sistema operacional abaixo). Abra esse arquivo em qualquer editor de texto, cole o conteúdo copiado e salve.

![Console do Assistente de IA (MCP) do ATBOffice exibindo a configuração stdio do cliente Claude Desktop](/guide/assets/images/mcp-console-client-claude.png)
*Siga o console de cima para baixo: confirme o ponto azul `Listening on...` (1), selecione **Claude Desktop** e **Modo inteligente** (2), verifique **`Connected. Tools available: 15`** com **Testar Conexão** (3) e clique em **Copiar** (4). (O layout e os botões do console são idênticos no Windows e no Linux — clicar em **Copiar** insere automaticamente o caminho correto para a sua máquina.)*

Escolha seu sistema operacional abaixo para conferir os caminhos dos arquivos de configuração, exemplos JSON e dicas da plataforma (trocar uma vez atualiza todas as abas de plataforma desta página):

=== "macOS"

    **Locais dos arquivos de configuração**

    - **Claude Desktop**: `~/Library/Application Support/Claude/claude_desktop_config.json`
    - **Cursor**: `~/.cursor/mcp.json`
    - **Antigravity**: `~/.gemini/antigravity/mcp_config.json`

    **Exemplo de configuração JSON**

    ```json
    {
      "mcpServers": {
        "atboffice": {
          "command": "/Applications/ATBOffice.app/Contents/MacOS/atboffice_launcher",
          "args": [
            "--mcp"
          ]
        }
      }
    }
    ```

    **Comando de uma linha para Claude Code**

    ```bash
    claude mcp add --scope user atboffice -- /Applications/ATBOffice.app/Contents/MacOS/atboffice_launcher --mcp
    ```

    !!! important "Observações para macOS"

        Clicar em **Copiar** no console sempre preenche o caminho certo automaticamente. Se algum dia você digitar manualmente, use sempre `/Applications/ATBOffice.app/Contents/MacOS/atboffice_launcher` (o `CFBundleExecutable` real do aplicativo). **Não** use `.../Contents/MacOS/ATBOffice` — em volumes APFS que não diferenciam maiúsculas de minúsculas, ele aponta para o link simbólico do diretório de dados `../Resources/atboffice` e falha com `PermissionError: [Errno 13] Permission denied`. Observe também que a versão da **Mac App Store** roda no App Sandbox da Apple sem MCP local; use o DMG notarizado de [Download e Instalação](download.md).

=== "Windows"

    **Locais dos arquivos de configuração**

    - **Claude Desktop**: `%APPDATA%\Claude\claude_desktop_config.json` (normalmente `C:\Users\<YourName>\AppData\Roaming\Claude\claude_desktop_config.json` — digite `%APPDATA%\Claude` na barra de endereço do Explorador de Arquivos para abrir)
    - **Cursor**: `%USERPROFILE%\.cursor\mcp.json`
    - **Antigravity**: `%USERPROFILE%\.gemini\antigravity\mcp_config.json`

    **Exemplo de configuração JSON** (substitua pela pasta onde você extraiu o ZIP portátil, como `%LOCALAPPDATA%\ATBOffice` ou `D:\Apps\ATBOffice`)

    ```json
    {
      "mcpServers": {
        "atboffice": {
          "command": "C:\\Users\\<YourName>\\AppData\\Local\\ATBOffice\\atboffice.exe",
          "args": [
            "--mcp"
          ]
        }
      }
    }
    ```

    **Comando de uma linha para Claude Code** (PowerShell / Prompt de Comando)

    ```powershell
    claude mcp add --scope user atboffice -- "C:\Users\<YourName>\AppData\Local\ATBOffice\atboffice.exe" --mcp
    ```

    !!! note "Observações para Windows"

        - As barras invertidas dentro do JSON precisam ser duplicadas (`\\`). Clicar em **Copiar** no Console MCP faz o escape automaticamente.
        - Se você usa a edição portátil `.zip` e algum dia mover a pasta extraída, reabra o Console MCP e clique em **Copiar** novamente para atualizar o caminho; o instalador `.exe` usa um diretório fixo.
        - Se o Windows SmartScreen exibir *"O Windows protegeu seu computador"* na primeira execução, verifique o hash SHA-256 conforme descrito em [Download e Instalação](download.md) e clique em **Mais informações → Executar assim mesmo**.

=== "Linux"

    **Locais dos arquivos de configuração**

    - **Claude Desktop**: `~/.config/Claude/claude_desktop_config.json`
    - **Cursor**: `~/.cursor/mcp.json`
    - **Antigravity**: `~/.gemini/antigravity/mcp_config.json`

    **Caminho do executável conforme o método de instalação**

    - Gerenciador de pacotes (`apt` / `dnf` / `zypper` / AUR — `.deb`, `.rpm`, `atboffice-bin`): `/usr/bin/atboffice`
    - **AppImage** portátil: `/path/to/ATBOffice-<version>-linux-x86_64.AppImage` (o console registra o próprio arquivo `.AppImage`, não o diretório temporário de montagem)
    - **`.tar.gz`** portátil: `/path/to/ATBOffice-<version>-linux-x86_64/bin/atboffice`

    **Exemplo de configuração JSON** (exemplo de gerenciador de pacotes; substitua pelo caminho acima para AppImage ou `.tar.gz`)

    ```json
    {
      "mcpServers": {
        "atboffice": {
          "command": "/usr/bin/atboffice",
          "args": [
            "--mcp"
          ]
        }
      }
    }
    ```

    **Comando de uma linha para Claude Code** (substitua pelo caminho absoluto para AppImage ou `.tar.gz`)

    ```bash
    claude mcp add --scope user atboffice -- /usr/bin/atboffice --mcp
    ```

    !!! note "Observações para Linux"

        Ao usar um **AppImage**, verifique se ele é executável (`chmod +x`). Se você atualizar para uma nova versão com nome de arquivo diferente ou mover o arquivo, reabra o Console MCP e clique em **Copiar** novamente. Se o seu sistema não tiver FUSE 2 (`libfuse2` / `libfuse2t64`), prefira o repositório oficial de pacotes (`.deb` / `.rpm`) ou o pacote portátil `.tar.gz`.

> [!TIP]
> **Já existe conteúdo no seu arquivo de configuração?** Não apague suas outras ferramentas — apenas cole o bloco `"atboffice": { ... }` dentro da seção `"mcpServers": { ... }` existente (lembre-se da vírgula `,` entre as entradas).

---

#### Método 2: Configuração por URL local (`Streamable HTTP`)

Use esta opção **apenas** se o seu aplicativo de IA pedir uma URL HTTP e um token em vez de um comando de aplicativo desktop.

1. Mantenha o servidor MCP em execução (do Passo 1).
2. Na aba **Configuração do Cliente**, mude o menu **Cliente** para **Streamable HTTP**.
3. Clique em **Copiar** e cole as configurações na configuração HTTP MCP do seu aplicativo de IA.
4. Clique em **Testar Conexão** para confirmar que aparece **`Connected. Tools available: 15`**.

![Console do Assistente de IA (MCP) do ATBOffice exibindo a configuração de cliente Streamable HTTP](/guide/assets/images/mcp-console-client-http.png)
*Escolher **Streamable HTTP** gera um endereço local (`http://127.0.0.1:7345/mcp`) e um token de segurança de uso único. Note o lembrete logo acima da caixa: **copie estas configurações novamente sempre que reiniciar o servidor MCP**.*

Para referência, a configuração gerada se parece com esta:

```json
{
  "mcpServers": {
    "atboffice": {
      "type": "http",
      "url": "http://127.0.0.1:7345/mcp",
      "headers": {
        "Authorization": "Bearer <paste-token-from-ATBOffice>"
      }
    }
  }
}
```

Como o ATBOffice cria um **token de segurança totalmente novo toda vez que o servidor MCP é iniciado** para sua proteção, o **Método 1** é muito mais prático no dia a dia (você nunca precisa colar de novo após reiniciar).

---

### Passo 3: Reinicie seu aplicativo de IA e faça seu primeiro pedido

1. **Feche completamente e abra novamente** seu aplicativo de IA (para que ele leia o novo arquivo de configuração).
2. Abra qualquer arquivo `.docx`, `.xlsx` ou `.pptx` no ATBOffice.
3. Envie uma mensagem simples no seu aplicativo de IA para testar — experimente uma destas:

- **Testar a conexão:** *"Quais documentos estão abertos no ATBOffice neste momento?"*
- **Editar um relatório ao vivo (Quire):** *"No meu relatório aberto, pinte o 3º parágrafo de vermelho e adicione uma tabela de resumo no final."*
- **Converter arquivos em segundo plano:** *"Converta todos os arquivos `.docx` em `/Users/me/Desktop/reports` para PDF."*

> [!TIP]
> Sempre que pedir para a IA abrir, converter ou salvar um arquivo que ainda não está aberto, informe o **caminho completo da pasta** (por exemplo, `/Users/me/Desktop/reports` no macOS, `C:\Users\me\Desktop\reports` no Windows ou `/home/me/Desktop/reports` no Linux), pois seu aplicativo de IA pode usar uma pasta padrão diferente da do ATBOffice.

---

## Exemplo real: transformando uma apresentação festiva de 20 slides em um tema totalmente novo

Para ver como isso funciona na prática, aqui está um exemplo real: você já tem uma apresentação caprichada de 20 slides do **Festival do Meio Outono** (`传统节日中秋节民俗介绍PPT模板.pptx`) com ótimos layouts e animações, e quer reaproveitar o design para uma nova apresentação do **Dia Nacional** (`欢度国庆节主题介绍.pptx`) — **sem alterar o arquivo original**.

Fazer isso manualmente (reescrever 20 slides, buscar ilustrações compatíveis, remover fundos brancos e ajustar alinhamentos) costuma levar horas. Com o ATBOffice MCP, bastam poucas mensagens em linguagem natural:

1. **Abra seu modelo e confirme que a IA consegue vê-lo**

   Abra o PPT original do Meio Outono no ATBOffice com o servidor MCP ativado e envie uma verificação simples:

   > *"Conecte-se ao ATBOffice MCP e diga quais documentos tenho abertos neste momento."*

   A IA informa imediatamente o nome exato do arquivo e a localização, confirmando que a conexão está ativa.

2. **Diga à IA o que mudar e faça algumas escolhas rápidas**

   Explique seu objetivo em linguagem natural:

   > *"Use este arquivo como modelo para criar um novo PPTX mudando o tema de Festival do Meio Outono para Dia Nacional."*

   Em vez de sair adivinhando, a IA lê primeiro todos os 20 slides, identifica as artes de caligrafia e ilustrações de coelho/bolo lunar e faz 3 perguntas rápidas de múltipla escolha: **quanto das ilustrações deve ser substituído**, **qual estilo de texto você prefere** (como uma introdução cultural geral) e **onde salvar a nova cópia**. Basta escolher suas respostas.

3. **Acompanhe a criação, revisão automática de cada página e salvamento**

   A IA faz uma cópia e abre uma **nova janela do Lectern** para `欢度国庆节主题介绍.pptx`, deixando o modelo original intacto. Bem diante dos seus olhos, todos os 20 slides se transformam:

   - A caligrafia da capa troca o título do Meio Outono por **「欢度国庆」**, sobre nuvens dourado-avermelhadas e uma sutil silhueta de Tiananmen;
   - Cada ilustração de coelho e bolo lunar é substituída por uma arte equivalente do Dia Nacional com fundo transparente (Tiananmen e coluna Huabiao, lanternas e pomba da paz, grande cesta de flores, famílias comemorando e fogos de artifício, Grande Muralha e trem-bala);
   - O texto de todos os 20 slides é reescrito em três capítulos coesos (**Origem e História**, **Marcos e Conquistas** e **Comemorações pela China**).

   Melhor ainda: a IA exporta automaticamente uma prévia para inspecionar cada slide por conta própria — detectando e corrigindo linhas divisórias sobre texto, ilustrações cobrindo rótulos e quebras de linha estranhas antes de salvar o arquivo final.

![Captura de tela lado a lado do ATBOffice Lectern: nova apresentação do Dia Nacional à esquerda e modelo original do Meio Outono intacto à direita](/guide/assets/images/mcp-case-ppt-theme-swap.jpg)
*Resultado lado a lado: a nova apresentação do Dia Nacional (`欢度国庆节主题介绍.pptx`) fica à esquerda, enquanto o modelo original do Meio Outono permanece completamente intacto à direita. Você pode pressionar `Ctrl+Z` / `Cmd+Z` a qualquer momento ou pedir para a IA ajustar qualquer slide específico.*

> [!TIP]
> **3 dicas rápidas para iniciantes**
>
> - **Peça para a IA olhar primeiro:** Comece com *"Quais documentos tenho abertos?"* para ter certeza de que ela está conectada ao arquivo certo antes de editar.
> - **Proteja seu arquivo original:** Diga *"use este como modelo e crie um novo arquivo"* para que a IA trabalhe em uma cópia em uma nova janela e deixe o original intocado.
> - **Peça ajustes pelo número do slide:** Diga *"quebre a linha do título no slide 6"* ou *"diminua as duas imagens no slide 18 para não cobrir os rótulos"* — sem precisar ajustar pixels manualmente.

---

## Como acompanhar e desfazer o que a IA faz

Você está sempre no controle do que acontece com seus documentos:

- **Barra de status inferior direita** — dê uma olhada no canto de qualquer janela do ATBOffice a qualquer momento:
  - `MCP está desligado` — desativado (clique para abrir o console).
  - Em execução com porta (ex.: `7345`) — ligado e aguardando seu aplicativo de IA.
  - `Assistente de IA conectado` — seu aplicativo de IA está conectado.
  - `O assistente de IA está editando` / `O assistente de IA está executando: <comando>` — mostra a ação exata em execução agora.
- **Desfaça normalmente** — não gostou do que a IA mudou? Basta pressionar **`Ctrl+Z`** (ou **`Cmd+Z`** no macOS) direto no documento.
- **Dentro do Console MCP (3 abas)**:
  - **Registro de Comunicação** — uma lista clara de cada ação executada pela IA, com horário e resultado. Clique em **Carregar Histórico** para ver sessões anteriores (inclusive em segundo plano) ou clique em **Desfazer Esta Etapa** para reverter a última edição da IA em um clique.
  - **Configuração do Cliente** — volte aqui quando quiser para copiar trechos de configuração ou clicar em **Testar Conexão**.
  - **Documentos Abertos** — veja todos os documentos que a IA pode acessar e vá direto para a janela correspondente (ou abra na tela um arquivo em segundo plano).

---

## Sua segurança e privacidade

- **Desativado por padrão:** Nada escuta conexões até você clicar em **Iniciar Servidor MCP**.
- **Apenas neste computador:** O servidor aceita conexões somente da sua própria máquina (`127.0.0.1`), com um novo token aleatório gerado toda vez que inicia — outros computadores na sua rede Wi-Fi não conseguem se conectar.
- **Trava opcional "somente documentos abertos":** Marque **Restringir apenas aos documentos abertos no momento** se não quiser que a IA abra, crie ou grave outros arquivos no disco.
- **Sem sobrescritas acidentais ou rascunhos perdidos:** A IA não pode fechar um documento com edições não salvas nem substituir um arquivo existente sem instrução explícita, e arquivos protegidos por senha continuam protegidos ao salvar.
- **Registro local privado:** Os logs de ações ficam em `~/.atboffice/logs/mcp-history.jsonl` (`%USERPROFILE%\.atboffice\logs\mcp-history.jsonl` no Windows; legível apenas pela sua conta, limitado a ~15 MB). Senhas e tokens são mascarados automaticamente como `"***"`.
- **Sem nuvem do ATBOffice:** O próprio ATBOffice não envia nenhum dado pela internet. Lembre-se de que o texto lido pelo seu assistente de IA é enviado ao provedor dessa IA conforme a política de privacidade dele.

---

## Perguntas frequentes e soluções rápidas

| Problema / Mensagem | Solução simples |
| :--- | :--- |
| `PermissionError: [Errno 13] Permission denied` no macOS | Sua configuração aponta para `.../Contents/MacOS/ATBOffice` em vez do executável real. Altere `command` para `/Applications/ATBOffice.app/Contents/MacOS/atboffice_launcher` (ou clique em **Copiar** em **Configuração do Cliente**). |
| Windows: erro de análise JSON ou `atboffice.exe` não encontrado | Confira se as barras invertidas no JSON estão duplicadas (`\\`) e se você não moveu a pasta portátil — clicar em **Copiar** no Console MCP novamente é o jeito mais fácil de corrigir. |
| Linux: AppImage parou de conectar após atualizar, ou erro de permissão / FUSE | Clique em **Copiar** novamente no Console MCP se o nome do arquivo versionado mudou; verifique se `chmod +x` está ativo; se faltar FUSE 2, prefira `.deb` / `.rpm` ou `.tar.gz`. |
| A IA diz que não enxerga minha janela aberta | Certifique-se de ter clicado em **Iniciar Servidor MCP** no ATBOffice *antes* de conectar e depois reinicie ou reconecte totalmente seu aplicativo de IA. |
| Streamable HTTP parou de funcionar após reiniciar o ATBOffice | O token de segurança muda a cada inicialização. Clique em **Copiar** novamente na aba **Configuração do Cliente** e atualize seu aplicativo de IA — ou mude para o **Método 1** para não precisar copiar de novo. |
| `The ATBOffice desktop MCP server is no longer reachable` | O ATBOffice foi fechado (ou o MCP foi parado) no meio da conversa. Por segurança, a IA para em vez de editar sem você ver. Inicie o MCP novamente e reconecte seu aplicativo de IA. |
| `MCP did not start` / Porta `7345` já em uso | Outro aplicativo está usando a porta `7345`. Escolha outro número no campo **Porta** (por exemplo, `7346`) e clique em **Iniciar Servidor MCP** novamente. |
| `permission_denied` | A opção **Restringir apenas aos documentos abertos no momento** está marcada. Abra o arquivo no ATBOffice primeiro ou desmarque essa opção. |
| `file_exists` | A IA tentou sobrescrever um arquivo existente. Peça para usar um novo nome de arquivo ou confirme explicitamente a sobrescrita. |
| `password_required` | O arquivo está protegido por senha. Abra e desbloqueie no ATBOffice primeiro (ou informe a senha para a IA passar a `open_document`). |
| `stale_revision` | Você digitou no documento ao mesmo tempo que a IA. Basta pedir para a IA reler o documento e tentar novamente. |
| `no_gui` em `show_document` | A IA está rodando em modo apenas em segundo plano, sem janela. Abra o aplicativo desktop do ATBOffice e ative o MCP primeiro. |
| `The MCP component is not installed` / `McpUnavailableError` | Acontece apenas ao rodar pelo código-fonte Python sem o extra instalado. Execute `python -m pip install -e ".[mcp]"`. |
| Ainda travado? | Execute com `--mcp --log-level DEBUG` em um terminal para ver erros detalhados: `/Applications/ATBOffice.app/Contents/MacOS/atboffice_launcher --mcp --log-level DEBUG` no macOS, `atboffice.exe --mcp --log-level DEBUG` no Windows ou `atboffice --mcp --log-level DEBUG` no Linux / código-fonte. |

---

## Referência avançada *(para usuários avançados e desenvolvedores)*

Tudo acima já é suficiente para o uso diário. Esta seção reúne detalhes técnicos para quem cria scripts, pipelines de automação ou clientes MCP personalizados.

### Modo headless puro e alias de linha de comando

Para garantir que um cliente de IA nunca se conecte a uma janela aberta do desktop (ideal para scripts em lote automatizados), passe `--headless`:

=== "macOS"

    ```json
    {
      "mcpServers": {
        "atboffice-headless": {
          "command": "/Applications/ATBOffice.app/Contents/MacOS/atboffice_launcher",
          "args": [
            "--mcp",
            "--headless"
          ]
        }
      }
    }
    ```

=== "Windows"

    ```json
    {
      "mcpServers": {
        "atboffice-headless": {
          "command": "C:\\Users\\<YourName>\\AppData\\Local\\ATBOffice\\atboffice.exe",
          "args": [
            "--mcp",
            "--headless"
          ]
        }
      }
    }
    ```

=== "Linux"

    ```json
    {
      "mcpServers": {
        "atboffice-headless": {
          "command": "/usr/bin/atboffice",
          "args": [
            "--mcp",
            "--headless"
          ]
        }
      }
    }
    ```

Em instalações via gerenciador de pacotes no Linux ou a partir do código-fonte Python (onde os comandos estão no `PATH`), você também pode executar diretamente o alias `atboffice-mcp` e já abrir arquivos na inicialização:

```bash
atboffice-mcp report.docx financials.xlsx
```

### Ferramentas, recursos e descoberta de comandos

Em vez de carregar 271 esquemas de ferramentas separados no contexto do modelo de IA, o ATBOffice expõe **15 ferramentas genéricas** e **2 recursos somente leitura**. O assistente descobre os comandos do editor sob demanda:

```text
open_document / list_sessions  →  list_commands  →  describe_command  →  execute_command
```

Atualmente existem **271 comandos da camada de controle** registrados nos três editores (**Quire:** 94 · **Ledger:** 93 · **Lectern:** 84).

| Ferramenta | Finalidade |
| :--- | :--- |
| `list_sessions` | Lista todos os documentos abertos (headless ou em janela) com `session_id`, `kind`, `path`, `revision`, `dirty`, `has_window` e estado de desfazer/refazer. |
| `open_document` | Abre um documento do disco (com `password` e `read_only` opcionais). Retorna a sessão ao vivo se já estiver aberto em uma janela. |
| `create_document` | Cria um documento em branco `writer`, `spreadsheet` ou `presentation` (opcionalmente vinculando um caminho de salvamento ou abrindo janela com `show=true`). |
| `show_document` | Anexa uma janela gráfica a uma sessão headless aberta para visualização e edição ao vivo. |
| `read_document_overview` | Obtém um resumo estrutural (títulos/tabelas, planilhas/intervalos usados ou títulos/formas de slides) mais a seleção atual no editor. |
| `save_document` | Salva um documento no caminho atual ou em um novo caminho (preservando criptografia e partes OOXML não modeladas). |
| `export_document` | Converte ou exporta uma sessão aberta para PDF, páginas/slides PNG ou qualquer formato suportado (`.docx`, `.rtf`, `.html`, `.md`, `.txt`, `.xlsx`, `.csv`, `.tsv`, `.xml`, `.pptx`) sem modificar o documento aberto. |
| `close_document` | Fecha uma sessão headless (exige `discard=true` se não estiver salva; recusa fechar documentos com janela aberta). |
| `list_commands` | Lista os nomes de comandos disponíveis, opcionalmente filtrados por `session_id` ou `kind` (`writer`, `spreadsheet`, `presentation`). |
| `describe_command` | Retorna a descrição de um comando e o JSON Schema dos parâmetros. |
| `execute_command` | Executa qualquer comando registrado do editor (`origin="agent"`), com verificação opcional de concorrência otimista `expected_revision`. |
| `undo` | Desfaz `steps` ações no histórico compartilhado do documento. |
| `redo` | Refaz `steps` ações no histórico compartilhado do documento. |
| `history` | Inspeciona as pilhas de desfazer/refazer com a origem (`origin`) de cada etapa (`"ui"`, `"agent"` ou `"script"`). |
| `get_runtime_status` | Informa o modo de execução (`live_gui` ou `headless`), versão, estado mascarado do listener e políticas ativas. |

| URI de recurso somente leitura | Finalidade |
| :--- | :--- |
| `atboffice://sessions` | Lista JSON somente leitura das sessões abertas. |
| `atboffice://session/{session_id}/overview` | Visão estrutural JSON somente leitura de uma sessão. |

### Detalhes de segurança internos

- **Arquivo de descoberta em execução:** `~/.atboffice/mcp-runtime.json` (`%USERPROFILE%\.atboffice\mcp-runtime.json` no Windows; permissões `0600` somente para o proprietário, apagado automaticamente quando o servidor MCP do desktop para).
- **Verificação de token:** Token bearer criptograficamente aleatório de 32 bytes comparado em tempo constante com `secrets.compare_digest`; requisições sem autenticação recebem `401 Unauthorized`.
- **Mascaramento de logs:** Chaves que correspondem a `password`, `passcode`, `token`, `secret` ou `authorization` são substituídas por `"***"`, e grandes cargas base64 são resumidas pelo tamanho em bytes.
