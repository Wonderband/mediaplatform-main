module.exports = {
  apps: [{
    name: 'app',
    script: 'node_modules/next/dist/bin/next',
    args: 'start',
    time: true,
    cwd: __dirname,
    env_production: {
      NODE_ENV: 'production',
      PORT: '8080'
    },
    env_development: {
      NODE_ENV: 'development'
    }
  }]
}
