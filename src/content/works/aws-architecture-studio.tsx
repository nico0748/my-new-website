import { Callout, Figure, Lead, Section, Stats, Sub } from "../../components/works/kit";
import { Layers } from "../../components/works/motion";

export default function Article() {
  return (
    <>
      <Lead>
        AWS の構成図をブラウザで描き、Terraform や CloudFormation から読み込み、資料用に書き出せる作図ツール「AWS Architecture Studio」の話です。Claude から MCP で図を作らせたり、構成図のセキュリティを点検させたりもできます。
      </Lead>

      <Section id="overview" no="1">
        システム概要
      </Section>

      <p>
        AWS Architecture Studio は、公式の AWS アイコンを並べて構成図を描く Web アプリです。描いた図は PowerPoint・SVG・PNG に書き出せて、ビルドした後は <strong>オフラインでも動きます</strong>。
      </p>

      <Figure
        src="/projects/images/aws-architecture-studio-template.webp"
        alt="AWS Architecture Studio の編集画面。AWS Cloud と VPC の枠の中に、各種サービスのアイコンが直角の線でつながった構成図が描かれている"
        caption="テンプレートから開いた構成図。データフローごとに線の色を分けている"
      />

      <ul>
        <li>
          <strong>素材</strong>: 公式 AWS アイコン 92 サービス、コンテナ枠 13 種、アクター 10 種、外部サービスのロゴ 291 種
        </li>
        <li>
          <strong>作図</strong>: 直角の配線とエッジラベル、入れ子のコンテナ（AWS Cloud → VPC → Subnet）、データフローの色分けと自動の凡例
        </li>
        <li>
          <strong>読み込み</strong>: Terraform / CloudFormation から主要なリソースを取り込み、自動でレイアウトする
        </li>
        <li>
          <strong>書き出しと保存</strong>: PPTX・SVG・PNG への書き出し、プロジェクトの JSON 保存
        </li>
        <li>
          <strong>MCP サーバー</strong>: Claude から図の作成・編集・書き出しと、構成のセキュリティ点検ができる
        </li>
      </ul>

      <Section id="background" no="2">
        開発に至った背景
      </Section>

      <Callout title="下書き">
        ここは Nico さんに背景（どんな場面で構成図を描いていて、何に困っていたか）を聞いてから書きます。
      </Callout>

      <Section id="features" no="3" toc="機能">
        機能
      </Section>

      <Sub no="3-1">パレットから並べて描く</Sub>

      <p>
        左のパレットからサービスのアイコンや枠をキャンバスに置き、線でつないでいきます。グリッドに吸着し、元に戻す・やり直す、複製（Ctrl+D）、パンとズームも使えます。
      </p>

      <Figure
        src="/projects/images/aws-architecture-studio-empty.webp"
        alt="何も置いていない編集画面。左にサービスのパレット、右にプロパティのパネルが開いている"
        caption="パレットとプロパティのパネル"
      />

      <Sub no="3-2">IaC から読み込む</Sub>

      <p>
        Terraform（HCL）か CloudFormation のコードを貼り付けると、主要なリソースを取り込んで構成図に並べます。すでにあるインフラの図を、手で描き直さずに作れます。
      </p>

      <Figure
        src="/projects/images/aws-architecture-studio-import.webp"
        alt="「IaC からインポート」のダイアログ。形式として Terraform と CloudFormation を選び、コードを貼り付ける欄がある"
        caption="IaC からのインポート"
      />

      <Sub no="3-3">Claude から使う</Sub>

      <p>
        MCP サーバーを用意していて、Claude から図の作成・編集・書き出しを呼び出せます。描いた構成図をもとに、セキュリティ上の気になる点を点検させることもできます。
      </p>

      <Section id="architecture" no="4">
        技術構成
      </Section>

      <Layers
        label="AWS Architecture Studio の構成。React と Zustand の画面で図を編集し、IaC の読み込みと書き出しもブラウザの中で行う。Claude は MCP サーバーからつながる"
        layers={[
          { title: "Claude", detail: "図の作成・編集・点検を頼む", link: "MCP", outside: true },
          { title: "画面", items: ["React", "TypeScript", "Vite", "Zustand", "デジタル庁デザインシステム"] },
          { title: "図のデータ", detail: "ノード・枠・線を JSON で持つ", aside: { title: "読み込み・書き出し", detail: "Terraform / CloudFormation → 図、図 → PPTX / SVG / PNG" } },
        ]}
        caption="UI はデジタル庁デザインシステム（DADS）の公式コンポーネントとデザイントークンで組んでいる"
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
          { label: "開発期間", value: "2026.08", note: "2026-08-11 〜 08-22" },
          { label: "コミット", value: "10", note: "手元のリポジトリの履歴" },
        ]}
      />

      <Section id="closing" no="7">
        さいごに
      </Section>

      <Callout title="下書き">背景と設計思想が固まってから書きます。</Callout>
    </>
  );
}
