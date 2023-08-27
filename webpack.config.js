const path = require("path")

module.exports = {
    entry: {
        app: './app/assets/scripts/app.js',
        output:{
            filename: "app.bundle.js",
            path: path.resolve(__dirname, 'app')
        }
    }
}