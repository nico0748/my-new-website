import { Callout, Figure, Lead, Section, Stats, Sub, Table } from "../../components/works/kit";
import { Layers } from "../../components/works/motion";

export default function Article() {
  return (
    <>
      <Lead>
        「この声、あのキャラも？」を、声優・キャラクター・作品のつながりのグラフでたどれるようにした「CVerse（シーバース）」の話です。グラフの計算は Rust で書き、ブラウザでは WebAssembly として動かしているので、サーバーを持たずに数万件のデータを手元で探索できます。
      </Lead>

      <Section id="overview" no="1">
        システム概要
      </Section>

      <p>
        CVerse は、声優・キャラクター・作品をノードにしたグラフを、ブラウザの中で検索・探索する Web アプリです。データは事前に生成して静的に配信し、<strong>閲覧中に外部の API は呼びません</strong>。
      </p>

      <Figure
        src="/projects/images/cverse-top.webp"
        alt="CVerse のトップ画面。左に「この声、あのキャラも。」の見出しと検索欄、声優の一覧、右に 1 人の声優を中心にキャラクターが円形に並んだグラフ"
        caption="トップ画面。声優・キャラ・作品の名前から探し始められる"
      />

      <ul>
        <li>
          <strong>中心を切り替えて探る</strong>: 声優を中心に、演じたキャラクターと作品を放射状に並べる。ノードを押すとそこが新しい中心になる
        </li>
        <li>
          <strong>つながりを調べる</strong>: 2 人の声優が、どの作品・キャラクターを通じて何ステップでつながるかを出す
        </li>
        <li>
          <strong>つながりタイムアタック</strong>: 出題された 2 人を、作品をたどってつなぐミニゲーム
        </li>
      </ul>

      <Section id="background" no="2">
        開発に至った背景
      </Section>

      <Callout title="下書き">
        ここは Nico さんに背景（なぜ作ろうと思ったか、どんな場面で使いたかったか）を聞いてから書きます。
      </Callout>

      <Section id="features" no="3" toc="機能">
        機能
      </Section>

      <Sub no="3-1">声優を中心にたどる</Sub>

      <p>
        声優を選ぶと、その人が演じたキャラクターと出演作が周りに並びます。キャラクターや作品を押せば、今度はそれが中心になり、同じ作品に出ていた別の声優へと次々に移っていけます。
      </p>

      <Figure
        src="/projects/images/cverse-va.webp"
        alt="1 人の声優を中心に、演じたキャラクターが周りに並んだグラフ"
        caption="声優を中心にしたグラフ"
      />

      <Sub no="3-2">2 人のつながりを調べる</Sub>

      <p>
        始点と終点の 2 人を選ぶと、共演を何回たどればつながるかを出します。「声優 → キャラ → 作品 → キャラ → 声優」を共演 1 回と数え、登場人物の多い作品を通ると誰とでもすぐつながってしまうため、主役どうしのつながりを優先するモードも用意しました。
      </p>

      <Figure
        src="/projects/images/cverse-path.webp"
        alt="つながりを調べる画面。2 人の声優が、ある作品のキャラクター 2 人を通じて 1 回の共演でつながる経路が描かれている"
        caption="2 人の声優のつながり。右のパネルに経路の順番が出る"
      />

      <Sub no="3-3">つながりタイムアタック</Sub>

      <Figure
        src="/projects/images/cverse-ta.webp"
        alt="つながりタイムアタックの画面。スタートとゴールのキャラクターが並び、スタートボタンがある"
        caption="つながりタイムアタック。スタートからゴールまで、作品をたどってつなぐ"
      />

      <Section id="architecture" no="4">
        技術構成
      </Section>

      <Layers
        label="CVerse の構成。画面は React と Sigma.js、グラフの計算は Rust のクレートを WebAssembly にして Web Worker で動かす。同じクレートをデータ生成の CLI でも使う"
        layers={[
          { title: "画面", items: ["React", "Vite", "Sigma.js", "graphology"], link: "postMessage" },
          { title: "Web Worker", detail: "グラフの計算を画面の外で行う", items: ["WebAssembly"] },
          { title: "Rust のコア（1 クレート）", detail: "CSR・最短経路・近傍抽出・検索", aside: { title: "データ生成の CLI", detail: "同じクレートをネイティブで使う" } },
          { title: "静的データ", detail: "事前に生成して配信。閲覧中は外部 API を呼ばない" },
        ]}
      />

      <p>
        データは AniList（アニメの配役）と Wikipedia・Wikidata（ゲームなど）から集め、名寄せをしてから 1 つのグラフにまとめています。各ノードには取得元と取得日を持たせ、詳細パネルに出しています。
      </p>

      <Table
        head={["モード", "手法", "ねらい"]}
        rows={[
          ["最短", "双方向 BFS", "両端から広げて探索量を減らす"],
          ["主役のみ", "双方向 BFS ＋ 絞り込み", "大きな作品の脇役を経由する経路を除く"],
          ["主役を優先", "ダイクストラ（主役 1 / 脇役 3 / その他 6）", "ステップが増えても知っているつながりを選ぶ"],
        ]}
        caption="つながりの探し方"
      />

      <Stats
        items={[
          { label: "ノード / エッジ", value: "39,942 / 70,858", note: "実データ（2026-11-21 取得）" },
          { label: "双方向 BFS", value: "40.1 µs", note: "ランダムな 1,000 組の平均（ネイティブ）" },
          { label: "主役を優先", value: "3.3 ms", note: "同上" },
        ]}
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
          { label: "開発期間", value: "2026.11", note: "2026-11-21 から" },
          { label: "コミット", value: "42", note: "手元のリポジトリの履歴" },
        ]}
      />

      <Section id="closing" no="7">
        さいごに
      </Section>

      <Callout title="下書き">背景と設計思想が固まってから書きます。</Callout>
    </>
  );
}
