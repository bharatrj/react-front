'use strict';

/**
 * An Admin Template Master Branch Project of BHARAT-INFOTECH{BIT}
 * Made with Love
 * Created By BHARAT-INFOTECH{BIT}
 * Updated by Bharat Jograna on 30 Sep 2025
 * Copyright 2025 All Rights Reserved BHARAT-INFOTECH
 * Generated using (npm i webpack-cli, npx webpack-cli init) https://github.com/webpack/webpack-cli
 * Webpack Config
*/

const path = require('path');

// plugins
const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
// const CleanWebpackPlugin = require('clean-webpack-plugin');
// const UglifyJsPlugin = require('uglifyjs-webpack-plugin');
// const FriendlyErrorsWebpackPlugin = require('friendly-errors-webpack-plugin');


// the path(s) that should be cleaned before creating build folder
let pathsToClean = [
    'dist',
    'build'
]

// the clean options to use
let cleanOptions = {
    root: __dirname,
    verbose: false, // Write logs to console
    dry: false
}



module.exports = {
    mode: process.env.NODE_ENV === 'production' ? 'production' : 'development',
    entry: './src/index.js',
    output: {
        // The build folder.
        path: path.resolve(__dirname, 'build'),
        // filename: '[name].js',
        filename: 'static/js/[name].[hash:8].js',
        chunkFilename: 'static/js/[name].[hash:8].chunk.js',
        // We inferred the "public path" (such as / or /my-project) from homepage.
        publicPath: '/',
        hotUpdateChunkFilename: 'hot/hot-update.js',
        hotUpdateMainFilename: 'hot/hot-update.json'
    },
    performance: {
        hints: process.env.NODE_ENV === 'production' ? 'warning' : false,
    },
    devServer: {
        // host: 'localhost',
        port: 3005,
        open: true,
        compress: true,
        historyApiFallback: true,
        hot: true,
    },
    // resolve alias (Absolute paths)
    resolve: {
        alias: {
            Asset: path.resolve(__dirname, 'src/assets/'),
            Component: path.resolve(__dirname, 'src/components/'),
            Config: path.resolve(__dirname, 'src/configs/'),
            Helper: path.resolve(__dirname, 'src/helpers/'),
            Route: path.resolve(__dirname, 'src/routes/'),
            Store: path.resolve(__dirname, 'src/toolkitStore/'),
            Validation: path.resolve(__dirname, 'src/validations/')
        },
        extensions: ['.js', '.jsx', '.ts', '.tsx'],
    },

    // optimization: {
    //     minimizer: [
    //         // we specify a custom UglifyJs Plugin here to get source maps in production
    //         new UglifyJsPlugin({
    //             cache: true,
    //             parallel: true,
    //             uglifyOptions: {
    //                 compress: false,
    //                 ecma: 6,
    //                 mangle: true
    //             },
    //             sourceMap: true
    //         })
    //     ]
    // },

    plugins: [
        new HtmlWebpackPlugin({
            filename: './index.html',
            template: './public/index.html',
            favicon: './public/favicon.ico',
        }),

        new MiniCssExtractPlugin({
            filename: '[name].css',
            chunkFilename: "static/css/[name].[hash:8].css",
        }),

        // Add your plugins here
        // Learn more about plugins from https://webpack.js.org/configuration/plugins/

        // new CleanWebpackPlugin(pathsToClean, cleanOptions),

        // new FriendlyErrorsWebpackPlugin(),
    ],
    module: {
        rules: [
            {
                test: /\.(js|jsx)$/i,
                exclude: /node_modules/,
                use: ['babel-loader'],
            },
            {
                test: /\.html$/i,
                use: [{
                    loader: 'html-loader',
                    options: { minimize: true }
                }],
            },
            {
                test: /\.css$/i,
                use: [MiniCssExtractPlugin.loader, 'css-loader'],
            },
            {
                test: /\.s[ac]ss$/i,
                use: [MiniCssExtractPlugin.loader, 'css-loader', 'sass-loader'],
            },
            {
                test: /\.(eot|svg|ttf|woff|woff2|png|jpg|gif)$/i,
                use: ['file-loader?limit:10000', 'url-loader?limit:10000'],
                type: 'asset',
            },

            // Add your rules for custom modules here
            // Learn more about loaders from https://webpack.js.org/loaders/
        ],
    },
};
