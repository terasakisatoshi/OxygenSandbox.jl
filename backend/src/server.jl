using Oxygen
using Plots
using HTTP
using JSON3

# グラフ生成の共通設定
function setup_plot()
    gr()  # GRバックエンドを使用
    return nothing
end

# sin関数のプロットを生成してPNGデータを返す
function generate_sin_plot()
    println("Generating sin plot...")
    setup_plot()
    x = range(-2π, 2π, length=1000)
    y = sin.(x)

    p = plot(x, y,
        title="sin(x)",
        xlabel="x",
        ylabel="sin(x)",
        linewidth=2,
        color=:blue,
        grid=true,
        size=(800, 600)
    )

    # 一時ファイルにPNGを保存
    temp_file = tempname() * ".png"
    savefig(p, temp_file)

    # ファイルを読み込んでバイナリデータとして返す
    png_data = read(temp_file)
    rm(temp_file)  # 一時ファイルを削除

    println("Sin plot generated, size: $(length(png_data)) bytes")
    return png_data
end

# cos関数のプロットを生成してPNGデータを返す
function generate_cos_plot()
    println("Generating cos plot...")
    setup_plot()
    x = range(-2π, 2π, length=1000)
    y = cos.(x)

    p = plot(x, y,
        title="cos(x)",
        xlabel="x",
        ylabel="cos(x)",
        linewidth=2,
        color=:red,
        grid=true,
        size=(800, 600)
    )

    # 一時ファイルにPNGを保存
    temp_file = tempname() * ".png"
    savefig(p, temp_file)

    # ファイルを読み込んでバイナリデータとして返す
    png_data = read(temp_file)
    rm(temp_file)  # 一時ファイルを削除

    println("Cos plot generated, size: $(length(png_data)) bytes")
    return png_data
end

# CORS設定
@oxidize
function cors_handler(req)
    return Dict(
        "Access-Control-Allow-Origin" => "*",
        "Access-Control-Allow-Methods" => "GET, POST, PUT, DELETE, OPTIONS",
        "Access-Control-Allow-Headers" => "Content-Type, Authorization"
    )
end

# ヘルスチェックエンドポイント
@get "/health" function()
    json(Dict("status" => "ok", "message" => "Plot API is running"))
end

# sin エンドポイント
@get "/api/1/sin" function()
    try
        png_data = generate_sin_plot()
        # Content-Typeヘッダーを設定してバイナリデータを返す
        return HTTP.Response(200, ["Content-Type" => "image/png"], png_data)
    catch e
        println("Error generating sin plot: $e")
        json(Dict("error" => "Failed to generate sin plot"), status=500)
    end
end

# cos エンドポイント
@get "/api/1/cos" function()
    try
        png_data = generate_cos_plot()
        # Content-Typeヘッダーを設定してバイナリデータを返す
        return HTTP.Response(200, ["Content-Type" => "image/png"], png_data)
    catch e
        println("Error generating cos plot: $e")
        json(Dict("error" => "Failed to generate cos plot"), status=500)
    end
end

# サーバー起動
println("Starting Plot API server on port 8080...")
serve(host="127.0.0.1", port=8080, mcp=false)

