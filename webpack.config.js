const path = require("path")

module.exports = {
    entry: './app/assets/scripts/app.js',
    output:{
        filename: "app.bundle.js",
        path: path.resolve(__dirname, 'app')
    },
    mode: "development",
    watch: true,
    module: {
        rules: [
            {
                test: /\.css$/i,
                use: [
                    {
                        loader: 'style-loader',
                    },
                    {
                        loader: 'css-loader',
                        options: {
                            url:false
                        },
                    },
                ]
            }
        ]
    }
}