import { Callout, Figure, Lead, Section, Sub, Table } from "../../components/works/kit";
import { Flow, Layers } from "../../components/works/motion";

export default function Article() {
  return (
    <>
      <Lead>
        集まったみんなのスマホから話題を出し合い、ホストのスマホでカードを 1 枚ずつめくって話す、会話のきっかけアプリ「MEKURI」の話です。アプリのインストールもアカウントも要らず、QR コードを読み込むだけで参加できます。
      </Lead>

      <Section id="overview" no="1">
        システム概要
      </Section>

      <p>
        「MEKURI」はスマホのブラウザで遊ぶ Web アプリです。遊び方は 2 つあります。
      </p>

      <ul>
        <li>
          <strong>ルームモード</strong>: ホストがルームを作ると QR コードが出て、参加者は自分のスマホで話題を投稿する。集まったらホストのスマホでカードを 1 枚ずつめくり、最後に「せーの」で全員のスマホに全部の話題を公開する
        </li>
        <li>
          <strong>ノーマルモード</strong>: ゲーム・エンジニア・雑談・初対面・もしも・恋バナの、用意されたデッキからめくる。自分でデッキを作って URL で共有することもできる
        </li>
      </ul>

      <Figure
        src="/projects/images/mekuri-flow-start.webp"
        alt="MEKURI の 3 つの画面。左からトップ画面、エンジニア向けのデッキ、ルームを作る画面"
        caption="左からトップ、用意されたデッキ（エンジニア）、ルームを作る画面"
      />

      <Section id="background" no="2">
        開発に至った背景
      </Section>

      <Callout title="下書き">
        ここは Nico さんに背景（どんな集まりで使いたかったか、何に困っていたか）を聞いてから書きます。
      </Callout>

      <Section id="features" no="3" toc="遊び方の流れ">
        遊び方の流れ
      </Section>

      <Sub no="3-1">QR コードで集まって、話題を出し合う</Sub>

      <p>
        ホストがルームを作ると QR コードが出ます。参加者はそれを読み込み、自分のスマホから話題を投稿します。話題が集まったら、ホストが締め切ってめくり始めます。
      </p>

      <Figure
        src="/projects/images/mekuri-flow-join.webp"
        alt="ルームに集まる流れの 3 つの画面。ホストの QR コード、参加者の投稿画面、話題が集まったホストの画面"
        caption="左からホストの QR コード、参加者の投稿画面、話題が集まったホストの画面（名前と話題は架空のもの）"
      />

      <Sub no="3-2">ホストのスマホでめくる</Sub>

      <p>
        集まった話題は、ホストのスマホでカードを 1 枚ずつめくって出します。その間、参加者のスマホには「ホストのスマホに注目！」と出て、みんなの目がテーブルの真ん中に集まるようにしています。めくり終わると、ホストの「せーの」で全員のスマホに全部の話題が公開されます。
      </p>

      <Figure
        src="/projects/images/mekuri-flow-draw.webp"
        alt="めくる流れの 3 つの画面。ホストがめくったカード、参加者側の「ホストのスマホに注目！」の画面、全部の話題が公開された画面"
        caption="左からホストがめくったカード、そのときの参加者の画面、「せーの」で公開した後の画面"
      />

      <Sub no="3-3">誰が書いたか、答え合わせ</Sub>

      <p>
        名前を出す設定にしておくと、公開のあとに「誰が書いたか」を 1 件ずつ当てていく答え合わせができます。
      </p>

      <Figure
        src="/projects/images/mekuri-flow-answer.webp"
        alt="答え合わせの 3 つの画面。誰が書いたかを考える画面、書いた人の名前が出た画面、最後のカードの画面"
        caption="答え合わせ。書いた人を当ててから名前を出す"
      />

      <Section id="architecture" no="4">
        技術構成
      </Section>

      <Layers
        label="MEKURI の構成。スマホのブラウザから Next.js のアプリにつながり、ルームと話題は PostgreSQL に保存する。開発中は PGlite で動く"
        layers={[
          { title: "スマホのブラウザ", detail: "ホストと参加者。インストールもアカウントも不要", link: "HTTP" },
          { title: "Web アプリ", items: ["Next.js 16（App Router）", "React 19", "TypeScript", "Tailwind CSS v4", "Motion", "Zod"] },
          { title: "データベース", items: ["PostgreSQL", "PGlite（開発用）"], detail: "ルーム・話題・デッキ" },
        ]}
      />

      <Table
        head={["要素", "内容"]}
        rows={[
          ["用意されたデッキ", "ゲーム / エンジニア / 雑談 / 初対面 / もしも / 恋バナ"],
          ["自分で作るデッキ", "共有用 URL を知っている人だけが遊べ、編集用 URL を持つ人だけが変更できる"],
          ["テスト", "Vitest、Playwright"],
        ]}
      />

      <Section id="design" no="5">
        設計思想
      </Section>

      <Callout title="下書き">ここは Nico さんの考え（何を大事にして作ったか）を聞いてから書きます。</Callout>

      <Section id="others" no="6">
        その他
      </Section>

      <Flow
        label="MEKURI の 1 回の遊び方。ルームを作り、話題を集め、めくって話し、せーので公開して答え合わせをする"
        steps={[
          { title: "ルームを作る", detail: "QR コードが出る" },
          { title: "話題を集める", detail: "各自のスマホから投稿" },
          { title: "めくって話す", detail: "ホストのスマホで 1 枚ずつ" },
          { title: "せーので公開", detail: "名前ありなら答え合わせ" },
        ]}
      />

      <Section id="closing" no="7">
        さいごに
      </Section>

      <Callout title="下書き">背景と設計思想が固まってから書きます。</Callout>
    </>
  );
}
