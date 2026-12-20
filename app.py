from flask import Flask, request

app = Flask(__name__)


@app.route('/calculate')
def calculate():
    op = request.args.get('op',type=str)
    arg1 = request.args.get('arg1',type=int)
    arg2 = request.args.get('arg2',type=int)
    return "<i>{}<i> + <i>{}</i> = <b>{}<b>".format(arg1, arg2, arg1+arg2)

if __name__ == '__main__':
    app.run(debug=True)