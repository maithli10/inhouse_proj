/* =========================================================
   ENUM TYPES
   ========================================================= */

CREATE TYPE scan_status_enum AS ENUM ('pending', 'running', 'completed');
CREATE TYPE severity_enum AS ENUM ('low', 'medium', 'high', 'critical');
CREATE TYPE device_status_enum AS ENUM ('active', 'inactive');
CREATE TYPE roles_enum AS ENUM ('admin', 'user');
CREATE TYPE ports_state_enum AS ENUM ('open','closed','filtered');
CREATE TYPE files_format_enum AS ENUM ('pdf', 'csv');
CREATE TYPE hists_status_enum AS ENUM ('new','recovering','resolve');


/* =========================================================
   USER & DEVICE MANAGEMENT
   ========================================================= */

CREATE TABLE user_login (
    user_id INT PRIMARY KEY,
    username VARCHAR(100),
    email VARCHAR(100) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role roles_enum NOT NULL,
    created_at TIMESTAMP NOT NULL,
    last_login TIMESTAMP NOT NULL
);

CREATE TABLE devices_table (
    device_id SERIAL PRIMARY KEY,
    device_name VARCHAR(100) NOT NULL,
    ip_address VARCHAR(100) NOT NULL UNIQUE,
    device_type VARCHAR(100) NOT NULL,
    location VARCHAR(100) NOT NULL,
    status device_status_enum NOT NULL,
    added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


/* =========================================================
   SCANS & RESULTS
   ========================================================= */

CREATE TABLE scan (
    scan_id INT PRIMARY KEY,
    device_id INT REFERENCES devices_table(device_id),
    initiated_by INT REFERENCES user_login(user_id),
    scan_type VARCHAR(50) NOT NULL,
    scan_status scan_status_enum NOT NULL,
    start_time TIMESTAMP NOT NULL,
    end_time TIMESTAMP NOT NULL
);

CREATE TABLE scan_result (
    result_id INT PRIMARY KEY,
    scan_id INT REFERENCES scan(scan_id),
    test_type VARCHAR(50) NOT NULL,
    output_details TEXT NOT NULL,
    detected_at TIMESTAMP NOT NULL
);


/* =========================================================
   VULNERABILITIES & REMEDIATION
   ========================================================= */

CREATE TABLE vulnerability (
    vul_id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    severity severity_enum NOT NULL,
    cve_reference VARCHAR(50) NOT NULL
);

CREATE TABLE remedies_suggestion (
    remedy_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    vul_id INT REFERENCES vulnerability(vul_id),
    suggestion TEXT NOT NULL
);


/* =========================================================
   DETECTIONS & PORT ANALYSIS
   ========================================================= */

CREATE TABLE detections (
    detect_id SERIAL PRIMARY KEY,
    scan_id INT REFERENCES scan(scan_id),
    device_id INT REFERENCES devices_table(device_id),
    vul_id INT REFERENCES vulnerability(vul_id),
    evidence TEXT NOT NULL,
    severity_level severity_enum NOT NULL,
    detected_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE port (
    port_id INT PRIMARY KEY,
    result_id INT REFERENCES scan_result(result_id),
    port_number INT NOT NULL,
    protocol VARCHAR(30) NOT NULL,
    device_name VARCHAR(50) NOT NULL,
    state ports_state_enum NOT NULL
);


/* =========================================================
   REPORTING & HISTORY
   ========================================================= */

CREATE TABLE reports (
    report_id INT PRIMARY KEY,
    scan_id INT REFERENCES scan(scan_id),
    generated_by INT REFERENCES user_login(user_id),
    file_format files_format_enum NOT NULL,
    file_path VARCHAR(255) NOT NULL,
    generated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE vulnerability_history (
    hist_id INT PRIMARY KEY,
    device_id INT REFERENCES devices_table(device_id),
    vul_id INT REFERENCES vulnerability(vul_id),
    status hists_status_enum NOT NULL,
    first_detected TIMESTAMP NOT NULL,
    last_detected TIMESTAMP NOT NULL,
    resolved_at TIMESTAMP NOT NULL
);


/* =========================================================
   NETWORK FLOWS (IoT DATASET)
   ========================================================= */

CREATE TABLE network_flows (
    flow_id SERIAL PRIMARY KEY,
    src_ip VARCHAR(50),
    dst_ip VARCHAR(50),
    src_port INT,
    dst_port INT,
    protocol VARCHAR(20),
    label VARCHAR(50),
    duration FLOAT,
    packets INT,
    bytes BIGINT,
    detected_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    attack_type TEXT,
    severity VARCHAR(20),
    source_dataset VARCHAR(50),
    timestamp TIMESTAMP
);
