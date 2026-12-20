import sqlite3
db = sqlite3.connect('movies.db')

def findMovie(key):
    cursor = db.cursor()
    cursor.execute('SELECT * FROM movies WHERE title LIKE ? OR actors LIKE ?', ("%" + key + "%", "%" + key + "%"))
    movies = cursor.fetchall()

    for row in movies:
        print('{0} {1} {2}'.format(row[1], row[2], row[3]))

def addMovie(title, year, actors):
    cursor = db.cursor()
    cursor.execute('INSERT INTO movies (title, year, actors)VALUES (?,?,?)', (title, year, actors))
    db.commit()

addMovie('Shrek', 2001, ['Cameron Diaz', 'Mike Mayers'])
findMovie("Indi")
findMovie("Connery")
findMovie("Mat")

db.close()
