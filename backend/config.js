// Configuration - Load from environment or use defaults
// This file should be kept secure and not committed to public repos

const CONFIG = {
    // ===== SUPABASE CONFIGURATION (PRIMARY) =====
    SUPABASE: {
        PROJECT_ID: 'fmxxpaficuiwrenuhlvk',
        URL: 'https://fmxxpaficuiwrenuhlvk.supabase.co',
        PUBLISHABLE_KEY: 'sb_publishable_d6RIJyr-BwOm2sRpUNT3uQ_c3oKchg9'
    },

    // ===== FIREBASE CONFIGURATION (BEING DEPRECATED) =====
    FIREBASE: {
        apiKey: 'AIzaSyBqfqMXeMytcrSxqDYm9w7CXX-VjXkQQco',
        authDomain: 'adhd-power-apps.firebaseapp.com',
        projectId: 'adhd-power-apps',
        storageBucket: 'adhd-power-apps.firebasestorage.app',
        messagingSenderId: '886161183976',
        appId: '1:886161183976:web:a0297b0248d49cebdc655d'
    },

    // ===== GOOGLE APPS SCRIPT (LEGACY) =====
    GOOGLE: {
        SCRIPT_DEPLOYMENT_ID: 'AKfycbzEgq6t3krGFEisHcVQIyUdGPKHTlfQ6gdP3XD0gSF_rwCCR8aGpWyJIUZcfpsddOTn_g',
        SCRIPT_URL: 'https://script.google.com/macros/s/AKfycbzEgq6t3krGFEisHcVQIyUdGPKHTlfQ6gdP3XD0gSF_rwCCR8aGpWyJIUZcfpsddOTn_g/exec',
        SHEET_ID: '14LTJwf-_yPlF76BlNAHqcF8gOiC5hgnUqlAtApL2iSw'
    },

    // ===== ADMIN CREDENTIALS (LOCAL ONLY) =====
    ADMIN_PASSWORD: 'impulse2024',
    FEEDBACK_ADMIN_KEY: 'impulse2024',
    TESTING_KEY: 'impulse2024',
    
    // ===== SESSION STORAGE KEYS =====
    ADMIN_AUTH_KEY: 'admin_authenticated',
    TESTING_AUTH_KEY: 'test_authenticated'
};

// Validation - Check if config is loaded
if (!CONFIG.SUPABASE.PUBLISHABLE_KEY || !CONFIG.ADMIN_PASSWORD) {
    console.error('⚠️ Configuration error: Missing required credentials');
    throw new Error('It\'s running in the wrong environment - contact admin.');
}

// Make available globally
window.CONFIG = CONFIG;
