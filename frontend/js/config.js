// API Configuration
// Change these URLs based on environment (local, staging, production)

const CONFIG = {
    TASK_API: 'http://localhost:8001',
    USER_API: 'http://localhost:8002'
    
    // TASK_API: 'http://k8s-taskflow-taskflow-0d1f320786-1809647240.us-east-1.elb.amazonaws.com',      // relative path - Ingress will route it
    // USER_API: 'http://k8s-taskflow-taskflow-0d1f320786-1809647240.us-east-1.elb.amazonaws.com'       // relative path

    // TASK_API: 'http://192.168.1.12:8001',
    // USER_API: 'http://192.168.1.12:8002'
};