from flask import Flask, redirect
import redis

app = Flask(__name__)

r = redis.Redis(host='redis', port=6379)

@app.route('/')
def index():
    try:
        count = r.incr('counter')
    except:
        count = "Redis belum siap"

    return f"""
    <h1>Halo dari Docker Flask 🚀</h1>
    <p>Jumlah kunjungan: {count}</p>

    <form action="/reset" method="post">
        <button type="submit">Reset Counter</button>
    </form>
    """

@app.route('/reset', methods=['POST'])
def reset():
    r.set('counter', 0)
    return redirect('/')

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)
