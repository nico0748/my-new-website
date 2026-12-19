import { Callout, Figure, Lead, Section, Sub, Table } from "../../components/works/kit";
import { Flow, Layers } from "../../components/works/motion";

export default function Article() {
  return (
    <>
      <Lead>
        Web・モバイル・データベース・AI・セキュリティなど、分野をまたいだ技術スタックを 1 か所で引ける一覧サイト「Stacklas」の話です。ツールを 1 つずつ紹介するだけでなく、「実際のシステムではどこに何を使うか」を構成例の図でまとめて見られるようにしました。
      </Lead>

      <Section id="overview" no="1">
        システム概要
      </Section>

      <p>
        「Stacklas」は、技術スタックの地図をつくるつもりで作った静的サイトです。いま <strong>693 のツールと 826 の構成例</strong> を載せていて、名前・別名・概要・タグを日本語と英語のどちらでも即時に絞り込めます。
      </p>

      <Figure
        src="/projects/images/stacklas-top.webp"
        alt="Stacklas のトップ画面。「技術スタックの地図」という見出しの下に、カテゴリごとの件数を色分けした帯と、ツールのカードの一覧が並ぶ"
        caption="トップ画面。カテゴリごとの件数を帯で見せ、その下にツールのカードを並べる"
      />

      <ul>
        <li>
          <strong>一覧と絞り込み</strong>: カテゴリ・用途・タグ・ライセンス・OS・言語で絞り込み、名前・スター数・更新日で並べ替える。状態は URL に残る
        </li>
        <li>
          <strong>詳細ページ</strong>: 基本情報、取得元と取得日時つきのメタ情報、関係するツール、コピーボタンつきのチートシート
        </li>
        <li>
          <strong>構成例</strong>: 「Next.js で作る Web アプリ」のような実際の構成を、ツールの組み合わせと構成図で見せる
        </li>
        <li>
          <strong>全文検索</strong>: チートシートの中身まで含めて探せる
        </li>
      </ul>

      <Section id="background" no="2">
        開発に至った背景
      </Section>

      <Callout title="下書き">
        ここは Nico さんに背景（なぜ作ろうと思ったか、どんな場面で困っていたか）を聞いてから書きます。
      </Callout>

      <Section id="features" no="3" toc="機能">
        機能
      </Section>

      <Sub no="3-1">分野をまたいで絞り込む</Sub>

      <p>
        一覧の絞り込みは、ビルド時に埋め込んだインデックスで部分一致を取っています。日本語の名前や別名は、全文検索の分かち書きよりも部分一致の方が確実に引けるためです。絞り込みの状態は URL に残るので、「セキュリティ × スキャン」のような絞り込みをそのまま共有できます。
      </p>

      <Figure
        src="/projects/images/stacklas-filter.webp"
        alt="Stacklas の一覧画面でセキュリティのカテゴリに絞り込んだ状態。左にカテゴリの一覧、右に masscan や OWASP Amass などのカードが並ぶ"
        caption="カテゴリで絞り込んだ一覧。左の件数は絞り込みに合わせて変わる"
      />

      <Sub no="3-2">ツールの詳細とチートシート</Sub>

      <p>
        詳細ページには、バージョン・ライセンス・スター数・最終更新日などのメタ情報を、取得元と取得日時つきで載せています。よく使うコマンドはチートシートにまとめ、1 行ずつコピーできるようにしました。
      </p>

      <Figure
        src="/projects/images/stacklas-cheat.webp"
        alt="nmap の詳細ページのチートシート。スキャンの基本や出力形式ごとにコマンドが並び、それぞれにコピーボタンがある"
        caption="nmap のチートシート。コマンドは 1 行ずつコピーできる"
      />

      <Sub no="3-3">構成例を図で見る</Sub>

      <p>
        ツールの一覧だけでは「実際にはどう組み合わせるのか」が見えません。そこで、よくある構成をツールの組み合わせとして書き、構成図はビルド時に ELK で自動レイアウトして描くようにしました。
      </p>

      <Figure
        src="/projects/images/stacklas-arch.webp"
        alt="構成例の一覧画面。Web アプリやデータ基盤などの構成例がカードで並ぶ"
        caption="構成例の一覧"
      />

      <Figure
        src="/projects/images/stacklas-arch-detail.webp"
        alt="Next.js の構成例の詳細。フロントエンド・API・データベース・ホスティングのツールが矢印でつながった構成図"
        caption="構成例の詳細。図はデータから自動でレイアウトする"
      />

      <Section id="architecture" no="4">
        技術構成
      </Section>

      <Layers
        label="Stacklas の構成。リポジトリの YAML と Markdown を Astro がビルドし、Pagefind の索引と一緒に Vercel へ配信する。メタ情報は GitHub Actions が毎日更新する"
        layers={[
          { title: "データ", detail: "ツールと構成例を YAML / Markdown で手書き", items: ["YAML", "Markdown"], aside: { title: "GitHub Actions", detail: "毎日 03:00 にメタ情報を更新、PR ごとに検証" }, link: "ビルド" },
          { title: "サイト生成", items: ["Astro（SSG）", "ELK", "Pagefind"], link: "静的ファイル" },
          { title: "配信", items: ["Vercel"] },
        ]}
        caption="手で書くデータと、API から自動で取るメタ情報をファイルで分けている"
      />

      <Table
        head={["領域", "採用", "理由"]}
        rows={[
          ["サイト生成", "Astro（SSG）", "YAML / Markdown を型とスキーマ検証つきで扱える。JS は絞り込みとコピーボタンだけ"],
          ["データ", "リポジトリ内の Markdown", "PR で編集・レビューしやすい。手で書くデータと自動のデータを分けられる"],
          ["検索", "部分一致 ＋ Pagefind", "名前は部分一致で即時に、チートシートまで含む全文はビルド時の索引で"],
          ["自動更新", "GitHub Actions", "無料枠の中で、API のレート制限内に収まる"],
        ]}
        caption="技術選定"
      />

      <Flow
        label="データ更新の流れ。PR でデータを足すと自動で検証され、マージ後にビルドとデプロイが走る。メタ情報は毎日自動で更新される"
        steps={[
          { title: "データを足す", detail: "YAML / Markdown の PR" },
          { title: "自動検証", value: "validate.yml", detail: "スキーマ・関係先・重複・リンク切れ" },
          { title: "ビルド", detail: "Astro ＋ Pagefind" },
          { title: "デプロイ", detail: "Vercel" },
        ]}
        note="メタ情報（バージョン・スター数など）は update-meta.yml が毎日更新し、取れなかった項目は前回の値を残す"
      />

      <Section id="design" no="5">
        設計思想
      </Section>

      <Callout title="下書き">ここは Nico さんの考え（何を大事にして作ったか）を聞いてから書きます。</Callout>

      <Section id="closing" no="6">
        さいごに
      </Section>

      <Callout title="下書き">背景と設計思想が固まってから書きます。</Callout>
    </>
  );
}
