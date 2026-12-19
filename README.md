# 小さな会社サイトのお問い合わせフォームの不具合を、検証用の環境で直した3つの事例（見本）

[![日本語](https://img.shields.io/badge/%E6%97%A5%E6%9C%AC%E8%AA%9E-0969da?style=for-the-badge)](./README.md) [![English](https://img.shields.io/badge/English-57606a?style=for-the-badge)](./README.en.md)

## これは何か

WordPressで作った会社サイトの、お問い合わせフォームによくある3つの困りごとを、**わざと起こしてから直した記録** です。
架空の会社「サンプル工務店（架空）」のサイトを検証用に立て、**バックアップ → 検証用の環境で原因を調べて直す → 変更箇所一覧と手順書をつけて納品** という流れで進めています。

| 事例 | 症状 | 結果 |
|---|---|---|
| 1 | スマホでフォームが右にはみ出す | 画面の幅に収まる |
| 2 | お客様に自動返信メールが届かない | お店宛てと自動返信の2通が届く |
| 3 | 項目が足りない・確認画面がない | 電話番号・希望日・同意欄と確認画面を追加 |

## 誰向けか

- WordPressのサイトを持っていて、フォームや表示の不具合で困っている小さな会社やお店
- 制作会社に頼むほどではない、小さな修正を頼みたい人

## できること（お受けできること）

- 表示崩れの原因を調べて、子テーマのCSSで直す（テーマ本体は書き換えない）
- Contact Form 7 のメール設定を見直し、自動返信が届くようにする
- フォームの項目を足す、確認画面をつける、スパム対策を設定する
- 作業前チェックリスト、変更箇所一覧、反映の手順書をお渡しする

## やらないこと

- **本番のサイトを直接さわりません。** 検証用の環境で直して確かめてから、手順書をお渡しして反映します。
- 有料テーマや、他の人が作ったサイトのコードは使っていません。無料の公式テーマ（Twenty Twenty-Five）と、自作の子テーマだけです。
- サーバーのメール設定（SPF・DKIM）の変更は、サーバー会社の画面で発注者さまに行っていただきます。手順はお伝えします。
- **サイトはすべて架空**です。会社名・お名前・メールアドレスは実在しません。

## 進め方

```mermaid
flowchart LR
    A[作業前チェック<br>バックアップ・バージョン記録] --> B[検証用の環境に<br>本番のコピー]
    B --> C[症状を再現して<br>原因を調べる]
    C --> D[子テーマ・設定で直す]
    D --> E[スマホ・パソコン・<br>メールで確かめる]
    E --> F[変更箇所一覧と<br>手順書を納品]
```

作業前に確かめることは [作業前チェックリスト](docs/ja/checklist.md)、お渡しする文書は [納品物のひな形](docs/ja/delivery-template.md) にまとめています。

## 事例1：スマホでフォームが右にはみ出す

![スマホ表示の前後](docs/screenshots/1-mobile-before-after.png)

- **症状**：スマホで見ると、入力欄が画面の右にはみ出して、最後まで入力できない。
- **原因の調べ方**：Chromeの開発者ツールでスマホの幅（375px）にし、はみ出している要素を選んで、効いているCSSを見る。前任者が追加したCSSで、フォームの表の幅が `640px` に固定されていた。見出しの列も `white-space: nowrap` で折り返さない。
- **直し方**：子テーマの `style.css` で、表の幅を `100%` にし、600px以下では見出しと入力欄を縦に並べる。入力欄は `box-sizing: border-box` で枠の中に収める。文字の大きさを16pxにして、iPhoneで入力するときに画面が拡大されないようにした。
- **結果**：375pxの幅でも、はみ出さずに入力できる。

```css
/* 直す前 */
.contact-table { width: 640px; }
.contact-table th { width: 180px; white-space: nowrap; }

/* 直した後（一部） */
.contact-table { width: 100%; }
@media (max-width: 600px) {
	.contact-table th,
	.contact-table td { display: block; width: 100%; box-sizing: border-box; }
}
```

## 事例2：お客様に自動返信メールが届かない

![メールの前後](docs/screenshots/3-mail-before-after.png)

- **症状**：フォームから送ると「送信しました」と出るのに、お客様に自動返信が届かない。お店宛てのメールも、迷惑メールに入ることがある。
- **原因の調べ方**：検証用の環境で送信し、届いたメールをMailpit（メールを外に出さずに受け取って見られる道具）で確認する。届いたのはお店宛ての1通だけだった。Contact Form 7 の設定を見ると、原因は2つあった。
  1. 自動返信（メール(2)）が無効になっていた
  2. お店宛てのメールの送信元が、お客様のメールアドレス（`[your-email]`）になっていた。他人のドメインを名乗るメールは、受信側のSPF・DMARCのチェックで迷惑メールや拒否になりやすい。Contact Form 7 の設定チェックでも「Sender email address does not belong to the site domain.」と出ていた
- **直し方**：
  - 送信元をサイトのドメインのアドレス（`wordpress@サイトのドメイン`）にし、お客様のアドレスは `Reply-To` に入れる。お店はそのまま「返信」でお客様に返せる
  - 自動返信を有効にし、送信元は同じくサイトのドメインにする
- **結果**：お店宛てと自動返信の2通が届く（上の画像）。
- **本番サーバーでの対処**（この見本では説明のみ）：
  - サーバーのPHPのメール送信が不安定なときは、WP Mail SMTP などのプラグインで、サーバー会社のSMTPやGoogle Workspace・Microsoft 365 から送る
  - ドメインのDNSに、SPF（送ってよいサーバーの一覧）とDKIM（電子署名）を設定する。DMARCもあるとよい。Gmailは2024年2月から、送信者にSPFかDKIMの設定を求めています（大量に送る送信者には、SPF・DKIM・DMARCのすべて）
  - 設定はサーバー会社やDNSの画面で発注者さまに行っていただき、私は手順をお伝えします

## 事例3：項目が足りない・確認画面がない

![フォームの前後](docs/screenshots/2-form-before-after.png)

- **ご要望**：電話番号とご希望の連絡日を聞きたい。送る前に内容を確かめる画面がほしい。迷惑な送信を減らしたい。
- **直し方**：
  - Contact Form 7 のフォームに、電話番号（`[tel]`）、ご希望の連絡日（`[date]`、今日より前は選べない）、個人情報の取り扱いへの同意（`[acceptance]`）を追加した。フォームの全文は [`contact-form-7/form.txt`](contact-form-7/form.txt)
  - **確認画面**：Contact Form 7 には確認画面がないので、子テーマに小さなスクリプト（[`confirm.js`](wp-content/themes/sample-koumuten-child/assets/confirm.js)）を足した。「入力内容を確認する」→ 確認画面 →「送信する」の順になる。必須項目が空なら確認画面に進まない。値は文字として表示し、HTMLとしては扱わない。スクリプトが動かない環境では、ふつうの送信ボタンが出る
  - スクリプトは、フォームのあるページでだけ読み込む（他のページを重くしない）
- **スパム対策**：Contact Form 7 に組み込まれている Cloudflare Turnstile（無料、画像を選ぶ操作が要らない）を使う。Contact Form 7 は、自動返信を有効にしたフォームにスパム対策がないと「Unsafe email config is used without sufficient protection.」と注意を出す。設定の手順は次のとおり（キーは発注者さまのCloudflareアカウントで発行していただく）。
  1. Cloudflareのダッシュボードで Turnstile のウィジェットを作り、サイトのドメインを登録する
  2. 表示されたサイトキーとシークレットキーを、WordPressの「お問い合わせ」→「インテグレーション」→ Cloudflare Turnstile に入れる
  3. フォームから1回送信して、届くことを確かめる

## 確かめたこと

| 項目 | 確かめた方法 |
|---|---|
| スマホ表示 | 375pxの幅で表示し、前後を画像で比べた |
| メール | 実際にフォームから送り、Mailpitで2通（お店宛て・自動返信）の送信元・宛先・Reply-To を確かめた |
| 確認画面 | 入力 → 確認 → 送信まで通しで動かした |
| 確認画面のスクリプト | 表示用の文字づくりと必須チェックを、Node.jsで7件テストしている |
| コードの書き方 | PHPは WordPress Coding Standards（PHPCS）、JavaScriptは ESLint と Prettier で確認している |

検証した組み合わせ：WordPress 7.2 / Contact Form 7 6.2.6 / Twenty Twenty-Five 1.6 / PHP 8.3

## テスト

[![test](https://github.com/hrn-dev-work/portfolio-wordpress-form-fix/actions/workflows/test.yml/badge.svg)](https://github.com/hrn-dev-work/portfolio-wordpress-form-fix/actions/workflows/test.yml) [![secret-audit](https://github.com/hrn-dev-work/portfolio-wordpress-form-fix/actions/workflows/secret-audit.yml/badge.svg)](https://github.com/hrn-dev-work/portfolio-wordpress-form-fix/actions/workflows/secret-audit.yml)

```bash
npm ci && npm test        # 確認画面のスクリプト（7件）
composer install && vendor/bin/phpcs   # WordPress Coding Standards
```

## 自分のパソコンで再現する

1. [Local](https://localwp.com/)（無料）で新しいサイトを作る
2. 「プラグイン」→「新規追加」で Contact Form 7 を入れて有効にする
3. このリポジトリの `wp-content/themes/sample-koumuten-child` を、サイトの `wp-content/themes/` にコピーし、「外観」→「テーマ」で有効にする
4. Localの「Open site shell」で、このリポジトリのフォルダに移り、`wp eval-file scripts/create-contact-form.php` を実行する（フォームとお問い合わせページができる）
5. お問い合わせページから送信し、Localの「Mailpit」で2通届くことを確かめる

## 使った技術

WordPress 7.2 / Contact Form 7 6.2.6 / Twenty Twenty-Five と子テーマ（CSS、PHP、JavaScript）/ WP-CLI / Mailpit / PHPCS（WordPress Coding Standards 3）/ ESLint・Prettier / Node.js（テスト）/ GitHub Actions

## 主なファイル

| ファイル | 役割 |
|---|---|
| `wp-content/themes/sample-koumuten-child/style.css` | フォームの表示（事例1）と確認画面の見た目 |
| `wp-content/themes/sample-koumuten-child/functions.php` | スタイルと確認画面のスクリプトの読み込み |
| `wp-content/themes/sample-koumuten-child/assets/confirm.js` | 確認画面（事例3） |
| `contact-form-7/form.txt`、`form-before.txt` | フォームの直した後と直す前 |
| `scripts/create-contact-form.php` | 検証用のサイトに、フォーム（メール設定も）とページを作る |
| `docs/ja/checklist.md`、`docs/ja/delivery-template.md` | 作業前チェックリストと納品物のひな形 |

GitHubには、子テーマと文書だけを置いています。WordPress本体やデータベースは置いていません。

エージェント（AI）向けのメモは英語のみです（`CONTEXT.md`、`docs/agents/`）。

---

作成：HRN（ポートフォリオ用のサンプル）
