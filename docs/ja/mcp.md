# AI アシスタント（MCP）と ATBOffice を連携する

ATBOffice には **MCP**（*Model Context Protocol*）と呼ばれるローカル連携機能が内蔵されています。有効にすると、普段お使いの AI アプリ（**Claude Desktop**、**Cursor**、**Antigravity**、**Claude Code** など）が、隣に座った同僚のようにパソコン上の Word（`.docx`）、Excel（`.xlsx`）、PowerPoint（`.pptx`）ファイルを読み取り・編集・書式設定・書き出しできるようになります。

- **オンにするまでオフ** — **開始** をクリックしない限り、バックグラウンドで勝手に動くことはありません。
- **変更をリアルタイムに確認でき、いつでも取り消し可能** — 編集内容は **Quire**・**Ledger**・**Lectern** の画面上にそのまま反映され、`Ctrl+Z`（macOS は `Cmd+Z`）で自分の入力と同じように取り消せます。
- **追加インストール不要** — 標準の **macOS（DMG）**・**Windows**・**Linux** 版のダウンロードに最初から含まれています。

> [!NOTE]
> **Mac App Store** 版は Apple の App Sandbox 内で動作するため、ローカル MCP を含めません。macOS でこの機能を使うには、[ダウンロードとインストール](download.md) から公証済みの直接配布 DMG を入手してください。*（Python ソースから実行する場合は、一度だけ `python -m pip install -e ".[mcp]"` でオプション機能を追加してください。）*

---

## 日常で便利な 2 つの使い方

| 使い方 | 向いている作業 | 画面の見え方 |
| :--- | :--- | :--- |
| **1. リアルタイム共同編集** *（初心者におすすめ）* | 画面を見ながら文書の推敲、表の追加、スライドの装飾をする | すべての変更が開いている ATBOffice ウィンドウに即座に表示されます。気に入らなければ `Ctrl+Z` / `Cmd+Z` で戻せます。 |
| **2. バックグラウンド一括処理** | フォルダ内のファイルをまとめて PDF 変換したり、複数の表計算を一度に集計したりする | ウィンドウを出さずに裏側で静かに処理を進め、完成したファイルを保存します。 |

**スマートモード** を使って一度設定するだけで構いません。ATBOffice が自動で適切な方法を選択します（MCP 有効で起動中なら開いているウィンドウを編集し、起動していなければファイルを直接処理します）。

---

## ステップバイステップ設定（3 ステップ）

コマンドを暗記したり、複雑な設定を一から書いたりする必要はありません。内蔵の **MCP コンソール** がコピー＆ペースト用の設定を自動生成します。

### ステップ 1：ATBOffice で MCP サーバーを起動する

1. ATBOffice を開き、**ツール → AI アシスタント（MCP）コンソール…**（またはウィンドウ右下の小さな **MCP** インジケーター）をクリックします。
2. 右上の **MCP サーバーを開始** をクリックします。
3. 左上のステータス行を確認します。青いドットと `Listening on http://127.0.0.1:7345/mcp` が表示されれば準備完了です。

*（ヒント：ステータス行のすぐ下に、任意のチェックボックスが 2 つあります。）*

- **ATBOffice と同時に自動起動する** — AI アシスタントを頻繁に使う場合、毎回 **開始** をクリックせずに済むようチェックを入れておけます。
- **現在開いているドキュメントのみに制限する** — より安心して使いたい場合にチェックを入れてください。AI アプリは画面にすでに開いている文書しか操作できず、パソコン内の他のファイルを開いたり作成・上書きしたりできなくなります。

---

### ステップ 2：AI アプリを接続する（方法 1 または方法 2）

ほとんどの方は **方法 1** を使ってください。AI アプリからローカル Web URL の入力を求められる場合のみ **方法 2** を使用します。

#### 方法 1：標準アプリ設定 *（推奨 — Claude Desktop・Cursor・Antigravity・Claude Code 対応）*

1. **AI アシスタント（MCP）コンソール** で **クライアント設定** タブをクリックします。
2. **クライアント** ドロップダウンから、お使いの AI アプリ（例：**Claude Desktop**）を選びます。
3. 先頭のオプション：**スマートモード：画面に開いている文書を編集し、ATBOffice が起動していないときはファイルを直接操作する** を選択したままにします。
4. 下部の **接続テスト** をクリックし、**`Connected. Tools available: 15`** と表示されることを確認します。
5. 左下の **コピー** をクリックします。
6. テキストボックスのすぐ上の行に、開くべき設定ファイルの場所が表示されます（下の OS 別タブもご覧ください）。任意のテキストエディタでそのファイルを開き、コピーした内容を貼り付けて保存します。

![Claude Desktop の stdio クライアント設定を表示している ATBOffice AI アシスタント（MCP）コンソール](/guide/assets/images/mcp-console-client-claude.png)
*上から順番に進めます：青い `Listening on...` ドットを確認（1）、**Claude Desktop** と **スマートモード** を選択（2）、**接続テスト** で **`Connected. Tools available: 15`** を確認（3）、最後に **コピー** をクリック（4）。（コンソールの配置とボタンは Windows と Linux でも同じです。**コピー** をクリックするとお使いの環境に合ったパスが自動で入ります。）*

お使いの OS のタブを選ぶと、設定ファイルの場所・JSON サンプル・ヒントを確認できます（一度切り替えるとページ内の全プラットフォームタブが同期して切り替わります）。

=== "macOS"

    **設定ファイルの場所**

    - **Claude Desktop**：`~/Library/Application Support/Claude/claude_desktop_config.json`
    - **Cursor**：`~/.cursor/mcp.json`
    - **Antigravity**：`~/.gemini/antigravity/mcp_config.json`

    **JSON 設定サンプル**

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

    **Claude Code ワンライナーコマンド**

    ```bash
    claude mcp add --scope user atboffice -- /Applications/ATBOffice.app/Contents/MacOS/atboffice_launcher --mcp
    ```

    !!! important "macOS の注意点"

        コンソールで **コピー** をクリックすれば、常に正しいパスが自動入力されます。手動で入力する場合は、必ず `/Applications/ATBOffice.app/Contents/MacOS/atboffice_launcher`（アプリの実際の `CFBundleExecutable`）を指定してください。`.../Contents/MacOS/ATBOffice` は**使用しないでください**。大文字・小文字を区別しない APFS では `../Resources/atboffice` データディレクトリへのシンボリックリンクとして解決され、`PermissionError: [Errno 13] Permission denied` が発生します。なお **Mac App Store** 版は Apple の App Sandbox 内で動作するためローカル MCP を含みません。代わりに [ダウンロードとインストール](download.md) から公証済み DMG を使用してください。

=== "Windows"

    **設定ファイルの場所**

    - **Claude Desktop**：`%APPDATA%\Claude\claude_desktop_config.json`（通常は `C:\Users\<YourName>\AppData\Roaming\Claude\claude_desktop_config.json`。エクスプローラーのアドレスバーに `%APPDATA%\Claude` と入力すると開けます）
    - **Cursor**：`%USERPROFILE%\.cursor\mcp.json`
    - **Antigravity**：`%USERPROFILE%\.gemini\antigravity\mcp_config.json`

    **JSON 設定サンプル**（ポータブル ZIP を展開したフォルダ、例：`%LOCALAPPDATA%\ATBOffice` や `D:\Apps\ATBOffice` に置き換えてください）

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

    **Claude Code ワンライナーコマンド**（PowerShell / コマンドプロンプト）

    ```powershell
    claude mcp add --scope user atboffice -- "C:\Users\<YourName>\AppData\Local\ATBOffice\atboffice.exe" --mcp
    ```

    !!! note "Windows の注意点"

        - JSON 内のバックスラッシュは二重（`\\`）にする必要があります。MCP コンソールで **コピー** をクリックすれば自動でエスケープされます。
        - ポータブル `.zip` 版を使用していて展開先フォルダを移動した場合は、MCP コンソールを開き直してもう一度 **コピー** をクリックしてパスを更新してください。`.exe` インストーラー版は固定のインストールディレクトリを使います。
        - 初回起動時に Windows SmartScreen で *「Windows によって PC が保護されました」* と表示された場合は、[ダウンロードとインストール](download.md) の手順で SHA-256 ハッシュを確認し、**詳細情報 → 実行** をクリックしてください。

=== "Linux"

    **設定ファイルの場所**

    - **Claude Desktop**：`~/.config/Claude/claude_desktop_config.json`
    - **Cursor**：`~/.cursor/mcp.json`
    - **Antigravity**：`~/.gemini/antigravity/mcp_config.json`

    **インストール方法別の実行ファイルパス**

    - パッケージマネージャー（`apt` / `dnf` / `zypper` / AUR — `.deb`、`.rpm`、`atboffice-bin`）：`/usr/bin/atboffice`
    - ポータブル **AppImage**：`/path/to/ATBOffice-<version>-linux-x86_64.AppImage`（コンソールは一時マウント先ではなく `.AppImage` ファイル自体のパスを記録します）
    - ポータブル **`.tar.gz`**：`/path/to/ATBOffice-<version>-linux-x86_64/bin/atboffice`

    **JSON 設定サンプル**（パッケージマネージャーの例です。AppImage や `.tar.gz` の場合は上記のパスに置き換えてください）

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

    **Claude Code ワンライナーコマンド**（AppImage や `.tar.gz` の場合は絶対パスに置き換えてください）

    ```bash
    claude mcp add --scope user atboffice -- /usr/bin/atboffice --mcp
    ```

    !!! note "Linux の注意点"

        **AppImage** を使用する場合は、実行権限（`chmod +x`）が付与されていることを確認してください。ファイル名が変わる新しいバージョンへ更新したりファイルを移動したりした場合は、MCP コンソールを開き直してもう一度 **コピー** をクリックしてください。システムに FUSE 2（`libfuse2` / `libfuse2t64`）がない場合は、公式パッケージリポジトリ（`.deb` / `.rpm`）またはポータブル `.tar.gz` アーカイブをおすすめします。

> [!TIP]
> **設定ファイルにすでに別のツールが書かれている場合は？** 既存のツールを削除せず、既存の `"mcpServers": { ... }` セクションの内側に `"atboffice": { ... }` ブロックを貼り付けてください（項目間のカンマ `,` を忘れないようにしてください）。

---

#### 方法 2：ローカル URL 設定（`Streamable HTTP`）

お使いの AI アプリがデスクトップアプリのコマンドではなく HTTP URL とトークンを要求する場合**のみ**、こちらの方法を使用してください。

1. ステップ 1 のとおり MCP サーバーを起動したままにします。
2. **クライアント設定** タブで、**クライアント** ドロップダウンを **Streamable HTTP** に変更します。
3. **コピー** をクリックし、AI アプリの HTTP MCP 設定に貼り付けます。
4. **接続テスト** をクリックし、**`Connected. Tools available: 15`** と表示されることを確認します。

![Streamable HTTP クライアント設定を表示している ATBOffice AI アシスタント（MCP）コンソール](/guide/assets/images/mcp-console-client-http.png)
***Streamable HTTP** を選ぶと、ローカルアドレス（`http://127.0.0.1:7345/mcp`）とワンタイムセキュリティトークンが生成されます。ボックス上部の注意書きにもあるとおり、**MCP サーバーを再起動するたびにこの設定をコピーし直す必要があります**。*

参考として、生成される設定は次の形式になります。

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

安全のため、ATBOffice は **MCP サーバーを起動するたびに新しいセキュリティトークンを生成** します。日常利用では、再起動のたびに貼り直す必要のない **方法 1** のほうがずっと簡単です。

---

### ステップ 3：AI アプリを再起動して最初の依頼を試す

1. 新しい設定ファイルが読み込まれるよう、AI アプリを**完全に終了してから開き直します**。
2. ATBOffice で任意の `.docx`、`.xlsx`、または `.pptx` ファイルを開きます。
3. テストとして、AI アプリに次のようなシンプルなメッセージを送ってみてください。

- **接続確認：** *「今 ATBOffice で開いているドキュメントは何ですか？」*
- **レポートをリアルタイム編集（Quire）：** *「開いているレポートの第 3 段落を赤色にして、末尾にまとめ表を追加してください。」*
- **バックグラウンドで一括変換：** *「`/Users/me/Desktop/reports` にあるすべての `.docx` ファイルを PDF に変換してください。」*

> [!TIP]
> まだ開いていないファイルを開く・変換する・保存するよう AI に依頼するときは、AI アプリの既定フォルダが ATBOffice と異なることがあるため、**フルパス**（例：macOS なら `/Users/me/Desktop/reports`、Windows なら `C:\Users\me\Desktop\reports`、Linux なら `/home/me/Desktop/reports`）を含めてください。

---

## 実例：20 枚の行事スライドをまったく新しいテーマに変換する

日常業務でのイメージをつかむため、実際の例を紹介します。すでにきれいなレイアウトとアニメーションを備えた 20 枚の **中秋節** スライド（`传统节日中秋节民俗介绍PPT模板.pptx`）があり、**元のファイルを一切触らずに** そのデザインを流用して新しい **国慶節** スライド（`欢度国庆节主题介绍.pptx`）を作りたいとします。

これを手作業でやると（20 枚の文章を書き換え、合うイラストを探し、白背景を切り抜き、配置を調整する）、通常は何時間もかかります。ATBOffice MCP なら、自然な日本語（や英語・中国語）のメッセージを数回やり取りするだけで完了します。

1. **テンプレートを開き、AI から見えているか確認する**

   MCP サーバーを起動した状態で元の中秋節 PPT を ATBOffice で開き、シンプルな確認メッセージを送ります。

   > *「ATBOffice MCP に接続して、今開いているドキュメントを教えてください。」*

   AI はすぐに正確なファイル名と場所を返し、接続が生きていることを確認できます。

2. **変えたい内容を伝え、簡単な選択肢を選ぶ**

   目的をそのまま伝えます。

   > *「これをテンプレートにして、テーマを中秋節から国慶節に変えた新しい PPTX を作成してください。」*

   AI はやみくもに推測するのではなく、まず 20 枚すべてを読み取って筆文字タイトルやウサギ・月餅のイラストを把握し、**イラストをどこまで差し替えるか**、**どんな文章トーンにするか**（一般的な文化紹介など）、**新しいコピーの保存先** という 3 つの選択式質問を提示します。答えをクリックして選ぶだけです。

3. **新しい資料の構築、全ページチェック、保存を見守る**

   AI はコピーを作成し、元のテンプレートを残したまま `欢度国庆节主题介绍.pptx` を **新しい Lectern ウィンドウ** で開きます。目の前で 20 枚のスライドが次々と変化していきます。

   - 表紙の筆文字が中秋節タイトルから **「欢度国庆」** に変わり、背景に温かい金紅色の雲と天安門のシルエットが入ります。
   - ウサギや月餅のイラストはすべて、透過背景の国慶節イラスト（天安門と華表、提灯と平和の鳩、大型花かご、歓喜する家族と花火、万里の長城と高速鉄道）に置き換わります。
   - 20 枚すべての本文が 3 つの一貫した章（**由来と歴史**、**主な歩みと成果**、**各地での祝賀**）に書き換えられます。

   さらに素晴らしいことに、AI は自動でプレビューを出力して全スライドを自分で確認し、文字にかかる区切り線やラベルに重なるイラスト、不自然な改行を保存前に見つけて修正してくれます。

![左に新しい国慶節プレゼンテーション、右に未編集の元の中秋節テンプレートを並べた ATBOffice Lectern スクリーンショット](/guide/assets/images/mcp-case-ppt-theme-swap.jpg)
*左右比較の結果：左側に新しい国慶節スライド（`欢度国庆节主题介绍.pptx`）、右側には元のままの中秋節テンプレートが並んでいます。いつでも `Ctrl+Z` / `Cmd+Z` で戻せるほか、特定のスライドだけの微調整も頼めます。*

> [!TIP]
> **そのまま使える 3 つの初心者向けコツ**
>
> - **まずは AI に中身を確認させる：** 編集前に *「今開いているドキュメントは何ですか？」* と尋ねると、正しいファイルに接続できているか確実に分かります。
> - **元のファイルを保護する：** *「これをテンプレートにして新しいファイルを作成してください」* と伝えれば、元ファイルを残したまま新しいウィンドウでコピーを編集してくれます。
> - **スライド番号で修正を頼む：** *「6 枚目のタイトルを折り返して」* *「18 枚目の 2 つの画像を少し小さくしてラベルと重ならないようにして」* のように伝えるだけで、手動でピクセル調整する必要がありません。

---

## AI の操作を確認・取り消す方法

文書に対して何が起きているか、常にあなたがコントロールできます。

- **右下のステータスバー** — いつでも任意の ATBOffice ウィンドウの隅で確認できます。
  - `MCP is off` — オフの状態（クリックするとコンソールを開けます）。
  - ポート付きで稼働中（例：`7345`）— オンで AI アプリからの接続待ち。
  - `AI assistant connected` — AI アプリが接続済み。
  - `AI assistant is editing` / `The AI assistant is running: <command>` — 今まさに実行中の操作を表示します。
- **いつも通り元に戻す** — AI の変更が気に入らなければ、文書内で **`Ctrl+Z`**（macOS は **`Cmd+Z`**）を押すだけです。
- **MCP コンソール内（3 タブ）**：
  - **通信ログ** — AI が行ったすべての操作を時刻と結果付きで分かりやすく表示します。**履歴を読み込む** をクリックすると過去のセッション（バックグラウンド分を含む）も確認でき、**このステップを元に戻す** で直近の AI 編集をワンクリックで巻き戻せます。
  - **クライアント設定** — 設定スニペットの再コピーや **接続テスト** にいつでも戻ってこられます。
  - **開いているドキュメント** — AI がアクセスできる文書の一覧を確認し、そのウィンドウへジャンプ（またはバックグラウンドのファイルを画面表示）できます。

---

## 安全性とプライバシー

- **デフォルトでオフ：** **MCP サーバーを開始** をクリックするまで、外部からの待ち受けは行いません。
- **このパソコン内のみ：** サーバーはご自身の端末（`127.0.0.1`）からの接続のみを受け付け、起動のたびに新しいランダムなセキュリティトークンを生成します。同じ Wi-Fi 上の他のパソコンからは接続できません。
- **任意の「開いている文書のみ」ロック：** AI にディスク上の別ファイルを開かせたり作成・書き込みさせたくない場合は、**現在開いているドキュメントのみに制限する** にチェックを入れてください。
- **誤った上書きや下書き消失を防止：** 明示的に指示されない限り、未保存の変更がある文書を閉じたり既存ファイルを置き換えたりすることはなく、パスワード保護ファイルは保存後も保護が維持されます。
- **非公開のローカルログ：** 操作ログは `~/.atboffice/logs/mcp-history.jsonl`（Windows は `%USERPROFILE%\.atboffice\logs\mcp-history.jsonl`、本人のアカウントからのみ読み取り可能、上限約 15 MB）に保存されます。パスワードやトークンは自動的に `"***"` へマスクされます。
- **ATBOffice クラウドなし：** ATBOffice 自体はインターネットへ一切データを送信しません。ただし AI アシスタントが読み取ったテキストは、各 AI プロバイダーのプライバシーポリシーに従って送信される点にご注意ください。

---

## よくある質問と簡単な解決策

| 問題 / メッセージ | 簡単な解決策 |
| :--- | :--- |
| macOS で `PermissionError: [Errno 13] Permission denied` | 設定が実際のランチャーではなく `.../Contents/MacOS/ATBOffice` を指しています。`command` を `/Applications/ATBOffice.app/Contents/MacOS/atboffice_launcher` に変更してください（または **クライアント設定** で **コピー** をクリック）。 |
| Windows：JSON パースエラーまたは `atboffice.exe` が見つからない | JSON 内のバックスラッシュが二重（`\\`）になっているか、ポータブル版フォルダを移動していないか確認してください。MCP コンソールで再度 **コピー** をクリックするのが一番簡単です。 |
| Linux：更新後に AppImage が接続できない、または権限 / FUSE エラー | バージョン付きファイル名が変わった場合は MCP コンソールで再度 **コピー** をクリックしてください。`chmod +x` を確認し、FUSE 2 がない環境では `.deb` / `.rpm` または `.tar.gz` の利用をおすすめします。 |
| 開いているウィンドウが見えないと AI に言われる | 接続する*前に* ATBOffice で **MCP サーバーを開始** をクリックしたか確認し、その後 AI アプリを完全に再起動または再接続してください。 |
| ATBOffice の再起動後に Streamable HTTP が動かなくなった | 起動のたびにセキュリティトークンが更新されます。**クライアント設定** タブで再度 **コピー** をクリックして AI アプリ側を更新してください。再コピー不要の **方法 1** へ切り替えるのもおすすめです。 |
| `The ATBOffice desktop MCP server is no longer reachable` | 会話の途中で ATBOffice が閉じられた（または MCP が停止された）状態です。安全のため AI は裏側で勝手に編集せず停止します。MCP を再起動してから AI アプリを再接続してください。 |
| `MCP did not start` / ポート `7345` が使用中 | 別のアプリがポート `7345` を使用しています。**ポート** 欄で別の番号（例：`7346`）を選び、もう一度 **MCP サーバーを開始** をクリックしてください。 |
| `permission_denied` | **現在開いているドキュメントのみに制限する** が有効です。先に ATBOffice でファイルを開くか、チェックを外してください。 |
| `file_exists` | AI が既存ファイルを上書きしようとしました。別のファイル名にするよう伝えるか、上書きを明示的に許可してください。 |
| `password_required` | ファイルがパスワードでロックされています。先に ATBOffice で開いてロック解除してください（または `open_document` に渡すパスワードを AI に伝えてください）。 |
| `stale_revision` | AI と同時に文書へ入力が行われました。AI に文書を読み直して再試行するよう伝えてください。 |
| `no_gui`（`show_document` 実行時） | AI がウィンドウなしのバックグラウンド専用モードで動いています。先に ATBOffice デスクトップアプリを起動し、MCP をオンにしてください。 |
| `The MCP component is not installed` / `McpUnavailableError` | Python ソースから追加機能なしで実行している場合にのみ発生します。`python -m pip install -e ".[mcp]"` を実行してください。 |
| それでも解決しない場合 | ターミナルで `--mcp --log-level DEBUG` を付けて実行し、詳細エラーを確認してください。macOS は `/Applications/ATBOffice.app/Contents/MacOS/atboffice_launcher --mcp --log-level DEBUG`、Windows は `atboffice.exe --mcp --log-level DEBUG`、Linux / ソースは `atboffice --mcp --log-level DEBUG` です。 |

---

## 高度なリファレンス *（パワーユーザー・開発者向け）*

日常利用に必要な内容はここまでです。以下は、スクリプト・自動化パイプライン・カスタム MCP クライアントを構築する場合の技術情報です。

### 純粋なヘッドレスモードと CLI エイリアス

AI クライアントが絶対に開いているデスクトップウィンドウへブリッジしないよう保証したい場合（自動バッチスクリプトなど）は、`--headless` を渡してください。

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

Linux パッケージインストールや Python ソース環境（コマンドに `PATH` が通っている環境）では、`atboffice-mcp` CLI エイリアスを直接実行し、起動時にファイルを事前に開くこともできます。

```bash
atboffice-mcp report.docx financials.xlsx
```

### ツール・リソース・コマンド検出

271 個のツールスキーマすべてを AI モデルのコンテキストに読み込む代わりに、ATBOffice は **15 個の汎用ツール** と **2 個の読み取り専用リソース** を公開します。アシスタントはエディタコマンドをオンデマンドで検出します。

```text
open_document / list_sessions  →  list_commands  →  describe_command  →  execute_command
```

現在、3 つのエディタにわたって **271 個のコントロール層コマンド** が登録されています（**Quire：** 94 · **Ledger：** 93 · **Lectern：** 84）。

| ツール | 用途 |
| :--- | :--- |
| `list_sessions` | 開いているすべてのドキュメント（ヘッドレスまたはウィンドウ表示）を `session_id`、`kind`、`path`、`revision`、`dirty`、`has_window`、元に戻す/やり直し状態付きで一覧表示します。 |
| `open_document` | ディスクからドキュメントを開きます（任意の `password` および `read_only` を指定可能）。すでにウィンドウで開いている場合はライブセッションを返します。 |
| `create_document` | 空の `writer`、`spreadsheet`、または `presentation` ドキュメントを作成します（保存パスの紐付けや `show=true` でのウィンドウ表示が可能）。 |
| `show_document` | 開いているヘッドレスセッションに GUI ウィンドウをアタッチし、ライブ閲覧・共同編集を可能にします。 |
| `read_document_overview` | 構造サマリー（見出し/表、シート/使用範囲、スライドタイトル/図形）と現在のエディタ選択範囲を取得します。 |
| `save_document` | ドキュメントを現在のパスまたは新しいパスに保存します（暗号化と未モデル化 OOXML パーツを保持）。 |
| `export_document` | 開いているセッションを変更することなく、PDF、PNG ページ/スライド、または対応形式（`.docx`、`.rtf`、`.html`、`.md`、`.txt`、`.xlsx`、`.csv`、`.tsv`、`.xml`、`.pptx`）へ変換・書き出しします。 |
| `close_document` | ヘッドレスセッションを閉じます（未保存の場合は `discard=true` が必要。ウィンドウ表示中の文書は閉じません）。 |
| `list_commands` | 利用可能なコマンド名を一覧表示します（`session_id` または `kind`（`writer`、`spreadsheet`、`presentation`）で絞り込み可能）。 |
| `describe_command` | コマンドの説明とパラメータの JSON Schema を返します。 |
| `execute_command` | 登録済みの任意のエディタコマンドを実行します（`origin="agent"`。任意の楽観的並行性チェック `expected_revision` を指定可能）。 |
| `undo` | ドキュメントの共有履歴で `steps` 回分元に戻します。 |
| `redo` | ドキュメントの共有履歴で `steps` 回分やり直します。 |
| `history` | 各ステップの `origin`（`"ui"`、`"agent"`、`"script"`）付きで元に戻す/やり直しスタックを確認します。 |
| `get_runtime_status` | ランタイムモード（`live_gui` または `headless`）、バージョン、マスクされたリスナー状態、有効なポリシー設定を報告します。 |

| 読み取り専用リソース URI | 用途 |
| :--- | :--- |
| `atboffice://sessions` | 開いているセッションの読み取り専用 JSON 一覧。 |
| `atboffice://session/{session_id}/overview` | 1 つのセッションの読み取り専用 JSON 構造概要。 |

### 内部セキュリティの詳細

- **ランタイム検出ファイル：** `~/.atboffice/mcp-runtime.json`（Windows は `%USERPROFILE%\.atboffice\mcp-runtime.json`。`0600` 所有者専用パーミッション。デスクトップ MCP サーバー停止時に自動削除されます）。
- **トークン検証：** 起動ごとに生成される 32 バイトの暗号論的ランダムベアラートークンを定数時間の `secrets.compare_digest` で比較します。未認証リクエストには `401 Unauthorized` を返します。
- **ログのマスク処理：** `password`、`passcode`、`token`、`secret`、`authorization` に一致するキーは `"***"` へマスクされ、大きな Base64 ペイロードはバイトサイズで要約されます。
