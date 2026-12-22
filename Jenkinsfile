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
    artifactPath: 'dist/**',

    deployment: [
        enabled: true,
        host: '192.168.1.21',
        user: 'releasetrack-deploy',
        credentialsId: 'releasetrack-deploy-ssh',
        timeoutMinutes: 15,
        approvalMessage: 'Approve ReleaseTrack deployment to DOCKER-01?'
    ]
)
