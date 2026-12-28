// ===== CONFIG.JS - Google Sheets Integration =====
// Bu dosyayı Google Cloud Console'dan aldığınız bilgilerle güncelleyin

const CONFIG = {
    // Firebase Authentication Ayarlari
    FIREBASE: {apiKey:"YOUR_FIREBASE_API_KEY"},

    AUTH: {
        REQUIRE_EMAIL_VERIFICATION: true
    },

    LEGAL: {
        CONSENT_VERSION: '2026-03-19',
        KVKK_NOTICE_URL: './kvkk-aydinlatma.html',
        PRIVACY_TERMS_URL: './gizlilik-ve-kullanim-kosullari.html'
    },

    ADMIN_EMAILS: ['demo-admin@invalid.example'],

    // Google Sheets yazma icin onerilen yontem (Apps Script Web App)
    APPS_SCRIPT_WEBAPP_URL: '',

    // Google Sheets API Ayarları
    // Keep empty in production. Client should not call Sheets API directly.
    SHEETS_API_KEY: '',
    SPREADSHEET_ID: '',

    SECURITY: {
        ENFORCE_SERVER_SIDE_SCORING: true,
        ENFORCE_SERVER_SIDE_ADMIN_CHECK: true
    },
    
    // Sheet İsimleri
    SHEETS: {
        USERS: 'Kullanıcılar',
        SCORES: 'Puanlar',
        REWARDS: 'Ödüller',
        REQUESTS: 'Ödül_Talepleri',
        MONTHLY_POINTS: 'Aylık_Puanlar'
    },

    // Puan Sistemi
    POINTS_SYSTEM: {
        MULTIPLIER: 0.025,
        SAFE_MILESTONES: []
    },

    REWARD_POLICY: {
        MIN_REQUEST_TL: 25,
        MIN_REQUEST_POINTS: 1000
    },

    QUIZ_POLICY: {
        QUESTIONS_PER_GAME: 10,
        DAILY_ATTEMPT_LIMIT: 1,
        ENGAGEMENT_PROMPTS: ['Tüm soruları yanıtla; açıklamalar tur sonunda.']
    },

    // Sınav Konfigurasyonu
    EXAMS: [5,6,7,8].map(g=>({id:'sinif-'+g,name:g+'. Sınıf',description:'Seferihisar Bilgi Ligi · örnek sorular',duration:5,questions:10,difficulty:'Sınıf düzeyi',category:'Günlük yarışma'})),

    // Ödül Kategorileri
    REWARD_CATEGORIES: [
        { value: 'gift-card', label: '🎁 Dijital Hediye Kartı' },
        { value: 'subscription', label: '🎬 Streaming Aboneliği' },
        { value: 'donation', label: '❤️ Hayır Kurumuna Bağış' },
        { value: 'book', label: '📚 Kitap / Eğitim Desteği' },
        { value: 'custom', label: '✨ Diğer (Özel)' }
    ],

    // API Endpoint'leri
    ENDPOINTS: {
        APPEND_VALUES: 'https://sheets.googleapis.com/v4/spreadsheets',
        GET_VALUES: 'https://sheets.googleapis.com/v4/spreadsheets',
        BATCH_UPDATE: 'https://sheets.googleapis.com/v4/spreadsheets'
    },

    // Ay ve Yıl (Ödül hesaplama için)
    getCurrentMonth: function() {
        const date = new Date();
        return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    },

    // Sheet Column Mapping
    COLUMNS: {
        USERS: {
            A: 'Email',
            B: 'Ad',
            C: 'Telefon_Legacy',
            D: 'ÜyeOluşTarihi',
            E: 'Aktif',
            F: 'KvkkAydinlatmaOnayi',
            G: 'KullanimKosullariOnayi',
            H: 'ConsentVersion',
            I: 'ConsentTs'
        },
        SCORES: {
            A: 'Tarih',
            B: 'Email',
            C: 'SınävID',
            D: 'Puan',
            E: 'SoruSayısı',
            F: 'DoğrularSayısı'
        },
        REWARDS: {
            A: 'Tarih',
            B: 'Email',
            C: 'TalepDurumu', // 'Bekleme', 'Onaylı', 'Reddedildi'
            D: 'ÖdülTürü',
            E: 'Puan',
            F: 'Detaylar',
            G: 'Ay'
        }
    }
};

// Local Storage Keys
const STORAGE_KEYS = {
    USER: 'hayyhayy_reuse_user',
    USER_POINTS: 'hayyhayy_reuse_points',
    EXAM_STATE: 'hayyhayy_reuse_exam_state',
    SETTINGS: 'hayyhayy_reuse_settings',
    GUEST_ARCH_ORDER: 'hayyhayy_reuse_guest_arkeoloji_order',
    LAST_EXAM_ORDER_PREFIX: 'hayyhayy_reuse_last_exam_order_',
    CONSENT_DRAFT: 'hayyhayy_reuse_consent_draft'
};

console.log('✅ Config Loaded');
