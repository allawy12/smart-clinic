-- ================================================================
--  Smart Clinic — قاعدة البيانات (MySQL)
--  هذا الملف بينشئ كل الجداول المطلوبة لتشغيل النظام
--  (يُفترض أن يكون الاتصال متصل بالفعل بقاعدة البيانات الصحيحة)
-- ================================================================

-- ----------------------------------------------------------------
-- المستخدمون (الموظفين: مدير / طبيب / استقبال)
-- ----------------------------------------------------------------
CREATE TABLE IF NOT EXISTS users (
    id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    username    VARCHAR(80)  NOT NULL UNIQUE,
    password    VARCHAR(255) NOT NULL,
    role        ENUM('admin','doctor','receptionist') NOT NULL DEFAULT 'receptionist',
    name        VARCHAR(150) NOT NULL,
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ----------------------------------------------------------------
-- الأطباء
-- ----------------------------------------------------------------
CREATE TABLE IF NOT EXISTS doctors (
    id              INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name            VARCHAR(150) NOT NULL,
    specialty       VARCHAR(150) NULL,
    phone           VARCHAR(20)  NULL,
    commission      DECIMAL(5,2)  DEFAULT 0,
    salary          DECIMAL(10,2) DEFAULT 0,
    status          VARCHAR(30)   DEFAULT 'متاح',
    patients_count  INT UNSIGNED  DEFAULT 0,
    rating          DECIMAL(2,1)  DEFAULT 5.0,
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ----------------------------------------------------------------
-- المرضى
-- ----------------------------------------------------------------
CREATE TABLE IF NOT EXISTS patients (
    id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    code        VARCHAR(20)  UNIQUE,
    name        VARCHAR(200) NOT NULL,
    phone       VARCHAR(20)  NOT NULL,
    age         TINYINT UNSIGNED NULL,
    gender      ENUM('ذكر','أنثى') NULL,
    address     VARCHAR(300) NULL,
    blood_type  ENUM('A+','A-','B+','B-','O+','O-','AB+','AB-') NULL,
    history     TEXT NULL,
    status      VARCHAR(20) DEFAULT 'نشط',
    visits      INT UNSIGNED DEFAULT 0,
    source      VARCHAR(30) DEFAULT 'استقبال',
    last_visit  DATE NULL,
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_phone (phone)
);

-- ----------------------------------------------------------------
-- المواعيد
-- ----------------------------------------------------------------
CREATE TABLE IF NOT EXISTS appointments (
    id            INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    patient_id    INT UNSIGNED NOT NULL,
    doctor_id     INT UNSIGNED NULL,
    service       VARCHAR(150) NULL,
    date          DATE NOT NULL,
    time          TIME NOT NULL,
    status        VARCHAR(30) DEFAULT 'مؤكد',
    workflow      VARCHAR(20) DEFAULT 'waiting',
    fee           DECIMAL(10,2) DEFAULT 0,
    deposit       DECIMAL(10,2) DEFAULT 0,
    deposit_paid  TINYINT(1) DEFAULT 0,
    notes         TEXT NULL,
    created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE,
    FOREIGN KEY (doctor_id)  REFERENCES doctors(id)  ON DELETE SET NULL,
    INDEX idx_date (date),
    INDEX idx_patient (patient_id),
    INDEX idx_doctor (doctor_id)
);

-- ----------------------------------------------------------------
-- الفواتير
-- ----------------------------------------------------------------
CREATE TABLE IF NOT EXISTS invoices (
    id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    patient_id  INT UNSIGNED NOT NULL,
    services    JSON NULL,
    total       DECIMAL(10,2) DEFAULT 0,
    deposit     DECIMAL(10,2) DEFAULT 0,
    paid        DECIMAL(10,2) DEFAULT 0,
    date        DATE NOT NULL,
    method      VARCHAR(30) DEFAULT 'كاش',
    status      VARCHAR(20) DEFAULT 'مدفوع',
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE,
    INDEX idx_date (date),
    INDEX idx_patient (patient_id)
);

-- ----------------------------------------------------------------
-- نتائج المعمل
-- ----------------------------------------------------------------
CREATE TABLE IF NOT EXISTS lab_results (
    id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    patient_id  INT UNSIGNED NOT NULL,
    test        VARCHAR(150) NOT NULL,
    date        DATE NOT NULL,
    doctor_id   INT UNSIGNED NULL,
    status      VARCHAR(20) DEFAULT 'معلق',
    results     JSON NULL,
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE,
    FOREIGN KEY (doctor_id)  REFERENCES doctors(id)  ON DELETE SET NULL
);

-- ----------------------------------------------------------------
-- المخزون
-- ----------------------------------------------------------------
CREATE TABLE IF NOT EXISTS inventory (
    id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name        VARCHAR(200) NOT NULL,
    unit        VARCHAR(50)  NOT NULL,
    quantity    DECIMAL(10,2) DEFAULT 0,
    min_stock   DECIMAL(10,2) DEFAULT 0,
    price       DECIMAL(10,2) DEFAULT 0,
    supplier    VARCHAR(200) NULL,
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ----------------------------------------------------------------
-- ملاحظة: بيانات التجربة (الأطباء، المخزون) وحساب المدير
-- يتم إنشاؤها عن طريق: node backend/database/seed.js
-- ----------------------------------------------------------------
