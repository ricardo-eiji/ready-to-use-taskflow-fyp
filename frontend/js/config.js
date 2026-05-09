// API Configuration
// - Local: set TASK_API and USER_API to localhost URLs
// - Production (K8s): leave empty strings (ingress handles routing)
const CONFIG = {
    TASK_API: window.location.hostname === 'localhost' ? 'http://localhost:8001' : '',
    USER_API: window.location.hostname === 'localhost' ? 'http://localhost:8002' : ''
};
