module.exports = {
    default: {
        require: ['cucumber/step-definitions/**/*.js'],
        paths: ['cucumber/features/**/*.feature'],
        format: ['progress'],
    }
}