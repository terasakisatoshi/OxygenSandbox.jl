
# `backend`
- Julia Oxygen.jl を使ったバックエンド
- `/api/1/sin` によって sin 関数のプロット結果を png データとして返却する API.
    - グラフ描画には Plots を使う
- `/api/1/cos` によって cos 関数のプロット結果を png データとして返却する API.
    - グラフ描画には Plots を使う

# `frontend`

- sin か cos を選べるセレクタがあり，セレクタの結果によってグラフの描画結果を表示するUIを表示する機能を持つ
- TypeScript React を使用する