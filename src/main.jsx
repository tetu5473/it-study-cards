import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  BookOpen,
  Brain,
  Check,
  ChevronLeft,
  ChevronRight,
  Layers,
  RotateCcw,
  Search,
  Shuffle,
  Sparkles,
  X
} from 'lucide-react';
import './styles.css';

const baseCards = [
  {
    id: 1,
    category: 'React',
    term: 'コンポーネント',
    question: 'Reactのコンポーネントとは何ですか？',
    answer: '画面の一部を作る再利用可能な部品です。ボタン、ヘッダー、カード一覧などを小さな関数として分けて作れます。',
    example: 'function Button() { return <button>保存</button>; }'
  },
  {
    id: 2,
    category: 'React',
    term: 'props',
    question: 'propsは何のために使いますか？',
    answer: '親コンポーネントから子コンポーネントへ値を渡すために使います。読み取り専用の引数のようなものです。',
    example: '<UserName name="Taro" />'
  },
  {
    id: 3,
    category: 'React',
    term: 'state',
    question: 'stateとは何ですか？',
    answer: 'コンポーネントが持つ変化するデータです。入力内容、開閉状態、選択中の項目などを保存します。',
    example: 'const [count, setCount] = useState(0);'
  },
  {
    id: 4,
    category: 'React',
    term: 'useEffect',
    question: 'useEffectはどんな時に使いますか？',
    answer: '画面表示後の処理に使います。API通信、イベント登録、タイトル変更など、描画の外側にある処理を扱います。',
    example: 'useEffect(() => { document.title = term; }, [term]);'
  },
  {
    id: 5,
    category: 'React',
    term: '仮想DOM',
    question: '仮想DOMとは何ですか？',
    answer: '画面構造をJavaScript上で表したものです。Reactは変更点を見つけて、必要な部分だけ実DOMに反映します。',
    example: '状態が変わる -> 差分計算 -> 必要なDOMだけ更新'
  },
  {
    id: 6,
    category: 'JavaScript',
    term: '変数',
    question: 'let、const、varの違いは？',
    answer: 'constは再代入できない変数、letは再代入できる変数です。varは古い書き方でスコープが分かりにくいため、基本はconstとletを使います。',
    example: 'const name = "Aki"; let score = 0;'
  },
  {
    id: 7,
    category: 'JavaScript',
    term: '関数',
    question: '関数とは何ですか？',
    answer: '処理に名前をつけて再利用できるようにしたものです。入力を受け取り、結果を返すことができます。',
    example: 'const add = (a, b) => a + b;'
  },
  {
    id: 8,
    category: 'JavaScript',
    term: '配列',
    question: '配列は何を表しますか？',
    answer: '複数の値を順番にまとめたデータです。map、filter、findなどで加工や検索ができます。',
    example: '["React", "Ruby", "CSS"].map(skill => skill)'
  },
  {
    id: 9,
    category: 'JavaScript',
    term: 'Promise',
    question: 'Promiseとは何ですか？',
    answer: '非同期処理の成功または失敗を表すオブジェクトです。API通信など、結果が後から返る処理で使います。',
    example: 'fetch("/api/cards").then(res => res.json())'
  },
  {
    id: 10,
    category: 'JavaScript',
    term: 'async / await',
    question: 'async / awaitは何を読みやすくしますか？',
    answer: 'Promiseを使った非同期処理を、上から順に読むような形で書けるようにします。',
    example: 'const data = await response.json();'
  },
  {
    id: 11,
    category: 'Ruby',
    term: 'オブジェクト',
    question: 'Rubyで「すべてがオブジェクト」とは？',
    answer: '文字列、数値、配列など多くの値がメソッドを持つ対象として扱える、という意味です。',
    example: '"hello".upcase'
  },
  {
    id: 12,
    category: 'Ruby',
    term: 'メソッド',
    question: 'Rubyのメソッドとは何ですか？',
    answer: 'オブジェクトに対して呼び出す処理です。自分で定義することも、標準のメソッドを使うこともできます。',
    example: 'def greet(name); "Hello, #{name}"; end'
  },
  {
    id: 13,
    category: 'Ruby',
    term: 'ブロック',
    question: 'Rubyのブロックは何に使いますか？',
    answer: 'メソッドに処理のかたまりを渡すために使います。eachやmapでよく使われます。',
    example: '[1, 2, 3].map { |n| n * 2 }'
  },
  {
    id: 14,
    category: 'Ruby',
    term: 'シンボル',
    question: 'Rubyのシンボルとは何ですか？',
    answer: '名前を表す軽量なオブジェクトです。ハッシュのキーや設定値としてよく使います。',
    example: '{ name: "Yuki", role: :admin }'
  },
  {
    id: 15,
    category: 'Ruby on Rails',
    term: 'MVC',
    question: 'RailsのMVCとは何ですか？',
    answer: 'Model、View、Controllerに役割を分ける設計です。データ、画面、リクエスト処理を整理できます。',
    example: 'Userモデル、users/indexビュー、UsersController'
  },
  {
    id: 16,
    category: 'Ruby on Rails',
    term: 'ルーティング',
    question: 'Railsのルーティングは何を決めますか？',
    answer: 'URLとコントローラーのアクションの対応関係を決めます。',
    example: 'get "/users", to: "users#index"'
  },
  {
    id: 17,
    category: 'Ruby on Rails',
    term: 'Active Record',
    question: 'Active Recordの役割は？',
    answer: 'Rubyのクラスを通してデータベースを扱う仕組みです。SQLを直接書かずに検索、保存、更新ができます。',
    example: 'User.where(active: true)'
  },
  {
    id: 18,
    category: 'Ruby on Rails',
    term: 'マイグレーション',
    question: 'マイグレーションとは何ですか？',
    answer: 'データベースのテーブルやカラムの変更履歴をコードで管理する仕組みです。',
    example: 'rails generate migration AddNameToUsers name:string'
  },
  {
    id: 19,
    category: 'HTML',
    term: 'セマンティックHTML',
    question: 'セマンティックHTMLとは？',
    answer: '意味に合ったHTMLタグを使うことです。header、main、article、navなどを適切に使うと読みやすく、検索やアクセシビリティにも有利です。',
    example: '<main><article>記事本文</article></main>'
  },
  {
    id: 20,
    category: 'HTML',
    term: 'フォーム',
    question: 'HTMLフォームは何に使いますか？',
    answer: 'ユーザーから入力を受け取るために使います。input、textarea、select、buttonなどを組み合わせます。',
    example: '<input type="email" name="email" />'
  },
  {
    id: 21,
    category: 'CSS',
    term: 'Flexbox',
    question: 'Flexboxはどんなレイアウトに向いていますか？',
    answer: '横並びや縦並びの配置、中央寄せ、余白の調整に向いています。一次元レイアウトに強いです。',
    example: 'display: flex; align-items: center; gap: 12px;'
  },
  {
    id: 22,
    category: 'CSS',
    term: 'Grid',
    question: 'CSS Gridはどんな時に便利ですか？',
    answer: '行と列を使った二次元レイアウトに便利です。カード一覧やダッシュボードなどで力を発揮します。',
    example: 'grid-template-columns: repeat(3, 1fr);'
  },
  {
    id: 23,
    category: 'CSS',
    term: 'レスポンシブ',
    question: 'レスポンシブデザインとは？',
    answer: 'スマホ、タブレット、PCなど画面幅に応じて見やすくレイアウトを変える設計です。',
    example: '@media (max-width: 720px) { .layout { grid-template-columns: 1fr; } }'
  },
  {
    id: 24,
    category: 'CSS',
    term: '詳細度',
    question: 'CSSの詳細度とは何ですか？',
    answer: 'どのスタイルが優先されるかを決める強さです。id、class、タグ、記述順などが関係します。',
    example: '.card .title は title より強い'
  },
  {
    id: 25,
    category: 'IT基礎',
    term: 'API',
    question: 'APIとは何ですか？',
    answer: 'アプリ同士が機能やデータをやり取りするための窓口です。天気情報、決済、ログインなどでよく使われます。',
    example: 'フロントエンド -> API -> データベース'
  },
  {
    id: 26,
    category: 'IT基礎',
    term: 'HTTP',
    question: 'HTTPとは何ですか？',
    answer: 'Webブラウザとサーバーが通信するためのルールです。GET、POST、PUT、DELETEなどのメソッドがあります。',
    example: 'GET /articles は記事一覧を取得するリクエスト'
  },
  {
    id: 27,
    category: 'IT基礎',
    term: 'CRUD',
    question: 'CRUDとは何ですか？',
    answer: 'Create、Read、Update、Deleteの略です。データを作る、読む、更新する、削除するという基本操作を表します。',
    example: '投稿作成、投稿一覧、投稿編集、投稿削除'
  },
  {
    id: 28,
    category: 'IT基礎',
    term: 'データベース',
    question: 'データベースは何のために使いますか？',
    answer: 'ユーザー情報、投稿、商品、注文など、アプリのデータを整理して保存するために使います。',
    example: 'usersテーブル、postsテーブル'
  },
  {
    id: 29,
    category: 'IT基礎',
    term: 'SQL',
    question: 'SQLとは何ですか？',
    answer: 'データベースを操作するための言語です。検索、追加、更新、削除などを行います。',
    example: 'SELECT * FROM users WHERE active = true;'
  },
  {
    id: 30,
    category: 'IT基礎',
    term: 'Git',
    question: 'Gitは何を管理しますか？',
    answer: 'コードの変更履歴を管理します。過去の状態を確認したり、ブランチを使って作業を分けたりできます。',
    example: 'git add . && git commit -m "Add cards"'
  },
  {
    id: 31,
    category: 'IT基礎',
    term: 'GitHub',
    question: 'GitHubはGitとどう違いますか？',
    answer: 'Gitのリポジトリをオンラインで共有、レビュー、管理するサービスです。チーム開発やポートフォリオ公開に使えます。',
    example: 'Pull Requestで変更をレビューする'
  },
  {
    id: 32,
    category: 'IT基礎',
    term: '認証と認可',
    question: '認証と認可の違いは？',
    answer: '認証は「誰か」を確認すること、認可は「何をしてよいか」を判断することです。',
    example: 'ログインが認証、管理画面に入れるかが認可'
  },
  {
    id: 33,
    category: 'IT基礎',
    term: 'バリデーション',
    question: 'バリデーションとは？',
    answer: '入力値がルールに合っているか確認することです。空欄、文字数、メール形式などをチェックします。',
    example: 'メールアドレスが正しい形式か確認する'
  },
  {
    id: 34,
    category: 'AI・開発',
    term: 'LLM',
    question: 'LLMとは何ですか？',
    answer: 'Large Language Modelの略で、大量の文章から学習した言語モデルです。文章作成、要約、コード補助などに使われます。',
    example: 'ChatGPTのような対話型AI'
  },
  {
    id: 35,
    category: 'AI・開発',
    term: 'プロンプト',
    question: 'プロンプトとは何ですか？',
    answer: 'AIに渡す指示や質問のことです。目的、条件、出力形式を具体的にすると結果が安定しやすくなります。',
    example: 'React初心者向けに、箇条書きで説明して'
  },
  {
    id: 36,
    category: 'AI・開発',
    term: 'トークン',
    question: 'AI文脈でのトークンとは？',
    answer: 'AIが文章を処理するための単位です。文字や単語の一部として分割され、入力や出力の長さに関係します。',
    example: '長い文章ほど多くのトークンを使う'
  },
  {
    id: 37,
    category: 'AI・開発',
    term: 'RAG',
    question: 'RAGとは何ですか？',
    answer: 'Retrieval-Augmented Generationの略です。外部資料を検索して、その内容をもとにAIが回答する仕組みです。',
    example: '社内ドキュメントを検索してAIが回答する'
  },
  {
    id: 38,
    category: 'AI・開発',
    term: 'テスト',
    question: 'ソフトウェアテストはなぜ必要ですか？',
    answer: '変更によるバグを見つけ、期待通りに動くことを確認するためです。安心して改善を続ける土台になります。',
    example: '入力したらエラーが表示されるかを確認する'
  },
  {
    id: 39,
    category: 'AI・開発',
    term: 'デプロイ',
    question: 'デプロイとは何ですか？',
    answer: '作ったアプリをサーバーやクラウドに反映して、ユーザーが使える状態にすることです。',
    example: 'Vercel、Render、Fly.ioなどに公開する'
  },
  {
    id: 40,
    category: 'AI・開発',
    term: '環境変数',
    question: '環境変数は何に使いますか？',
    answer: 'APIキーやデータベースURLなど、環境ごとに変わる設定や秘密情報をコードの外に置くために使います。',
    example: 'OPENAI_API_KEY=...'
  },
  {
    id: 41,
    category: 'AI現場',
    term: 'MLOps',
    question: 'MLOpsとは何ですか？',
    answer: '機械学習モデルを作って終わりにせず、継続的に学習、評価、デプロイ、監視するための開発運用の考え方です。',
    example: '学習パイプライン -> モデル登録 -> API化 -> 監視'
  },
  {
    id: 42,
    category: 'AI現場',
    term: 'モデル評価',
    question: 'AI開発でモデル評価はなぜ重要ですか？',
    answer: 'モデルが期待した品質で動くかを数値やテストケースで確認するためです。精度だけでなく、安全性、速度、コストも見ます。',
    example: 'accuracy、F1、レイテンシ、幻覚率を確認する'
  },
  {
    id: 43,
    category: 'AI現場',
    term: 'ハルシネーション',
    question: 'AIのハルシネーションとは何ですか？',
    answer: 'AIがもっともらしいが事実ではない内容を生成することです。RAG、引用、評価、ガードレールで減らします。',
    example: '存在しない仕様やURLを断定してしまう'
  },
  {
    id: 44,
    category: 'AI現場',
    term: '埋め込み',
    question: 'Embeddingとは何ですか？',
    answer: '文章や画像などを数値ベクトルに変換したものです。意味が近いデータを検索する時によく使います。',
    example: '「Rails」と「Webフレームワーク」は近いベクトルになる'
  },
  {
    id: 45,
    category: 'AI現場',
    term: 'ベクトルデータベース',
    question: 'ベクトルデータベースは何に使いますか？',
    answer: '埋め込みベクトルを保存し、意味が近い文書やデータを高速に検索するために使います。',
    example: '質問に近い社内文書を検索してRAGに渡す'
  },
  {
    id: 46,
    category: 'AI現場',
    term: 'ファインチューニング',
    question: 'ファインチューニングとは何ですか？',
    answer: '既存モデルを特定のタスクや文体に合わせて追加学習することです。知識追加よりも出力形式や振る舞いの調整に向いています。',
    example: '問い合わせ分類用のモデルに調整する'
  },
  {
    id: 47,
    category: 'AI現場',
    term: '推論',
    question: 'AI文脈での推論とは何ですか？',
    answer: '学習済みモデルに入力を渡して、予測や回答を生成する処理です。本番アプリでは推論速度とコストが重要になります。',
    example: 'ユーザーの質問 -> モデル推論 -> 回答'
  },
  {
    id: 48,
    category: 'AI現場',
    term: 'レイテンシ',
    question: 'レイテンシとは何ですか？',
    answer: 'リクエストを送ってから応答が返るまでの遅延時間です。AIアプリではモデル推論、検索、ネットワークが影響します。',
    example: '回答まで3秒かかる、など'
  },
  {
    id: 49,
    category: 'AI現場',
    term: 'ガードレール',
    question: 'AIアプリのガードレールとは？',
    answer: '不適切な入力や出力、機密情報の漏えい、危険な操作を防ぐための制御です。',
    example: '禁止トピック検出、PIIマスキング、出力チェック'
  },
  {
    id: 50,
    category: 'AI現場',
    term: 'Human in the Loop',
    question: 'Human in the Loopとは何ですか？',
    answer: 'AIの判断や出力に人間の確認を入れる設計です。高リスクな判断や品質保証が必要な業務で使われます。',
    example: 'AIが下書きし、人間が承認して送信する'
  },
  {
    id: 51,
    category: 'Python',
    term: 'Python',
    question: 'AIエンジニアがPythonを覚える理由は？',
    answer: '機械学習、データ分析、API開発のライブラリが豊富で、AI開発の現場で標準的に使われるためです。',
    example: 'pandas、NumPy、scikit-learn、PyTorch'
  },
  {
    id: 52,
    category: 'Python',
    term: '仮想環境',
    question: 'Pythonの仮想環境は何のために使いますか？',
    answer: 'プロジェクトごとにライブラリのバージョンを分けて管理するために使います。',
    example: 'python -m venv .venv'
  },
  {
    id: 53,
    category: 'Python',
    term: 'pandas',
    question: 'pandasは何に使いますか？',
    answer: '表形式データの読み込み、加工、集計、分析に使うPythonライブラリです。',
    example: 'df = pandas.read_csv("data.csv")'
  },
  {
    id: 54,
    category: 'Python',
    term: 'NumPy',
    question: 'NumPyは何が得意ですか？',
    answer: '数値計算や配列処理が得意なライブラリです。機械学習ライブラリの土台としてもよく使われます。',
    example: 'np.array([1, 2, 3]).mean()'
  },
  {
    id: 55,
    category: 'Python',
    term: 'FastAPI',
    question: 'FastAPIはどんな時に使いますか？',
    answer: 'Pythonで高速なAPIサーバーを作る時に使います。AIモデルをAPIとして公開する用途と相性が良いです。',
    example: '@app.post("/predict")'
  },
  {
    id: 56,
    category: 'Python',
    term: 'Jupyter Notebook',
    question: 'Jupyter Notebookは何に向いていますか？',
    answer: 'コード、実行結果、メモを同じ画面で扱えるため、データ分析や実験の記録に向いています。',
    example: '分析の仮説、コード、グラフを順番に残す'
  },
  {
    id: 57,
    category: '他言語',
    term: 'TypeScript',
    question: 'TypeScriptはなぜ現場でよく使われますか？',
    answer: 'JavaScriptに型を追加し、バグを早めに見つけやすくするためです。ReactやNode.js開発で特に重要です。',
    example: 'type User = { id: number; name: string }'
  },
  {
    id: 58,
    category: '他言語',
    term: 'Go',
    question: 'Goはどんな領域で使われますか？',
    answer: '高速なAPI、CLI、インフラ系ツール、マイクロサービスでよく使われます。シンプルで並行処理に強い言語です。',
    example: 'DockerやKubernetes周辺でもGoが多い'
  },
  {
    id: 59,
    category: '他言語',
    term: 'Java',
    question: 'Javaを知っておくメリットは？',
    answer: '大規模な業務システムやAndroid、サーバーサイドで長く使われているため、企業開発の文脈を理解しやすくなります。',
    example: 'Spring BootでWeb APIを作る'
  },
  {
    id: 60,
    category: '他言語',
    term: 'Shell',
    question: 'Shellコマンドはなぜ大事ですか？',
    answer: 'ファイル操作、ログ確認、環境構築、デプロイ作業で必ず使うためです。現場ではターミナル操作の基礎体力になります。',
    example: 'cd、ls、grep、cat、chmod、curl'
  },
  {
    id: 61,
    category: 'DB・データ',
    term: '正規化',
    question: 'データベースの正規化とは？',
    answer: 'データの重複や不整合を減らすために、テーブルを適切に分ける設計です。',
    example: 'usersテーブルとordersテーブルを分ける'
  },
  {
    id: 62,
    category: 'DB・データ',
    term: 'インデックス',
    question: 'DBのインデックスは何に使いますか？',
    answer: '検索を速くするための仕組みです。ただし増やしすぎると書き込みや容量に影響します。',
    example: 'emailカラムにindexを貼って検索を高速化する'
  },
  {
    id: 63,
    category: 'DB・データ',
    term: 'N+1問題',
    question: 'N+1問題とは何ですか？',
    answer: '一覧取得時に関連データのSQLが大量に発行され、処理が遅くなる問題です。Railsでもよく出ます。',
    example: 'User一覧の各行でpostsを毎回取得してしまう'
  },
  {
    id: 64,
    category: 'DB・データ',
    term: 'ETL',
    question: 'ETLとは何ですか？',
    answer: 'Extract、Transform、Loadの略で、データを抽出し、加工し、保存先に投入する流れです。',
    example: 'CSV取得 -> 欠損補完 -> DWHへ保存'
  },
  {
    id: 65,
    category: 'DB・データ',
    term: 'データウェアハウス',
    question: 'DWHとは何ですか？',
    answer: '分析用に大量のデータを集めて保存する基盤です。業務DBとは目的が異なり、集計や分析に向いています。',
    example: 'BigQuery、Snowflake、Redshift'
  },
  {
    id: 66,
    category: 'クラウド・運用',
    term: 'Docker',
    question: 'Dockerは何のために使いますか？',
    answer: 'アプリと実行環境をコンテナとしてまとめ、どの環境でも同じように動かしやすくするために使います。',
    example: 'docker compose up'
  },
  {
    id: 67,
    category: 'クラウド・運用',
    term: 'CI/CD',
    question: 'CI/CDとは何ですか？',
    answer: 'テスト、ビルド、デプロイを自動化して、変更を安全に素早く届ける仕組みです。',
    example: 'GitHub Actionsでテスト後に自動デプロイ'
  },
  {
    id: 68,
    category: 'クラウド・運用',
    term: 'クラウド',
    question: 'クラウドを使う理由は？',
    answer: 'サーバー、DB、ストレージ、AIサービスなどを必要な分だけ使えるため、開発と運用を始めやすくできます。',
    example: 'AWS、Google Cloud、Azure'
  },
  {
    id: 69,
    category: 'クラウド・運用',
    term: 'ログ',
    question: 'ログは何のために見ますか？',
    answer: 'アプリの動作、エラー、ユーザー操作、外部APIの失敗などを調べるために見ます。',
    example: '500エラーの原因をログから追う'
  },
  {
    id: 70,
    category: 'クラウド・運用',
    term: '監視',
    question: 'システム監視では何を見ますか？',
    answer: 'エラー率、応答時間、CPU、メモリ、API使用量、モデル品質などを継続的に確認します。',
    example: 'アラートで障害に早く気づく'
  },
  {
    id: 71,
    category: 'セキュリティ',
    term: 'APIキー',
    question: 'APIキーを扱う時の注意点は？',
    answer: 'コードやGitHubに直接書かず、環境変数や秘密情報管理サービスで扱います。漏えいしたらすぐ無効化します。',
    example: '.envを.gitignoreに入れる'
  },
  {
    id: 72,
    category: 'セキュリティ',
    term: 'PII',
    question: 'PIIとは何ですか？',
    answer: '個人を特定できる情報のことです。名前、住所、メール、電話番号、社員番号などが該当します。',
    example: 'AIに渡す前に個人情報をマスクする'
  },
  {
    id: 73,
    category: 'セキュリティ',
    term: 'XSS',
    question: 'XSSとは何ですか？',
    answer: '悪意あるスクリプトをWebページに埋め込まれる攻撃です。入力値の扱いやエスケープが重要です。',
    example: '<script>...</script>をそのまま表示しない'
  },
  {
    id: 74,
    category: 'セキュリティ',
    term: 'SQLインジェクション',
    question: 'SQLインジェクションとは？',
    answer: '入力値を悪用して意図しないSQLを実行させる攻撃です。プレースホルダやORMを適切に使って防ぎます。',
    example: 'where("email = ?", params[:email])'
  },
  {
    id: 75,
    category: 'ML基礎',
    term: '教師あり学習',
    question: '教師あり学習とは何ですか？',
    answer: '入力データと正解ラベルの組を使って学習する方法です。分類や回帰で使われます。',
    example: '画像が猫か犬かを分類する'
  },
  {
    id: 76,
    category: 'ML基礎',
    term: '過学習',
    question: '過学習とは何ですか？',
    answer: '学習データに合わせすぎて、新しいデータへの性能が下がる状態です。',
    example: '訓練精度は高いがテスト精度が低い'
  },
  {
    id: 77,
    category: 'ML基礎',
    term: '特徴量',
    question: '特徴量とは何ですか？',
    answer: 'モデルに入力する説明変数です。売上予測なら曜日、価格、広告費などが特徴量になります。',
    example: '年齢、購入回数、閲覧時間を特徴量にする'
  },
  {
    id: 78,
    category: 'ML基礎',
    term: '分類と回帰',
    question: '分類と回帰の違いは？',
    answer: '分類はカテゴリを予測し、回帰は数値を予測します。',
    example: '迷惑メール判定は分類、家賃予測は回帰'
  },
  {
    id: 79,
    category: '現場スキル',
    term: '要件定義',
    question: '要件定義では何を決めますか？',
    answer: '誰のどんな課題を、どの範囲で、どの品質で解決するかを決めます。AI開発でも業務理解がとても重要です。',
    example: '回答精度、対象ユーザー、禁止事項、運用方法を決める'
  },
  {
    id: 80,
    category: '現場スキル',
    term: 'コードレビュー',
    question: 'コードレビューの目的は？',
    answer: 'バグ、設計、読みやすさ、保守性、セキュリティをチームで確認することです。学習にも非常に役立ちます。',
    example: 'Pull Requestにコメントして改善する'
  },
  {
    id: 81,
    category: 'Web基礎',
    term: 'DNS',
    question: 'DNSとは何ですか？',
    answer: 'ドメイン名をIPアドレスに変換する仕組みです。ブラウザでURLを開く時、裏側で名前解決が行われます。',
    example: 'example.com -> 93.184.216.34'
  },
  {
    id: 82,
    category: 'Web基礎',
    term: 'HTTPS',
    question: 'HTTPSはHTTPと何が違いますか？',
    answer: '通信が暗号化され、盗聴や改ざんを防ぎやすくなります。ログインや決済だけでなく、通常のWebサイトでも基本です。',
    example: 'https://example.com'
  },
  {
    id: 83,
    category: 'Web基礎',
    term: 'Cookie',
    question: 'Cookieは何に使われますか？',
    answer: 'ブラウザに小さな情報を保存する仕組みです。ログイン状態、設定、トラッキングなどに使われます。',
    example: 'session_idをCookieに保存する'
  },
  {
    id: 84,
    category: 'Web基礎',
    term: 'CORS',
    question: 'CORSとは何ですか？',
    answer: '異なるオリジン間でブラウザからAPIを呼ぶ時の制限と許可の仕組みです。フロントエンド開発でよく詰まります。',
    example: 'localhost:3000からapi.example.comを呼ぶ'
  },
  {
    id: 85,
    category: 'Web基礎',
    term: 'キャッシュ',
    question: 'Webのキャッシュは何のためにありますか？',
    answer: '一度取得したデータやファイルを保存し、次回以降の表示を速くするためです。古い内容が表示される原因にもなります。',
    example: '画像、CSS、APIレスポンスをキャッシュする'
  },
  {
    id: 86,
    category: 'API設計',
    term: 'REST',
    question: 'REST APIとは何ですか？',
    answer: 'URLとHTTPメソッドを使ってリソースを操作するAPI設計の考え方です。',
    example: 'GET /users、POST /users、DELETE /users/1'
  },
  {
    id: 87,
    category: 'API設計',
    term: 'JSON',
    question: 'JSONは何に使いますか？',
    answer: 'データをテキスト形式で表す記法です。Web APIのリクエストやレスポンスでよく使われます。',
    example: '{ "name": "Aki", "role": "engineer" }'
  },
  {
    id: 88,
    category: 'API設計',
    term: 'ステータスコード',
    question: 'HTTPステータスコードは何を表しますか？',
    answer: 'リクエスト結果を表す番号です。成功、作成、権限エラー、未検出、サーバーエラーなどを伝えます。',
    example: '200 OK、201 Created、401、404、500'
  },
  {
    id: 89,
    category: 'API設計',
    term: '冪等性',
    question: '冪等性とは何ですか？',
    answer: '同じ操作を何度行っても結果が同じになる性質です。API設計や再試行処理で重要です。',
    example: 'DELETE /users/1を複数回呼んでも削除済みのまま'
  },
  {
    id: 90,
    category: 'API設計',
    term: 'GraphQL',
    question: 'GraphQLとは何ですか？',
    answer: 'クライアントが必要なデータの形を指定して取得できるAPIの仕組みです。過不足の少ない取得がしやすくなります。',
    example: 'user { id name posts { title } }'
  },
  {
    id: 91,
    category: 'インフラ',
    term: 'ロードバランサ',
    question: 'ロードバランサは何をしますか？',
    answer: '複数のサーバーにアクセスを振り分け、負荷分散や障害時の切り替えを行います。',
    example: 'WebサーバーAとBにリクエストを分散する'
  },
  {
    id: 92,
    category: 'インフラ',
    term: 'スケーリング',
    question: 'スケーリングとは何ですか？',
    answer: 'アクセス増加に対応するため、サーバーの性能や台数を増やすことです。',
    example: 'CPUを増やす垂直スケール、台数を増やす水平スケール'
  },
  {
    id: 93,
    category: 'インフラ',
    term: 'Kubernetes',
    question: 'Kubernetesは何に使いますか？',
    answer: 'コンテナ化されたアプリを複数サーバー上で管理、配置、復旧、スケールするための基盤です。',
    example: 'Pod、Deployment、Service'
  },
  {
    id: 94,
    category: 'インフラ',
    term: 'IaC',
    question: 'IaCとは何ですか？',
    answer: 'Infrastructure as Codeの略で、サーバーやネットワークなどのインフラ設定をコードで管理する考え方です。',
    example: 'TerraformでAWSリソースを定義する'
  },
  {
    id: 95,
    category: 'インフラ',
    term: 'CDN',
    question: 'CDNは何のために使いますか？',
    answer: '画像、CSS、JavaScriptなどをユーザーに近いサーバーから配信し、表示を速くするために使います。',
    example: 'Cloudflare、CloudFront'
  },
  {
    id: 96,
    category: '生成AI実装',
    term: 'Function Calling',
    question: 'Function Callingとは何ですか？',
    answer: 'AIが必要に応じて外部関数やツールを呼び出すための仕組みです。DB検索や予約処理などと連携できます。',
    example: '天気を聞かれたらgetWeather関数を呼ぶ'
  },
  {
    id: 97,
    category: '生成AI実装',
    term: 'エージェント',
    question: 'AIエージェントとは何ですか？',
    answer: '目標に向かって、計画、ツール利用、観察、修正を繰り返すAIシステムです。',
    example: '調査、コード修正、テスト実行を順に行う'
  },
  {
    id: 98,
    category: '生成AI実装',
    term: 'コンテキストウィンドウ',
    question: 'コンテキストウィンドウとは？',
    answer: 'AIが一度に参照できる入力と会話履歴の範囲です。長い資料では要約や検索設計が重要になります。',
    example: '長文PDFを分割してRAGで参照する'
  },
  {
    id: 99,
    category: '生成AI実装',
    term: '温度',
    question: 'AI生成での温度とは何ですか？',
    answer: '出力のランダムさを調整する値です。低いほど安定し、高いほど多様な表現になりやすいです。',
    example: '分類は低温、アイデア出しは少し高温'
  },
  {
    id: 100,
    category: '生成AI実装',
    term: 'ストリーミング',
    question: 'AIアプリのストリーミングとは？',
    answer: '回答をまとめて待たず、生成された部分から順に表示する方式です。体感速度が良くなります。',
    example: 'チャットの回答が少しずつ表示される'
  },
  {
    id: 101,
    category: 'データ分析',
    term: '欠損値',
    question: '欠損値とは何ですか？',
    answer: 'データの一部が空欄や未取得になっている状態です。分析前に補完、削除、別カテゴリ化などを検討します。',
    example: '年齢が空欄の行をどう扱うか決める'
  },
  {
    id: 102,
    category: 'データ分析',
    term: '外れ値',
    question: '外れ値とは何ですか？',
    answer: '他のデータから大きく離れた値です。入力ミスの場合もあれば、重要な異常検知の手がかりの場合もあります。',
    example: '通常1000円前後の購入額に100万円が混ざる'
  },
  {
    id: 103,
    category: 'データ分析',
    term: '可視化',
    question: 'データ可視化はなぜ重要ですか？',
    answer: '数字だけでは見えにくい傾向、偏り、異常、比較を把握しやすくするためです。',
    example: '棒グラフ、折れ線グラフ、散布図'
  },
  {
    id: 104,
    category: 'データ分析',
    term: 'A/Bテスト',
    question: 'A/Bテストとは何ですか？',
    answer: '複数の施策を比較して、どちらがより良い結果を出すかを検証する方法です。',
    example: 'ボタン文言AとBでクリック率を比較する'
  },
  {
    id: 105,
    category: 'データ分析',
    term: 'KPI',
    question: 'KPIとは何ですか？',
    answer: '目標達成に向けた重要な指標です。AI導入でも正解率だけでなく業務改善の指標を置くことが大事です。',
    example: '問い合わせ対応時間、自己解決率、解約率'
  },
  {
    id: 106,
    category: 'チーム開発',
    term: 'Issue',
    question: 'Issueは何に使いますか？',
    answer: 'バグ、改善、タスク、調査事項を記録し、担当者や進捗を管理するために使います。',
    example: 'GitHub Issues、Linear、Jira'
  },
  {
    id: 107,
    category: 'チーム開発',
    term: 'Pull Request',
    question: 'Pull Requestとは何ですか？',
    answer: 'コード変更をレビューしてもらい、メインブランチへ取り込むための提案です。',
    example: 'PRを出してCIとレビューを通す'
  },
  {
    id: 108,
    category: 'チーム開発',
    term: 'ブランチ戦略',
    question: 'ブランチ戦略とは何ですか？',
    answer: '複数人で安全に開発するため、ブランチの切り方やマージ方法を決めるルールです。',
    example: 'main、develop、feature/login'
  },
  {
    id: 109,
    category: 'チーム開発',
    term: 'アジャイル',
    question: 'アジャイル開発とは？',
    answer: '短いサイクルで計画、実装、確認、改善を繰り返す開発の進め方です。',
    example: 'スプリントごとに機能を作って振り返る'
  },
  {
    id: 110,
    category: 'チーム開発',
    term: '技術的負債',
    question: '技術的負債とは何ですか？',
    answer: '短期的な都合で残した設計やコードの問題が、後から開発速度や品質を下げる状態です。',
    example: '重複コード、テスト不足、古い依存関係'
  },
  {
    id: 111,
    category: '設計',
    term: '責務分離',
    question: '責務分離とは何ですか？',
    answer: 'ひとつの部品やクラスに多くの役割を持たせず、役割ごとに分ける設計です。変更に強いコードになります。',
    example: '画面表示、API通信、データ整形を分ける'
  },
  {
    id: 112,
    category: '設計',
    term: '疎結合',
    question: '疎結合とは何ですか？',
    answer: '部品同士の依存を少なくし、変更の影響を小さくする設計です。',
    example: '直接DBに依存せずRepositoryを通す'
  },
  {
    id: 113,
    category: '設計',
    term: 'リファクタリング',
    question: 'リファクタリングとは何ですか？',
    answer: '外から見た動作を変えずに、内部のコードを読みやすく保守しやすく改善することです。',
    example: '重複処理を関数にまとめる'
  },
  {
    id: 114,
    category: '設計',
    term: '依存性注入',
    question: '依存性注入とは何ですか？',
    answer: '必要な依存オブジェクトを内部で直接作らず、外から渡す設計です。テストしやすくなります。',
    example: 'Mailerをクラスの引数として渡す'
  },
  {
    id: 115,
    category: '設計',
    term: 'キャッシュ戦略',
    question: 'キャッシュ戦略では何を考えますか？',
    answer: '何を、どこに、どれくらい保存し、いつ無効化するかを考えます。速度と正確性のバランスが重要です。',
    example: 'ユーザー一覧を5分だけキャッシュする'
  },
  {
    id: 116,
    category: '品質保証',
    term: '単体テスト',
    question: '単体テストとは何ですか？',
    answer: '関数やクラスなど小さな単位が期待通り動くか確認するテストです。',
    example: 'calculateTotalが正しい合計を返すか確認する'
  },
  {
    id: 117,
    category: '品質保証',
    term: '結合テスト',
    question: '結合テストとは何ですか？',
    answer: '複数の部品を組み合わせた時に正しく動くか確認するテストです。',
    example: 'フォーム送信からDB保存まで確認する'
  },
  {
    id: 118,
    category: '品質保証',
    term: 'E2Eテスト',
    question: 'E2Eテストとは何ですか？',
    answer: 'ユーザー操作に近い形で、アプリ全体の流れが動くか確認するテストです。',
    example: 'ログインして商品を購入する流れを自動確認する'
  },
  {
    id: 119,
    category: '品質保証',
    term: 'モック',
    question: 'テストで使うモックとは？',
    answer: '外部APIやDBなどを本物の代わりに置き換えるものです。テストを速く安定させます。',
    example: '決済APIの成功レスポンスをモックする'
  },
  {
    id: 120,
    category: '品質保証',
    term: '回帰テスト',
    question: '回帰テストとは何ですか？',
    answer: '修正や機能追加によって、以前動いていた機能が壊れていないか確認するテストです。',
    example: 'ログイン修正後に会員登録やパスワード再設定も確認する'
  }
];

const expansionSections = [
  {
    category: 'React実践',
    focus: 'Reactアプリを読みやすく、速く、保守しやすく作るための考え方です。',
    terms: 'useMemo,useCallback,memo,カスタムHook,Context API,Reducer,Controlled Component,Uncontrolled Component,Error Boundary,Suspense,フォーム状態管理,コンポーネント分割,children props,条件付きレンダリング,リストのkey,イベントハンドラ,状態のリフトアップ,派生state,レンダリング最適化,アクセシブルReact'.split(',')
  },
  {
    category: 'JavaScript実践',
    focus: '実務でJavaScriptを書く時に頻出する文法、非同期、データ処理の基礎です。',
    terms: '分割代入,スプレッド構文,レスト引数,テンプレートリテラル,Optional Chaining,Null合体演算子,map,filter,reduce,find,someとevery,Set,Map,Date,正規表現,try/catch,モジュール,イベントループ,クロージャ,デバウンス,スロットリング'.split(',')
  },
  {
    category: 'Rails実践',
    focus: 'RailsでWebアプリを作る時に理解しておきたい基本機能と現場の論点です。',
    terms: 'Active Record関連,バリデーション,コールバック,Strong Parameters,RESTfulルーティング,resources,partial,helper,layout,session,flash,Action Mailer,Active Job,enum,scope,seed,credentials,concern,ポリモーフィック関連,Rails console'.split(',')
  },
  {
    category: 'Python実践',
    focus: 'AI開発やデータ処理でPythonを安全に使うための基礎技術です。',
    terms: 'リスト内包表記,辞書,タプル,例外処理,with文,型ヒント,dataclass,pytest,pip,requirements.txt,pyproject.toml,venv,関数分割,lambda,ジェネレータ,イテレータ,logging,pathlib,requests,JSON処理'.split(',')
  },
  {
    category: 'データ分析実践',
    focus: 'データを読み、整え、比較し、意思決定につなげるための分析の基本です。',
    terms: '平均値,中央値,分散,標準偏差,相関,ヒストグラム,散布図,クロス集計,ピボットテーブル,前処理,重複削除,欠損補完,カテゴリ変数,時系列分析,移動平均,サンプリング,データリーク,訓練データ,検証データ,テストデータ'.split(',')
  },
  {
    category: 'ML応用',
    focus: '機械学習モデルを作り、評価し、改善する時に使う考え方です。',
    terms: '教師なし学習,クラスタリング,次元削減,交差検証,混同行列,適合率,再現率,F1スコア,ROC曲線,ハイパーパラメータ,特徴量エンジニアリング,正則化,勾配降下法,ニューラルネットワーク,損失関数,バッチサイズ,エポック,転移学習,モデルドリフト,説明可能AI'.split(',')
  },
  {
    category: '生成AI実装',
    focus: '生成AIアプリを実装、評価、運用する時に必要な実践知識です。',
    terms: 'システムプロンプト,Few-shot,JSON出力,構造化出力,ツール呼び出し,検索クエリ生成,チャンク分割,リランキング,引用表示,プロンプト評価,回答評価,安全性評価,コスト管理,レート制限,キャッシュ利用,会話履歴管理,メモリ設計,マルチモーダル,音声入力,画像入力'.split(',')
  },
  {
    category: 'セキュリティ実践',
    focus: 'WebアプリとAIアプリを安全に作るための基本的な防御観点です。',
    terms: 'CSRF,クリックジャッキング,パスワードハッシュ化,多要素認証,セッション固定攻撃,権限チェック,最小権限,秘密情報管理,入力サニタイズ,出力エスケープ,CSP,依存関係スキャン,脆弱性対応,監査ログ,個人情報マスキング,データ暗号化,バックアップ,リカバリ,ゼロトラスト,セキュリティレビュー'.split(',')
  },
  {
    category: 'クラウドAWS',
    focus: 'クラウドでアプリを公開、保存、監視、拡張する時に使う代表的な部品です。',
    terms: 'EC2,S3,RDS,Lambda,API Gateway,CloudWatch,IAM,VPC,Subnet,Security Group,Route 53,CloudFront,ECS,ECR,Fargate,SQS,SNS,Secrets Manager,Parameter Store,Auto Scaling'.split(',')
  },
  {
    category: 'Git/GitHub',
    focus: '変更履歴を安全に扱い、チームで開発を進めるための実務スキルです。',
    terms: 'git init,git clone,git status,git add,git commit,git diff,git log,git branch,git switch,git merge,git rebase,git stash,git tag,git remote,git fetch,git pull,git push,Conflict解消,Pull Requestレビュー,GitHub Actions'.split(',')
  },
  {
    category: 'フロントエンド',
    focus: 'ユーザーが直接触る画面を、速く、見やすく、壊れにくく作るための知識です。',
    terms: 'DOM,CSS Modules,CSS変数,メディアクエリ,Flexbox応用,Grid応用,フォームバリデーション,アクセシビリティ,ARIA,キーボード操作,フォーカス管理,レスポンシブ画像,Lazy Loading,Bundle Size,Tree Shaking,Vite,SPA,ルーティング,状態管理,デザインシステム'.split(',')
  },
  {
    category: 'バックエンド',
    focus: 'API、認証、データ保存、非同期処理などサーバー側の基本設計です。',
    terms: 'MVC,Service Object,Repository,DTO,認証ミドルウェア,JWT,OAuth,APIバージョニング,ページネーション,レートリミット,ジョブキュー,メール送信,ファイルアップロード,トランザクション,排他制御,キャッシュ,Webhook,OpenAPI,エラーハンドリング,監査証跡'.split(',')
  },
  {
    category: 'DB設計',
    focus: 'データを正しく保存し、速く検索し、変更に耐えるための設計知識です。',
    terms: '主キー,外部キー,ユニーク制約,NOT NULL制約,トランザクション,ACID,JOIN,INNER JOIN,LEFT JOIN,集約関数,GROUP BY,ORDER BY,サブクエリ,ビュー,マテリアライズドビュー,ロック,デッドロック,パーティショニング,レプリケーション,バックアップ設計'.split(',')
  },
  {
    category: 'ネットワーク',
    focus: 'Web通信の流れを理解し、障害調査や設計に役立てるための基礎です。',
    terms: 'IPアドレス,TCP,UDP,ポート,HTTPヘッダー,リクエスト,レスポンス,TLS,証明書,プロキシ,リバースプロキシ,ファイアウォール,NAT,VPN,WebSocket,HTTP/2,HTTP/3,名前解決,タイムアウト,リトライ'.split(',')
  },
  {
    category: 'Linux',
    focus: 'サーバー操作、ログ調査、開発環境構築で使うコマンドと概念です。',
    terms: 'pwd,ls,cd,mkdir,cp,mv,rm,cat,less,headとtail,grep,find,chmod,chown,ps,kill,top,df,du,systemd,環境変数'.split(',')
  },
  {
    category: 'テスト設計',
    focus: '不具合を減らし、変更に強いアプリにするためのテストの考え方です。',
    terms: 'テストケース,境界値分析,同値分割,正常系,異常系,回帰テスト自動化,スナップショットテスト,コンポーネントテスト,APIテスト,契約テスト,性能テスト,負荷テスト,セキュリティテスト,テストデータ,テストダブル,スタブ,スパイ,フィクスチャ,CIでのテスト,Flaky Test'.split(',')
  },
  {
    category: 'UI/UX',
    focus: 'ユーザーが迷わず、快適に目的を達成できる画面を作るための観点です。',
    terms: '情報設計,ユーザーフロー,ワイヤーフレーム,プロトタイプ,ヒューリスティック評価,ユーザビリティテスト,視線誘導,コントラスト,余白,タイポグラフィ,ボタン設計,フォーム設計,エラーメッセージ,空状態,ローディング状態,確認ダイアログ,ナビゲーション,検索体験,フィルタUI,モバイル優先'.split(',')
  },
  {
    category: 'プロジェクト管理',
    focus: '開発を前に進めるため、作業を分け、優先順位を決め、進捗を見える化する知識です。',
    terms: 'ロードマップ,マイルストーン,バックログ,スプリント,カンバン,見積もり,優先順位,スコープ,リスク管理,ステークホルダー,議事録,仕様書,受け入れ条件,Definition of Done,振り返り,リリース計画,変更管理,依存関係,進捗報告,意思決定ログ'.split(',')
  },
  {
    category: 'エンジニア基礎力',
    focus: '学習と実務をつなげ、継続的に成長するための考え方と習慣です。',
    terms: '公式ドキュメント,エラーメッセージ読解,再現手順,最小再現コード,質問力,調査メモ,技術記事,ポートフォリオ,README,コードコメント,命名,小さく作る,デバッグ,ログ出力,仮説検証,学習計画,復習,アウトプット,ペア作業,継続改善'.split(',')
  }
];

const expandedCards = expansionSections.flatMap((section, sectionIndex) => {
  return section.terms.map((term, termIndex) => {
    const id = 121 + sectionIndex * 20 + termIndex;
    return {
      id,
      category: section.category,
      term,
      question: `${term}とは何ですか？`,
      answer: `${section.focus}「${term}」は、実装や調査で出てきた時に役割、使いどころ、注意点をセットで押さえると理解しやすくなります。`,
      example: `${section.category}で${term}を使う場面を1つ説明できるようにする`
    };
  });
}).slice(0, 380);

const categoryGroups = {
  React: 'React',
  React実践: 'React',
  JavaScript: 'JavaScript',
  JavaScript実践: 'JavaScript',
  Ruby: 'Ruby/Rails',
  'Ruby on Rails': 'Ruby/Rails',
  Rails実践: 'Ruby/Rails',
  HTML: 'フロントエンド',
  CSS: 'フロントエンド',
  フロントエンド: 'フロントエンド',
  'UI/UX': 'フロントエンド',
  Python: 'Python',
  Python実践: 'Python',
  IT基礎: 'Web/API基礎',
  Web基礎: 'Web/API基礎',
  API設計: 'Web/API基礎',
  ネットワーク: 'Web/API基礎',
  'AI・開発': 'AI/ML',
  AI現場: 'AI/ML',
  ML基礎: 'AI/ML',
  ML応用: 'AI/ML',
  生成AI実装: 'AI/ML',
  'DB・データ': 'データ/DB',
  DB設計: 'データ/DB',
  データ分析: 'データ/DB',
  データ分析実践: 'データ/DB',
  クラウド・運用: 'クラウド/インフラ',
  クラウドAWS: 'クラウド/インフラ',
  インフラ: 'クラウド/インフラ',
  Linux: 'クラウド/インフラ',
  セキュリティ: 'セキュリティ',
  セキュリティ実践: 'セキュリティ',
  他言語: '開発言語',
  現場スキル: 'チーム/現場',
  チーム開発: 'チーム/現場',
  プロジェクト管理: 'チーム/現場',
  エンジニア基礎力: 'チーム/現場',
  設計: '設計/品質',
  バックエンド: '設計/品質',
  品質保証: '設計/品質',
  テスト設計: '設計/品質'
};

const cards = [...baseCards, ...expandedCards].map((card) => ({
  ...card,
  category: categoryGroups[card.category] ?? card.category
}));

const categories = ['すべて', ...Array.from(new Set(cards.map((card) => card.category)))];
const categoryPreviewLimit = 20;

function App() {
  const [selectedCategory, setSelectedCategory] = useState('すべて');
  const [categoryQuery, setCategoryQuery] = useState('');
  const [showAllCategories, setShowAllCategories] = useState(false);
  const [query, setQuery] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnswerVisible, setIsAnswerVisible] = useState(false);
  const [knownCards, setKnownCards] = useState(() => {
    const saved = localStorage.getItem('knownCards');
    return saved ? JSON.parse(saved) : [];
  });

  const filteredCards = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return cards.filter((card) => {
      const matchesCategory = selectedCategory === 'すべて' || card.category === selectedCategory;
      const searchText = `${card.category} ${card.term} ${card.question} ${card.answer} ${card.example}`.toLowerCase();
      return matchesCategory && (!normalizedQuery || searchText.includes(normalizedQuery));
    });
  }, [query, selectedCategory]);

  const currentCard = filteredCards[currentIndex] ?? filteredCards[0];
  const knownSet = new Set(knownCards);
  const knownCount = cards.filter((card) => knownSet.has(card.id)).length;
  const progress = Math.round((knownCount / cards.length) * 100);
  const categoryCounts = useMemo(() => {
    return categories.reduce((counts, category) => {
      counts[category] = category === 'すべて'
        ? cards.length
        : cards.filter((card) => card.category === category).length;
      return counts;
    }, {});
  }, []);
  const visibleCategories = useMemo(() => {
    const normalizedCategoryQuery = categoryQuery.trim().toLowerCase();
    if (!normalizedCategoryQuery) return categories;
    return categories.filter((category) => category.toLowerCase().includes(normalizedCategoryQuery));
  }, [categoryQuery]);
  const displayedCategories = categoryQuery || showAllCategories
    ? visibleCategories
    : visibleCategories.slice(0, categoryPreviewLimit);
  const hiddenCategoryCount = visibleCategories.length - displayedCategories.length;

  const resetCard = (nextIndex) => {
    setCurrentIndex(nextIndex);
    setIsAnswerVisible(false);
  };

  const changeCategory = (category) => {
    setSelectedCategory(category);
    resetCard(0);
  };

  const goNext = () => {
    if (!filteredCards.length) return;
    resetCard((currentIndex + 1) % filteredCards.length);
  };

  const goPrevious = () => {
    if (!filteredCards.length) return;
    resetCard((currentIndex - 1 + filteredCards.length) % filteredCards.length);
  };

  const randomCard = () => {
    if (filteredCards.length <= 1) return;
    let nextIndex = currentIndex;
    while (nextIndex === currentIndex) {
      nextIndex = Math.floor(Math.random() * filteredCards.length);
    }
    resetCard(nextIndex);
  };

  const toggleKnown = (cardId) => {
    const updated = knownSet.has(cardId)
      ? knownCards.filter((id) => id !== cardId)
      : [...knownCards, cardId];
    setKnownCards(updated);
    localStorage.setItem('knownCards', JSON.stringify(updated));
  };

  const clearProgress = () => {
    setKnownCards([]);
    localStorage.removeItem('knownCards');
  };

  return (
    <main className="app">
      <section className="hero">
        <div className="heroCopy">
          <p className="eyebrow"><Sparkles size={16} /> AIエンジニアへの基礎固め</p>
          <h1>IT Study Cards</h1>
          <p>
            React、Ruby、Rails、JavaScript、HTML、CSSに加えて、Python、ML基礎、
            MLOps、クラウド、セキュリティ、現場用語まで覚える学習アプリです。
          </p>
        </div>
        <div className="statsPanel" aria-label="学習状況">
          <div>
            <span>{cards.length}</span>
            <small>カード</small>
          </div>
          <div>
            <span>{knownCount}</span>
            <small>覚えた</small>
          </div>
          <div>
            <span>{progress}%</span>
            <small>進捗</small>
          </div>
        </div>
      </section>

      <section className="workspace">
        <aside className="sidebar" aria-label="カテゴリ">
          <div className="sidebarHeader">
            <div>
              <Layers size={18} />
              <h2>カテゴリ</h2>
            </div>
            <span>{categories.length - 1}種</span>
          </div>
          <label className="categorySearch">
            <Search size={16} />
            <input
              value={categoryQuery}
              onChange={(event) => {
                setCategoryQuery(event.target.value);
                setShowAllCategories(false);
              }}
              placeholder="カテゴリ検索"
            />
          </label>
          <div className="selectedCategory">
            <small>選択中</small>
            <strong>{selectedCategory}</strong>
            <span>{categoryCounts[selectedCategory]}枚</span>
          </div>
          <div className="categoryList">
            {displayedCategories.map((category) => (
              <button
                key={category}
                className={category === selectedCategory ? 'active' : ''}
                onClick={() => changeCategory(category)}
              >
                <span className="categoryName">{category}</span>
                <span className="categoryCount">{categoryCounts[category]}</span>
              </button>
            ))}
          </div>
          {hiddenCategoryCount > 0 && (
            <button className="showMoreCategories" onClick={() => setShowAllCategories(true)}>
              <ChevronRight size={16} />
              他 {hiddenCategoryCount} 件を表示
            </button>
          )}
        </aside>

        <section className="studyArea">
          <div className="toolbar">
            <label className="searchBox">
              <Search size={18} />
              <input
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  resetCard(0);
                }}
                placeholder="用語・説明を検索"
              />
            </label>
            <button className="iconButton" onClick={randomCard} title="ランダム">
              <Shuffle size={18} />
            </button>
            <button className="iconButton" onClick={clearProgress} title="進捗をリセット">
              <RotateCcw size={18} />
            </button>
          </div>

          {currentCard ? (
            <>
              <article className={`flashCard ${isAnswerVisible ? 'answerMode' : ''}`}>
                <div className="cardTop">
                  <span className="categoryPill">{currentCard.category}</span>
                  <span>{currentIndex + 1} / {filteredCards.length}</span>
                </div>
                <div className="termRow">
                  <BookOpen size={22} />
                  <h2>{currentCard.term}</h2>
                </div>
                <p className="question">{currentCard.question}</p>
                <button className="primaryAction" onClick={() => setIsAnswerVisible(!isAnswerVisible)}>
                  {isAnswerVisible ? '問題に戻る' : '答えを見る'}
                </button>
                {isAnswerVisible && (
                  <div className="answerBox">
                    <p>{currentCard.answer}</p>
                    <code>{currentCard.example}</code>
                  </div>
                )}
              </article>

              <div className="controls">
                <button onClick={goPrevious}>
                  <ChevronLeft size={18} />
                  前へ
                </button>
                <button
                  className={knownSet.has(currentCard.id) ? 'known' : ''}
                  onClick={() => toggleKnown(currentCard.id)}
                >
                  {knownSet.has(currentCard.id) ? <Check size={18} /> : <Brain size={18} />}
                  {knownSet.has(currentCard.id) ? '覚えた' : '覚えたにする'}
                </button>
                <button onClick={goNext}>
                  次へ
                  <ChevronRight size={18} />
                </button>
              </div>
            </>
          ) : (
            <div className="emptyState">
              <X size={28} />
              <h2>カードが見つかりません</h2>
              <p>検索ワードかカテゴリを変えてみてください。</p>
            </div>
          )}
        </section>
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
