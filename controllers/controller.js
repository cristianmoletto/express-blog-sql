import connection from "../db.js";

// GESTIONE INDEX
const index = (req, res) => {
  const query = `SELECT * FROM posts`;
  connection.query(query, (err, results) => {
    if (err) {
      console.log(err);
    }
    res.json(results);
  });
};

// GESTIONE SHOW
const show = (req, res) => {
  res.json("show");
};

// GESTIONE DESTROY
const destroy = (req, res) => {
    const {id} = req.params;
    const query = `
    DELETE
    FROM posts
    WHERE id = ?`;

    connection.query(query, [id], (err) => {
        if (err) {
            console.log(err)
        }
        res.sendStatus(204)
    })
     
};

const controller = { index, show, destroy };

export default controller;
