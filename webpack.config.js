const path = require("path")
const postCSSPlugins = [
    require('postcss-import'),
    require('postcss-simple-vars'),
    require('postcss-nested'),
    require('postcss-mixins'),
    require('autoprefixer')
]
module.exports = {
    entry: './app/assets/scripts/app.js',
    output:{
        filename: "app.bundle.js",
        path: path.resolve(__dirname, 'app')
    },
    devServer: {
        /**
         * hot-module-replacement :- jab humne koi ek specific part ke related changes ki sirf wohi specific modules refresh hona chahiye naa ki pura page refresh hona chahiye
         * 
         * humne below key iskeliye daali kyuki humein chahiye tha ki sirf css aur js files ke changes pe hi hot-module-replacement chalna chahiye aur html files ko woh ignore karna chahiye isliye html html files ke liye humne watch true kiya taaki jab html mein changes kiya toh pura page refresh hona chahiye
         */
        watchFiles: {
            paths: ['./app/**/*.html'],
            options: {
                ignored: './app/assets/*'
            }
        },
        static: {
            directory: path.join(__dirname, "app"),
            watch: false
        },
        hot: 'only',
        port: 3000
    },
    mode: "development",
    // watch: true,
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
                    {
                        loader: 'postcss-loader',
                        options: {
                            postcssOptions: {
                                plugins: postCSSPlugins
                            }
                        }
                    }
                ]
            }
        ]
    }
}