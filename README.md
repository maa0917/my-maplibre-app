# MapLibre + MapTiler Map App

現在地を自動表示する地図アプリケーション

## セットアップ

1. 依存関係をインストール
```bash
pnpm install
```

2. MapTiler APIキーを設定
```bash
cp .env.example .env
# .envファイルにAPIキーを記入
```

3. 開発サーバーを起動
```bash
pnpm dev
```

## 機能

- 起動時に現在地を自動取得・表示
- 現在地に青いピンを表示
- ズーム・回転コントロール

## 技術スタック

- React + TypeScript
- MapLibre GL JS
- MapTiler
- Vite
