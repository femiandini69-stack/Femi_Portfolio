
from flask import Flask, render_template, request, jsonify
import mysql.connector

app = Flask(
    __name__,
    static_folder="static",
    template_folder="templates"
)

# Konfigurasi database
DB_CONFIG = {
    "host": "127.0.0.1",
    "user": "portfolio",
    "password": "portfolio123",
    "database": "portfolio_db"
}


# Koneksi database
def get_db_connection():
    return mysql.connector.connect(**DB_CONFIG)


# Halaman utama
@app.route("/")
def home():
    return render_template("index.html")


# Formulir kontak
@app.route("/contact", methods=["POST"])
def contact():
    data = request.get_json(silent=True) or {}

    name = data.get("name", "").strip()
    email = data.get("email", "").strip()
    message = data.get("message", "").strip()

    if not name or not email or not message:
        return jsonify({
            "message": "Mohon lengkapi semua kolom."
        }), 400

    connection = None
    cursor = None

    try:
        connection = get_db_connection()
        cursor = connection.cursor()

        query = """
            INSERT INTO contacts (name, email, message)
            VALUES (%s, %s, %s)
        """

        cursor.execute(query, (name, email, message))
        connection.commit()

        return jsonify({
            "message": "Pesan berhasil disimpan. Terima kasih!"
        }), 201

    except mysql.connector.Error as error:
        app.logger.error("Database error: %s", error)

        return jsonify({
            "message": "Pesan gagal disimpan. Silakan coba kembali."
        }), 500

    finally:
        if cursor:
            cursor.close()

        if connection and connection.is_connected():
            connection.close()


# Pemeriksaan server
@app.route("/health")
def health():
    return jsonify({
        "status": "Berjalan"
    }), 200


if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=5000,
        debug=False
    )
