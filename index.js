const express = require('express');
const app = express();
app.use(express.urlencoded());
app.set('view engine', 'ejs');

//static
app.use(express.static('public'));

// tem notes array
const notes = [];
// hardcoded note
notes.push('sample hardcoded note');

//home with notes
app.get('/', (req, res) => {
	return res.render('home', { notes });
});

//add
app.post('/add', (req, res) => {
	const newNote = req.body.newNote;
	if (newNote && newNote.trim() !== '') {
		notes.push(newNote.trim());
	}
	res.redirect('/');
});

//delete
app.post('/delete/:index', (req, res) => {
	const index = req.params.index;
	notes.splice(index, 1);
	res.redirect('/');
});

//update
app.post('/update/:index', (req, res) => {
	const index = req.params.index;
	const noteToUpdate = req.body.noteToUpdate;

	if (noteToUpdate && noteToUpdate.trim() !== '') {
		notes[index] = noteToUpdate;
	}
	res.redirect('/');
});

// port
app.listen(3000, () => {
	console.log('app started at 3000');
});
