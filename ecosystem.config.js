module.exports = {
    apps: [
        {
            name: 'eCy-Revenue-Backend',
            cwd: './revenue-engine',
            script: 'npm',
            args: 'run dev',
            watch: false,
            env: {
                NODE_ENV: 'production',
                PORT: 3001
            },
            error_file: './logs/backend-error.log',
            out_file: './logs/backend-out.log',
            log_date_format: 'YYYY-MM-DD HH:mm:ss'
        },
        {
            name: 'eCy-Apex-Dashboard',
            cwd: './ssrgp-apex',
            script: 'npm',
            args: 'run dev',
            watch: false,
            env: {
                NODE_ENV: 'production',
                PORT: 3000
            },
            error_file: './logs/apex-error.log',
            out_file: './logs/apex-out.log'
        },
        {
            name: 'eCy-TubeGenius-Control',
            cwd: './tubegenius-ai---autonomous-content-engine',
            script: 'npm',
            args: 'run dev',
            watch: false,
            env: {
                NODE_ENV: 'production',
                PORT: 5173
            },
            error_file: './logs/tubegenius-error.log',
            out_file: './logs/tubegenius-out.log'
        }
    ]
};
