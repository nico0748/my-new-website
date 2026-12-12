import { Callout, Figure, Lead, Section, Stats, Sub, Table } from "../../components/works/kit";
import { Flow, Layers } from "../../components/works/motion";

export default function Article() {
  return (
    <>
      <Lead>
        ライブコーディング面接の練習を録画し、「いつ・何を話しながら・コードのどこを触っていたか」を 1 本のタイムラインにして振り返る「LCI（ライブコーディング面接トレーナー）」の話です。面接官のルーブリック 8 軸で、Claude が時刻つきのフィードバックを返します。
      </Lead>

      <Section id="overview" no="1">
        システム概要
      </Section>

      <p>
        LCI は、問題を選んで解いている様子を録画・記録し、終わった後に振り返るためのアプリです。手元の Mac で動かし、録画や文字起こしは <strong>外に送らずに端末の中で</strong> 処理します。
      </p>

      <Figure
        src="/projects/images/lci-top.webp"
        alt="LCI のホーム画面。「はじめの 1 問」とカテゴリごとの問題数が並ぶ"
        caption="ホーム画面"
      />

      <ul>
        <li>
          <strong>録画と編集ログ</strong>: カメラとマイク（任意で画面）を録画し、エディタの編集を 1 件残らず記録する
        </li>
        <li>
          <strong>文字起こしとタイムライン</strong>: 終了後に whisper.cpp で日本語を文字起こしし、発話・編集・実行を 1 本の時間軸に並べる
        </li>
        <li>
          <strong>指標</strong>: 説明が先行した秒数・沈黙・話さずに編集した時間・方針変更・実行回数などをアプリが決まった方法で計算する
        </li>
        <li>
          <strong>評価</strong>: Claude が面接官ルーブリックの 8 軸で、時刻つきのフィードバックを返す
        </li>
        <li>
          <strong>実行と判定</strong>: C / Rust / Python / Go / TypeScript / PHP は言語ごとの Docker コンテナで、HTML / CSS / JS はサンドボックスの iframe で動かして自動判定する
        </li>
      </ul>

      <Section id="background" no="2">
        開発に至った背景
      </Section>

      <Callout title="下書き">
        ここは Nico さんに背景（どんな面接の練習をしていて、何が振り返りにくかったか）を聞いてから書きます。
      </Callout>

      <Section id="features" no="3" toc="使い方の流れ">
        使い方の流れ
      </Section>

      <Sub no="3-1">問題を選ぶ</Sub>

      <p>
        問題はフロントエンド・バックエンド・アルゴリズム・セキュリティなどのカテゴリに分かれていて、難易度・制限時間・言語で絞り込めます。いまは 27 問を用意しています。
      </p>

      <Figure
        src="/projects/images/lci-problems.webp"
        alt="問題の一覧画面。左にキーワード・カテゴリ・難易度・制限時間の絞り込み、右に問題名とカテゴリ・難易度・時間・言語の表"
        caption="問題の一覧"
      />

      <Sub no="3-2">結果を見る</Sub>

      <p>
        解き終わると、テストの結果、計算した指標、8 軸の評価がまとめて出ます。
      </p>

      <Figure
        src="/projects/images/lci-review.webp"
        alt="振り返り画面の上部。総合評価とテストの結果、8 軸のスコアが並ぶ"
        caption="振り返り画面。例は架空のセッション（Two Sum を Python で解いたもの）"
      />

      <Sub no="3-3">タイムラインで振り返る</Sub>

      <p>
        タイムラインのどこかを押すと、その時刻の発話、エディタの中身、フィードバックが揃って出ます。「ここで黙って書き始めている」「ここで方針を変えている」といった場面を、コードと言葉の両方から見返せます。
      </p>

      <Figure
        src="/projects/images/lci-timeline.webp"
        alt="タイムラインの画面。上に発話・編集・実行の時間軸、下に左から文字起こし、その時刻のコード、フィードバックの 3 列"
        caption="タイムライン。上の時間軸を押すと、下の 3 列がその時刻にそろう"
      />

      <Table
        head={["軸", "見ること"]}
        rows={[
          ["R1 要件", "開始すぐに入出力・制約・曖昧な点を自分の言葉にし、質問するか"],
          ["R2 方針", "実装の前に全体の構成と手順を宣言し、その順に実装するか"],
          ["R3 トレードオフ", "採用した案と採らなかった案を比べて理由を言えるか"],
          ["R4 正しさ", "要件を満たして動き、エッジケースを扱えているか"],
          ["R5 確認", "区切りごとに自分で動かして確かめているか"],
          ["R6 時間", "制限時間の中で核を仕上げ、残りで直せているか"],
          ["R7 同期", "説明が実装より少し先に出て、説明と編集する場所がそろっているか"],
          ["R8 態度", "詰まったときに状況を声に出し、仮定を置いて進められるか"],
        ]}
        caption="面接官ルーブリックの 8 軸"
      />

      <Section id="architecture" no="4">
        技術構成
      </Section>

      <Layers
        label="LCI の構成。Next.js の画面から録画と編集ログを取り、終了後に whisper.cpp で文字起こし、指標の計算、Claude による評価を行う。コードの実行は Docker のコンテナで行う"
        boundary="手元の Mac の中"
        layers={[
          { title: "Claude", detail: "アプリ内の API、または Claude Desktop / Claude Code から MCP 経由", link: "API / MCP", outside: true },
          { title: "画面", items: ["Next.js", "TypeScript", "Monaco Editor"], aside: { title: "実行環境", detail: "言語ごとの Docker コンテナ / サンドボックスの iframe" } },
          { title: "packages", items: ["core", "evaluator", "runner", "mcp-server", "demo", "problem-tools"] },
          { title: "セッションの保存先", detail: "録画・編集ログ・文字起こし・評価をフォルダに保存" },
        ]}
        caption="pnpm のモノレポ。評価は MCP からも呼べる"
      />

      <Flow
        label="1 回の練習の流れ。問題を選んで録画し、終了後に文字起こしと指標の計算、評価を経てタイムラインで振り返る"
        steps={[
          { title: "録画・記録", detail: "カメラ・マイク・編集ログ" },
          { title: "文字起こし", value: "whisper.cpp" },
          { title: "指標と評価", detail: "指標はアプリ、評価は Claude" },
          { title: "振り返り", detail: "タイムラインで見返す" },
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
          { label: "開発期間", value: "2026.10", note: "2026-10-24 〜 10-25" },
          { label: "コミット", value: "7", note: "手元のリポジトリの履歴" },
          { label: "問題", value: "27 問", note: "目標は 10 カテゴリで 500 問" },
        ]}
      />

      <Section id="closing" no="7">
        さいごに
      </Section>

      <Callout title="下書き">背景と設計思想が固まってから書きます。</Callout>
    </>
  );
}
