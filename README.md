# Tailwind Merge Playground

`tailwind-merge`のマージ前/マージ後クラスを一覧表示して確認できるシンプルなプレイグラウンドです。  
クラス定義とマージ設定をTypeScriptファイルで管理し、Vite + Reactで表示します。

## 使い方

```bash
npm install
npm run dev
```

## 編集ポイント

- Tailwindテーマ/ユーティリティ: `src/1_tailwind.css`
- マージ設定: `src/2_tw-merge-config.ts`
- クラス追加: `src/3_playground-classes.ts`
