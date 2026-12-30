import type { Metadata } from "next";
import Link from "next/link";
import { AppCta } from "\@/app/_components/AppCta";
import { PageShell } from "\@/app/_components/PageShell";
import { pageMetadata } from "\@/app/_components/seo";

export const metadata: Metadata = pageMetadata(
  "/story",
  "RePace 開発の背景｜リワーク経験者が作った生活記録Webアプリ｜FH WEB DESIGN",
  "リワークを経験した当事者が、手書きの生活記録表の負担をなくすために作った生活記録Webアプリ「RePace（リペース）」。開発のきっかけと、設計で大事にしたことをご紹介します。",
);

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-10">
      <h2 className="text-lg font-semibold tracking-wide text-[#3E7A52] sm:text-xl">
        {title}
      </h2>
      <div className="mt-3 space-y-4 text-sm leading-loose text-[#2F3437]/85 sm:text-base">
        {children}
      </div>
    </section>
  );
}

export default function Page() {
  return (
    <PageShell>
      <article>
        <h1 className="text-2xl font-semibold leading-relaxed tracking-wide sm:text-3xl">
          RePace 開発の背景
        </h1>
        <p className="mt-4 text-sm leading-loose text-[#2F3437]/80 sm:text-base">
          リワークを経験した当事者が、生活記録表の「毎日の負担」をなくすために作りました。
        </p>

        <Section title="手書きの毎日">
          <p>
            私自身が、リワークに通っていたときのことです。通所の前に医師から行動記録を指示され、通所後は指定の書式で毎日手書きすることになりました。24時間の行動を書き、気分と疲労感を5刻みの数値でグラフに手で描きます。1日の記入に10〜15分、週末のグラフ集計に約15分、診察の前にはコンビニでコピーを取る時間が毎回10分ほどかかりました。
          </p>
          <p>
            Excelで自作の表も試しましたが、スマホでは横スクロールとセルの入力が大変で、3日で挫折しました。周りのメンバーからも「毎日グラフを手で描くのが面倒」「診察前にあわててコピーするのがストレス」という声を聞いていました。
          </p>
        </Section>

        <Section title="「思い出せない」という壁">
          <p>
            もう一つのきっかけは、休職中の身近な人の診察に付き添ったことです。医師から最近の体調を尋ねられても、過去の変化を正確に思い出して言葉にするのは、とても難しいことでした。
          </p>
          <p>
            そこで、体調が優れない日でも負担なく記録を続けられ、診察のときに記録をそのまま医師に手渡せる道具が必要だと考え、RePaceを作ることにしました。
          </p>
        </Section>

        <Section title="大事にしたこと">
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <strong className="font-semibold">
                リワークの書式をそのまま再現する
              </strong>
              ：24時間の時間軸と、気分・疲労感の折れ線グラフ。見慣れた形のまま、A4横向き1枚で提出できます。
            </li>
            <li>
              <strong className="font-semibold">
                スマホは「優しい入力」にする
              </strong>
              ：1日を1画面にして、顔絵文字を1タップで選べます。疲労感は「元気の残量」を、バッテリー型のスライダーでなぞるだけです。
            </li>
            <li>
              <strong className="font-semibold">PCは1週間を一目で見られる</strong>
              ：紙の記録表と同じ形で入力できます。
            </li>
          </ul>
        </Section>

        <Section title="あえて作らなかった機能">
          <p>
            何も入力していない時間帯を目立たせて、ワンクリックで埋められる機能は、作れましたが入れませんでした。当事者として毎日つけてみると、空白の時間は入力漏れではなく、ぼーっとしていた時間、休んでいた時間だったからです。「埋めなければ」という焦りを生む画面は、休職中の人には負担になると考えました。RePaceは、利用者を評価せず、追い立てないことを大切にしています。
          </p>
        </Section>

        <Section title="自分でも使って、変えたこと">
          <p>
            開発のあと、私自身と休職中の方とで、約2週間使ってみました。手書きやExcelのころと比べて、正直、楽になったと感じています。そのうえで、使ってみて見えた点を改良しました。たとえば、スマホで画面を縦にスクロールするとき、疲労感のスライダーが反応してしまうことがあったので、指が横に動いたときだけ値が変わるようにしました。「移動」「外出」を初期の選択肢に加え、所感の欄には書き出しやすい記入例を出しました。
          </p>
        </Section>

        <Section title="これから">
          <p>
            RePaceは、これからも使う人の声を聞きながら育てていきます。アプリの開発やWebサイトの制作のご相談は、
            <Link
              href="/#contact"
              className="text-[#3E7A52] underline underline-offset-4"
            >
              お問い合わせ
            </Link>
            からどうぞ。
          </p>
        </Section>

        <div className="mt-12">
          <AppCta />
        </div>
      </article>
    </PageShell>
  );
}
