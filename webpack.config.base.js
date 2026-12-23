const fs = require('fs')
const path = require('path')

class TemplateHtmlPlugin {
    apply(compiler) {
        compiler.hooks.thisCompilation.tap('TemplateHtmlPlugin', (compilation) => {
            compilation.hooks.processAssets.tap(
                {
                    name: 'TemplateHtmlPlugin',
                    stage: compiler.webpack.Compilation.PROCESS_ASSETS_STAGE_SUMMARIZE
                },
                () => {
                    const templatePath = path.join(__dirname, 'src/index.html')
                    const template = fs.readFileSync(templatePath, 'utf8')
                    const mode = compiler.options.mode
                    const publicPath = compiler.options.output.publicPath
                    const scripts = Array.from(compilation.entrypoints.values())
                        .flatMap((entrypoint) => entrypoint.getFiles())
                        .filter((file) => file.endsWith('.js'))
                        .map((file) => {
                            const prefix = typeof publicPath === 'string' &&
                                publicPath !== 'auto'
                                ? compilation.getAssetPath(publicPath, {file})
                                : ''

                            return `<script src="${prefix}${file}"></script>`
                        })
                        .join('\n')
                    const reactScripts = mode === 'production'
                        ? [
                            '<script crossorigin src="https://unpkg.com/react@16/umd/react.production.min.js"></script>',
                            '<script crossorigin src="https://unpkg.com/react-dom@16/umd/react-dom.production.min.js"></script>'
                        ].join('\n')
                        : ''
                    const html = template
                        .replace(
                            /<% if \(process\.env\.NODE_ENV === 'production'\) \{ %>[\s\S]*?<% \} %>/,
                            [reactScripts, scripts].filter(Boolean).join('\n')
                        )

                    compilation.emitAsset(
                        'index.html',
                        new compiler.webpack.sources.RawSource(html)
                    )
                    compilation.fileDependencies.add(templatePath)
                }
            )
        })
    }
}

module.exports = {
    entry: './src/index.js',
    output: {
        path: path.join(__dirname, 'dist'),
        filename: 'app.bundle.js'
    },
    module: {
        rules: [
            {
                test: /\.js$/,
                loader: 'babel-loader',
                exclude: /node_modules/,
            },
            {
                test: /\.css$/,
                use: ['style-loader', 'css-loader'],
                exclude: /node_modules/
            }
        ]
    },
    plugins: [new TemplateHtmlPlugin()]
}