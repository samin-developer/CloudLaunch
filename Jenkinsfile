pipeline {
    agent any

    options {
        disableConcurrentBuilds()
        timestamps()
    }

    parameters {
        string(name: 'DOCKERHUB_USERNAME', defaultValue: '', description: 'Docker Hub username')
        string(name: 'IMAGE_NAME', defaultValue: 'cloudlaunch-frontend', description: 'Docker image name')
    }

    environment {
        DOCKERHUB_CREDENTIALS_ID = 'dockerhub-credentials'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install and Test') {
            agent {
                docker {
                    image 'node:20-alpine'
                    reuseNode true
                }
            }
            steps {
                sh 'npm ci'
                sh 'npm test'
            }
        }

        stage('Build') {
            agent {
                docker {
                    image 'node:20-alpine'
                    reuseNode true
                }
            }
            steps {
                sh 'npm ci'
                sh 'npm run build'
                archiveArtifacts artifacts: 'dist/**', fingerprint: true
            }
        }

        stage('Docker Build') {
            steps {
                script {
                    def imageTag = "${params.IMAGE_NAME}:${env.BUILD_NUMBER}"
                    env.LOCAL_IMAGE_TAG = imageTag

                    sh "docker build -t ${imageTag} ."
                    sh "docker tag ${imageTag} ${params.IMAGE_NAME}:latest"
                }
            }
        }

        stage('Docker Push') {
            when {
                expression {
                    return params.DOCKERHUB_USERNAME?.trim()
                }
            }
            steps {
                withCredentials([
                    usernamePassword(
                        credentialsId: env.DOCKERHUB_CREDENTIALS_ID,
                        usernameVariable: 'DOCKERHUB_USER',
                        passwordVariable: 'DOCKERHUB_PASSWORD'
                    )
                ]) {
                    sh 'echo "$DOCKERHUB_PASSWORD" | docker login -u "$DOCKERHUB_USER" --password-stdin'
                    sh "docker tag ${env.LOCAL_IMAGE_TAG} ${params.DOCKERHUB_USERNAME}/${params.IMAGE_NAME}:${env.BUILD_NUMBER}"
                    sh "docker tag ${env.LOCAL_IMAGE_TAG} ${params.DOCKERHUB_USERNAME}/${params.IMAGE_NAME}:latest"
                    sh "docker push ${params.DOCKERHUB_USERNAME}/${params.IMAGE_NAME}:${env.BUILD_NUMBER}"
                    sh "docker push ${params.DOCKERHUB_USERNAME}/${params.IMAGE_NAME}:latest"
                }
            }
        }
    }

    post {
        success {
            echo "Build ${env.BUILD_NUMBER} completed successfully."
        }
        failure {
            echo "Build ${env.BUILD_NUMBER} failed. Check the stage logs."
        }
        always {
            sh 'docker logout || true'
        }
    }
}
