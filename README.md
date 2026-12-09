# masatakasumida.github.io

masataka sumida のホームページと、アプリの紹介ページです。GitHub Pages で公開しています（main ブランチのいちばん上のフォルダ）。

| ページ | URL | ファイル |
| --- | --- | --- |
| ホーム | https://masatakasumida.github.io/ | `index.html` |
| トレーニングタイマー | https://masatakasumida.github.io/apps/training-timer/ | `apps/training-timer/index.html` |
| 指板で音楽理論 | https://masatakasumida.github.io/apps/fret-theory/ | `apps/fret-theory/index.html` |

プライバシーポリシーとサポートは、それぞれのアプリの Firebase Hosting に置いています（ストアに登録しているURLなので動かさない）。

- https://training-timer-38c03.web.app/privacy/ ・ /support/
- https://fret-theory-5caf8.web.app/privacy/ ・ /support/

## 消してはいけないもの
- `app-ads.txt`：AdMob の広告の確認に使います。ストアに登録した「デベロッパーのウェブサイト」（このサイト）のいちばん上に置く決まりです。

## 言語
文言は各ページの `window.I18N` に、言語ごとに書いてあります。切り替えは `assets/lang.js` です。`<html data-langs="ja en ...">` にそのページの言語を並べます。最初に出す言語は、`?lang=`、前に選んだ言語、ブラウザの言語の順で決め、どれも合わなければ英語にします。

アプリの紹介ページは、そのアプリが対応しているすべての言語で書きます（トレーニングタイマーは日・英・中（簡体字 `zh`・繁体字 `zh-Hant`）・韓 `ko`・スペイン語 `es`・ポルトガル語（ブラジル）`pt`・タイ・ベトナム語、指板で音楽理論は日・英）。

スペイン語のバッジは中南米向けです（App Store は es-mx 版、Google Play は es-419 版）。

## 画像
`assets/img/<アプリ>/` に、アイコンと、言語ごとのスクリーンショット（`<言語>_<番号>_<名前>.jpg`）を置いています。ストア用の画像（`store-assets/ios/<言語>/iphone_*.png`、`FretTheory_ios/store/screenshots/<言語>/*.png`）を、次のように縮めて書き出したものです。

```bash
sips -s format jpeg -s formatOptions 82 -Z 1100 <元の画像>.png --out assets/img/<アプリ>/<言語>_<番号>_<名前>.jpg
```

## ストアのバッジ
- App Store：`assets/img/badges/appstore_<言語>.svg`。Apple の [App Store Marketing Tools](https://toolbox.marketingtools.apple.com/) の公式のバッジ（黒）を、そのまま置いています（`https://toolbox.marketingtools.apple.com/api/v2/badges/download-on-the-app-store/black/<ko-kr などのロケール>` で取れる）。形や色を変えてはいけません。使えるのは、App Store で公開中のアプリだけです（公開前のアプリには「近日公開」の文字を出す）。
- バッジを置いたページのフッタには、Apple の商標の表記（`legal`）を入れます。
- Google Play：`assets/img/badges/googleplay_<言語>.png`。Google の Partner Marketing Hub からダウンロードした公式の「Get it on Google Play」バッジ（Digital 版の PNG）を、そのまま置いています。公開前のアプリに使う「Pre-register」のバッジとまちがえないこと。Google の商標の表記も `legal` に入れます。

## アプリを足すとき
1. `assets/img/<アプリ>/` にアイコンとスクリーンショットを置く
2. `apps/<アプリ>/index.html` を、ほかのアプリのページをまねて作る
3. `index.html` のアプリの一覧にカードを足す（ホームの言語にも文言を足す）

## 公開されていないアプリ
ストアで公開する前のアプリは「近日公開」と出します（ホームのカードは `class="tag soon"`、紹介ページは `class="store soon"`。文言はそのページの言語ぶん足す）。公開したら、公式のバッジ（`class="badge"` の `<a>`）に替え、使わなくなった「近日公開」の文言は消します。

## 手元で確かめる
```bash
python3 -m http.server 8000
```
