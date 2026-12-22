@Library('devops-shared@nodejs-validation') _

workloadPipeline(

    workload: 'nodejs',

    repoUrl: 'https://github.com/prashanth-vst/pwa-cicd-demo.git',

    branch: 'main',

    credentialsId: 'jenkins-nodejs-ci-readonly',

    installCommand: 'npm ci',

    lintCommand: 'npm run lint',

    testCommand: 'npm test',

    buildCommand: 'npm run build && npm run pwa:check',

    artifactPath: 'dist/**'

)
