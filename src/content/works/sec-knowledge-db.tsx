import { Callout, Figure, Lead, Section, Stats, Sub, Table } from "../../components/works/kit";
import { Flow, Layers } from "../../components/works/motion";

export default function Article() {
  return (
    <>
      <Lead>
        手元に貯めてきたセキュリティのノートを、言葉の一致と意味の近さの両方で探せるようにした検索アプリ「Owlery」（リポジトリ名は sec-knowledge-db）の話です。検索も埋め込みもすべて手元の Mac の中で動き、Claude からは読み取り専用の MCP サーバーとして使えます。
      </Lead>

      <Callout title="この記事の画面について">
        画面はすべて、記事のために作った架空のノート 44 本で撮ったものです。実際に使っているノートは載せていません。
      </Callout>

      <Section id="overview" no="1">
        システム概要
      </Section>

      <p>
        Owlery は、Markdown のノートを見出しごとに分けて SQLite に取り込み、<strong>全文検索と意味検索を合わせたハイブリッド検索</strong> で引けるようにしたアプリです。画面は Search（検索して読む）・Overview（俯瞰）・Atlas（ノートの地図）の 3 つです。
      </p>

      <Figure
        src="/projects/images/sec-knowledge-db-search.webp"
        alt="Owlery の検索画面。上に検索欄と Hybrid / Vector / Keyword の切り替え、絞り込み。下の左に検索結果のカード、右に選んだノートの本文"
        caption="Search。左に結果のカード、右に選んだノートの本文が出る"
      />

      <ul>
        <li>
          <strong>ハイブリッド検索</strong>: SQLite の FTS5（trigram）による全文検索と、sqlite-vec による意味検索を RRF でまとめる
        </li>
        <li>
          <strong>差分の取り込み</strong>: ノートを見出し単位・約 800 字に分け、本文のハッシュで変わったところだけ取り込み直す
        </li>
        <li>
          <strong>ほかの資料も取り込む</strong>: pptx・pdf・docx・html・xlsx なども Markdown に変換して入れられる
        </li>
        <li>
          <strong>MCP サーバー</strong>: 検索・ノートの取得・統計・近いノートの 4 つを、読み取り専用で Claude に公開する
        </li>
        <li>
          <strong>デスクトップアプリ</strong>: 同じ画面を Mac の専用ウィンドウで開く Owlery.app
        </li>
      </ul>

      <Section id="background" no="2">
        開発に至った背景
      </Section>

      <Callout title="下書き">
        ここは Nico さんに背景（ノートをどう貯めてきて、探すときに何に困っていたか）を聞いてから書きます。
      </Callout>

      <Section id="features" no="3" toc="機能">
        機能
      </Section>

      <Sub no="3-1">言葉でも、意味でも探す</Sub>

      <p>
        CVE 番号やツール名のような固有名詞は全文検索が強く、「セッションを乗っ取る方法」のように言い換えた質問は意味検索が強い、という違いがあります。Owlery は両方の順位を RRF でまとめ、どちらの聞き方でも上の方に出るようにしています。画面の切り替えで、どちらか片方だけで探すこともできます。
      </p>

      <Sub no="3-2">俯瞰する</Sub>

      <p>
        Overview では、ノートの量、分野ごとの件数と文字数、増え方などをまとめて見られます。どの分野が手薄かを確かめるのに使います。
      </p>

      <Figure
        src="/projects/images/sec-knowledge-db-overview.webp"
        alt="Overview の画面。ノート数・文字数・チャンク数などの数字と、フォルダごとのノート数と文字数の棒グラフ"
        caption="Overview。分野ごとの量を棒で見せる"
      />

      <Section id="architecture" no="4">
        技術構成
      </Section>

      <Layers
        label="Owlery の構成。Markdown のノートを分割して SQLite に取り込み、埋め込みは手元の Ollama で作る。画面と MCP サーバーが同じ DB を読み取り専用で開く。すべて 127.0.0.1 の中で動く"
        boundary="手元の Mac の中（127.0.0.1 だけで待ち受け）"
        layers={[
          { title: "Claude Code / Claude Desktop", detail: "ノートを探して読む", link: "MCP（読み取り専用）", outside: true },
          { title: "画面 ・ MCP サーバー", items: ["Python", "uvicorn", "Jinja2", "Owlery.app（Swift / WKWebView）"], link: "読み取り専用" },
          { title: "DB", items: ["SQLite", "sqlite-vec", "FTS5 trigram"], aside: { title: "Ollama", detail: "埋め込みモデル bge-m3" } },
          { title: "ノート", detail: "Markdown の保管庫と、変換したほかの資料" },
        ]}
        caption="画面は 127.0.0.1 でだけ待ち受け、DB は読み取り専用で開く"
      />

      <Flow
        label="取り込みの流れ。ノートを見出し単位に分け、変わったものだけ埋め込みを作って SQLite に入れる"
        steps={[
          { title: "ノート", detail: "Markdown・変換した資料" },
          { title: "分割", value: "約 800 字", detail: "見出し単位" },
          { title: "埋め込み", value: "bge-m3", detail: "変わったものだけ" },
          { title: "SQLite", detail: "ベクトルと全文の索引" },
        ]}
      />

      <Sub no="4-1">検索の質を数字で確かめる</Sub>

      <p>
        検索のやり方を変えるときは、29 問の質問（言い換え 24 問・固有名詞 5 問）で正解のノートが何位に出るかを測り、前より良くなったときだけ採用しています。
      </p>

      <Table
        head={["方式", "Hit@1", "Hit@5", "Hit@10", "MRR"]}
        rows={[
          ["ハイブリッド", "0.55", "0.79", "0.86", "0.663"],
          ["意味検索だけ", "0.38", "0.66", "0.72", "0.507"],
          ["全文検索だけ", "0.41", "0.72", "0.79", "0.567"],
        ]}
        caption="29 問での比較（2026-11-14 時点）。ハイブリッドがどの指標でも上回った"
      />

      <Section id="design" no="5">
        設計思想
      </Section>

      <Callout title="下書き">ここは Nico さんの考え（何を大事にして作ったか）を聞いてから書きます。</Callout>

      <Section id="others" no="6">
        その他
      </Section>

      <Stats
        items={[
          { label: "開発期間", value: "2026.11 -", note: "2026-11-07 から" },
          { label: "コミット", value: "63", note: "2026-12-09 時点" },
        ]}
      />

      <Section id="closing" no="7">
        さいごに
      </Section>

      <Callout title="下書き">背景と設計思想が固まってから書きます。</Callout>
    </>
  );
}
